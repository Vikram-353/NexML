import { useState } from 'react';
import { ArrowLeft, Brain, Loader, CheckCircle2, Sparkles, TreePine, Network, Zap, Target, Shield } from 'lucide-react';
import { trainModel, calculateConfusionMatrix } from '../lib/ml-utils';

type ModelType = 'logistic_regression' | 'decision_tree' | 'random_forest' | 'naive_bayes' | 'knn' | 'svm';

interface ModelSelectionProps {
  trainTestData: {
    XTrain: number[][];
    XTest: number[][];
    yTrain: number[];
    yTest: number[];
  } | null;
  modelType: ModelType | null;
  onModelTrained: (
    modelType: ModelType,
    results: { 
      accuracy: number; 
      predictions: number[]; 
      confusionMatrix?: number[][];
      metrics?: {
        precision: number;
        recall: number;
        f1Score: number;
      };
    }
  ) => void;
  onBack: () => void;
}

export default function ModelSelection({
  trainTestData,
  modelType: initialModelType,
  onModelTrained,
  onBack,
}: ModelSelectionProps) {
  const [selectedModel, setSelectedModel] = useState<ModelType | null>(initialModelType);
  const [isTraining, setIsTraining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!trainTestData) {
    return <div>No train-test data available</div>;
  }

  const models = [
    {
      id: 'logistic_regression' as const,
      name: 'Logistic Regression',
      icon: Target,
      color: 'blue',
      description: 'A linear model for binary classification. Works well when the relationship between features and target is roughly linear.',
      pros: ['Fast training', 'Interpretable', 'Good for linearly separable data', 'Low memory usage'],
      cons: ['Assumes linear relationships', 'May underfit complex patterns'],
      bestFor: 'Linearly separable data, interpretability',
    },
    {
      id: 'decision_tree' as const,
      name: 'Decision Tree',
      icon: TreePine,
      color: 'green',
      description: 'A tree-based model that makes decisions by learning simple decision rules. Can capture non-linear relationships.',
      pros: ['Handles non-linear patterns', 'No feature scaling needed', 'Easy to interpret', 'Feature importance'],
      cons: ['Can overfit', 'Sensitive to small data variations', 'Unstable'],
      bestFor: 'Non-linear relationships, feature importance',
    },
    {
      id: 'random_forest' as const,
      name: 'Random Forest',
      icon: Network,
      color: 'purple',
      description: 'An ensemble of decision trees that reduces overfitting. Combines predictions from multiple trees for better accuracy.',
      pros: ['Reduces overfitting', 'Handles non-linear patterns', 'Feature importance', 'Robust to outliers'],
      cons: ['Slower training', 'Less interpretable', 'Higher memory usage'],
      bestFor: 'Complex patterns, high accuracy needs',
    },
    {
      id: 'naive_bayes' as const,
      name: 'Naive Bayes',
      icon: Sparkles,
      color: 'pink',
      description: 'A probabilistic classifier based on Bayes theorem. Assumes feature independence but works surprisingly well.',
      pros: ['Very fast training', 'Works well with small datasets', 'Good for text classification', 'Probabilistic outputs'],
      cons: ['Assumes feature independence', 'May oversimplify relationships'],
      bestFor: 'Text classification, small datasets, speed',
    },
    {
      id: 'knn' as const,
      name: 'K-Nearest Neighbors',
      icon: Zap,
      color: 'yellow',
      description: 'A lazy learning algorithm that classifies based on the k nearest neighbors. Simple but effective for many problems.',
      pros: ['Simple to understand', 'No training phase', 'Works well for non-linear data', 'Adapts to new data'],
      cons: ['Slow prediction', 'Sensitive to irrelevant features', 'Memory intensive'],
      bestFor: 'Non-linear patterns, small to medium datasets',
    },
    {
      id: 'svm' as const,
      name: 'Support Vector Machine',
      icon: Shield,
      color: 'red',
      description: 'Finds the optimal hyperplane to separate classes. Effective for high-dimensional data and complex boundaries.',
      pros: ['Effective in high dimensions', 'Memory efficient', 'Versatile with kernels', 'Good generalization'],
      cons: ['Does not scale well', 'Sensitive to feature scaling', 'Black box model'],
      bestFor: 'High-dimensional data, complex boundaries',
    },
  ];

  const handleTrain = async () => {
    if (!selectedModel) {
      setError('Please select a model');
      return;
    }

    setIsTraining(true);
    setError(null);

    try {
      // Add a small delay for better UX
      await new Promise((resolve) => setTimeout(resolve, 300));

      const { predictions, accuracy, metrics } = trainModel(
        selectedModel,
        trainTestData.XTrain,
        trainTestData.yTrain,
        trainTestData.XTest,
        trainTestData.yTest
      );

      const confusionMatrix = calculateConfusionMatrix(trainTestData.yTest, predictions);

      onModelTrained(selectedModel, {
        accuracy,
        predictions,
        confusionMatrix,
        metrics: {
          precision: metrics.precision,
          recall: metrics.recall,
          f1Score: metrics.f1Score,
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to train model');
    } finally {
      setIsTraining(false);
    }
  };

  const colorClasses = {
    blue: {
      border: 'border-blue-500',
      bg: 'bg-blue-50',
      icon: 'text-blue-600',
      check: 'text-blue-600',
      gradient: 'from-blue-500 to-blue-600',
    },
    green: {
      border: 'border-green-500',
      bg: 'bg-green-50',
      icon: 'text-green-600',
      check: 'text-green-600',
      gradient: 'from-green-500 to-green-600',
    },
    purple: {
      border: 'border-purple-500',
      bg: 'bg-purple-50',
      icon: 'text-purple-600',
      check: 'text-purple-600',
      gradient: 'from-purple-500 to-purple-600',
    },
    pink: {
      border: 'border-pink-500',
      bg: 'bg-pink-50',
      icon: 'text-pink-600',
      check: 'text-pink-600',
      gradient: 'from-pink-500 to-pink-600',
    },
    yellow: {
      border: 'border-yellow-500',
      bg: 'bg-yellow-50',
      icon: 'text-yellow-600',
      check: 'text-yellow-600',
      gradient: 'from-yellow-500 to-yellow-600',
    },
    red: {
      border: 'border-red-500',
      bg: 'bg-red-50',
      icon: 'text-red-600',
      check: 'text-red-600',
      gradient: 'from-red-500 to-red-600',
    },
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center space-x-3 mb-2">
          <Brain className="w-8 h-8" />
          <h2 className="text-2xl font-bold">Model Selection</h2>
        </div>
        <p className="text-blue-100 dark:text-blue-200">Choose a machine learning algorithm to train on your data. Each model has unique strengths.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {models.map((model) => {
          const colors = colorClasses[model.color as keyof typeof colorClasses];
          const Icon = model.icon;
          const isSelected = selectedModel === model.id;

          return (
            <div
              key={model.id}
              onClick={() => setSelectedModel(model.id)}
              className={`group relative p-5 border-2 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg ${
                isSelected
                  ? `${colors.border} ${colors.bg} shadow-md ring-2 ring-offset-2 ${colors.border.replace('border-', 'ring-')} dark:ring-opacity-50`
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${isSelected ? colors.bg + ' dark:bg-opacity-20' : 'bg-slate-100 dark:bg-slate-700'} transition-colors`}>
                    <Icon className={`w-6 h-6 ${isSelected ? colors.icon : 'text-slate-600 dark:text-slate-300'}`} />
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg flex items-center ${isSelected ? 'text-slate-900 dark:text-slate-100' : 'text-slate-800 dark:text-slate-200'}`}>
                      {model.name}
                      {isSelected && <CheckCircle2 className={`w-5 h-5 ml-2 ${colors.check}`} />}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{model.bestFor}</p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  isSelected 
                    ? `${colors.border} bg-white dark:bg-slate-800` 
                    : 'border-slate-300 dark:border-slate-600'
                }`}>
                  {isSelected && <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${colors.gradient}`} />}
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">{model.description}</p>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <p className="font-semibold text-green-700 dark:text-green-400 flex items-center">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></span>
                    Pros
                  </p>
                  <ul className="text-slate-600 dark:text-slate-300 space-y-0.5 pl-3">
                    {model.pros.map((pro, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-green-500 mr-1">✓</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-orange-700 dark:text-orange-400 flex items-center">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-1.5"></span>
                    Cons
                  </p>
                  <ul className="text-slate-600 dark:text-slate-300 space-y-0.5 pl-3">
                    {model.cons.map((con, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-orange-500 mr-1">⚠</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-lg animate-shake">
          <p className="text-sm text-red-700 dark:text-red-400 font-medium">{error}</p>
        </div>
      )}

      <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-5 shadow-sm">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Training Samples</p>
            <p className="text-xl font-bold text-slate-800 dark:text-slate-200">{trainTestData.XTrain.length.toLocaleString()}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Testing Samples</p>
            <p className="text-xl font-bold text-slate-800 dark:text-slate-200">{trainTestData.XTest.length.toLocaleString()}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Features</p>
            <p className="text-xl font-bold text-slate-800 dark:text-slate-200">{trainTestData.XTrain[0]?.length || 0}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
        <button
          onClick={onBack}
          disabled={isTraining}
          className="flex items-center space-x-2 px-6 py-3 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-all duration-200 disabled:opacity-50 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          onClick={handleTrain}
          disabled={!selectedModel || isTraining}
          className="flex items-center space-x-3 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
        >
          {isTraining ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              <span>Training Model...</span>
            </>
          ) : (
            <>
              <Brain className="w-5 h-5" />
              <span>Train Model</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
