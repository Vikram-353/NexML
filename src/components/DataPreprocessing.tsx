import { useState } from 'react';
import { ArrowRight, ArrowLeft, Database, CheckCircle2 } from 'lucide-react';
import { Dataset } from '../lib/supabase';
import { PreprocessingOptions } from '../lib/ml-utils';

interface DataPreprocessingProps {
  dataset: Dataset | null;
  preprocessing: PreprocessingOptions;
  onPreprocessingConfigured: (preprocessing: PreprocessingOptions) => void;
  onBack: () => void;
}

export default function DataPreprocessing({
  dataset,
  preprocessing,
  onPreprocessingConfigured,
  onBack,
}: DataPreprocessingProps) {
  const [standardization, setStandardization] = useState(preprocessing.standardization || false);
  const [normalization, setNormalization] = useState(preprocessing.normalization || false);

  if (!dataset) {
    return <div>No dataset loaded</div>;
  }

  const handleContinue = () => {
    onPreprocessingConfigured({
      standardization,
      normalization,
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center space-x-3 mb-2">
          <Database className="w-7 h-7" />
          <h2 className="text-2xl font-bold">Data Preprocessing</h2>
        </div>
        <p className="text-blue-100 dark:text-blue-200">Configure preprocessing steps for your dataset</p>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Database className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <p className="font-medium text-blue-800 dark:text-blue-300">Dataset Info</p>
            <div className="text-blue-700 dark:text-blue-400 mt-1 space-y-1">
              <p>Name: {dataset.name}</p>
              <p>Rows: {dataset.rows}</p>
              <p>Columns: {dataset.columns}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium text-slate-800">Select Preprocessing Methods</h3>

        <div className="space-y-3">
          <label className="flex items-start space-x-3 p-4 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
            <input
              type="checkbox"
              checked={standardization}
              onChange={(e) => setStandardization(e.target.checked)}
              className="mt-1 w-4 h-4 text-blue-600"
            />
            <div className="flex-1">
              <div className="font-medium text-slate-800 dark:text-slate-200 flex items-center">
                Standardization (Z-score)
                {standardization && <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 ml-2" />}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Transforms features to have mean = 0 and standard deviation = 1. Useful when features have different scales.
              </p>
            </div>
          </label>

          <label className="flex items-start space-x-3 p-4 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
            <input
              type="checkbox"
              checked={normalization}
              onChange={(e) => setNormalization(e.target.checked)}
              className="mt-1 w-4 h-4 text-blue-600"
            />
            <div className="flex-1">
              <div className="font-medium text-slate-800 dark:text-slate-200 flex items-center">
                Normalization (Min-Max Scaling)
                {normalization && <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 ml-2" />}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Scales features to a fixed range [0, 1]. Preserves the shape of the original distribution.
              </p>
            </div>
          </label>
        </div>

        {!standardization && !normalization && (
          <p className="text-sm text-slate-500 dark:text-slate-400 italic">
            You can skip preprocessing if your data is already normalized. Click "Continue" to proceed.
          </p>
        )}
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
