import { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, Split, AlertCircle } from 'lucide-react';
import { Dataset } from '../lib/supabase';
import { PreprocessingOptions, StandardScaler, MinMaxScaler, trainTestSplit } from '../lib/ml-utils';

interface TrainTestSplitProps {
  dataset: Dataset | null;
  preprocessing: PreprocessingOptions;
  splitRatio: number;
  targetColumn: string | null;
  featureColumns: string[];
  onSplitConfigured: (
    splitRatio: number,
    targetColumn: string,
    featureColumns: string[],
    trainTestData: { XTrain: number[][]; XTest: number[][]; yTrain: number[]; yTest: number[] }
  ) => void;
  onBack: () => void;
}

export default function TrainTestSplit({
  dataset,
  preprocessing,
  splitRatio: initialSplitRatio,
  targetColumn: initialTargetColumn,
  featureColumns: initialFeatureColumns,
  onSplitConfigured,
  onBack,
}: TrainTestSplitProps) {
  const [splitRatio, setSplitRatio] = useState(initialSplitRatio);
  const [targetColumn, setTargetColumn] = useState<string>(initialTargetColumn || '');
  const [featureColumns, setFeatureColumns] = useState<string[]>(initialFeatureColumns);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (dataset && featureColumns.length === 0) {
      const allColumns = dataset.column_names;
      setFeatureColumns(allColumns.slice(0, -1));
      setTargetColumn(allColumns[allColumns.length - 1]);
    }
  }, [dataset, featureColumns.length]);

  if (!dataset) {
    return <div>No dataset loaded</div>;
  }

  const handleFeatureToggle = (column: string) => {
    setFeatureColumns((prev) =>
      prev.includes(column)
        ? prev.filter((c) => c !== column)
        : [...prev, column]
    );
  };

  const handleContinue = () => {
    setError(null);

    if (!targetColumn) {
      setError('Please select a target column');
      return;
    }

    if (featureColumns.length === 0) {
      setError('Please select at least one feature column');
      return;
    }

    try {
      const X: number[][] = [];
      const y: number[] = [];

      for (const row of dataset.data) {
        const features: number[] = [];
        let skipRow = false;

        for (const col of featureColumns) {
          const value = row[col];
          if (value === null || value === undefined || value === '') {
            skipRow = true;
            break;
          }
          const numValue = typeof value === 'number' ? value : parseFloat(String(value));
          if (isNaN(numValue)) {
            skipRow = true;
            break;
          }
          features.push(numValue);
        }

        if (skipRow) continue;

        const targetValue = row[targetColumn];
        if (targetValue === null || targetValue === undefined || targetValue === '') continue;
        const numTarget = typeof targetValue === 'number' ? targetValue : parseFloat(String(targetValue));
        if (isNaN(numTarget)) continue;

        X.push(features);
        y.push(numTarget);
      }

      if (X.length === 0) {
        setError('No valid numeric data found in the selected columns');
        return;
      }

      let processedX = X;

      if (preprocessing.standardization) {
        const scaler = new StandardScaler();
        processedX = scaler.fitTransform(processedX);
      }

      if (preprocessing.normalization) {
        const scaler = new MinMaxScaler();
        processedX = scaler.fitTransform(processedX);
      }

      const trainTestData = trainTestSplit(processedX, y, 1 - splitRatio, 42);

      onSplitConfigured(splitRatio, targetColumn, featureColumns, trainTestData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to split data');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center space-x-3 mb-2">
          <Split className="w-7 h-7" />
          <h2 className="text-2xl font-bold">Train-Test Split</h2>
        </div>
        <p className="text-blue-100 dark:text-blue-200">Configure how to split your data for training and testing</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Split Ratio: {Math.round(splitRatio * 100)}% Train / {Math.round((1 - splitRatio) * 100)}% Test
          </label>
          <input
            type="range"
            min="0.5"
            max="0.9"
            step="0.05"
            value={splitRatio}
            onChange={(e) => setSplitRatio(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>50% Train</span>
            <span>90% Train</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-5 text-center shadow-sm">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
              {Math.round(dataset.rows * splitRatio).toLocaleString()}
            </div>
            <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">Training Samples</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 border-2 border-green-200 dark:border-green-800 rounded-xl p-5 text-center shadow-sm">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
              {Math.round(dataset.rows * (1 - splitRatio)).toLocaleString()}
            </div>
            <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">Testing Samples</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Target Column (What to predict)
          </label>
          <select
            value={targetColumn}
            onChange={(e) => setTargetColumn(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select target column</option>
            {dataset.column_names.map((col) => (
              <option key={col} value={col}>
                {col}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Feature Columns (Input variables)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {dataset.column_names
              .filter((col) => col !== targetColumn)
              .map((col) => (
                <label
                  key={col}
                  className="flex items-center space-x-2 p-2 border border-slate-200 rounded cursor-pointer hover:bg-slate-50"
                >
                  <input
                    type="checkbox"
                    checked={featureColumns.includes(col)}
                    onChange={() => handleFeatureToggle(col)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-slate-700">{col}</span>
                </label>
              ))}
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-start space-x-3 p-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-lg animate-shake">
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-red-800 dark:text-red-300">Configuration Error</h3>
            <p className="text-sm text-red-700 dark:text-red-400 mt-1">{error}</p>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-5">
        <div className="flex items-start space-x-3">
          <Split className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-700">
            <p className="font-medium">About Train-Test Split</p>
            <p className="mt-1">
              The dataset will be randomly split into training and testing sets. The model learns from the training
              set and is evaluated on the testing set to measure its performance on unseen data.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-4 border-t border-slate-200">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-6 py-3 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all duration-200 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          onClick={handleContinue}
          className="flex items-center space-x-3 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
