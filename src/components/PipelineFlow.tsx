import { Database, Sliders, Split, Brain, BarChart3, ArrowDown } from 'lucide-react';
import { Step, PipelineState } from '../App';

interface PipelineFlowProps {
  currentStep: Step;
  pipelineState: PipelineState;
}

export default function PipelineFlow({ currentStep, pipelineState }: PipelineFlowProps) {
  const steps = [
    {
      id: 'upload',
      icon: Database,
      title: 'Dataset',
      active: currentStep === 'upload',
      completed: !!pipelineState.dataset,
      info: pipelineState.dataset
        ? `${pipelineState.dataset.rows} rows, ${pipelineState.dataset.columns} cols`
        : 'Upload CSV or Excel',
    },
    {
      id: 'preprocess',
      icon: Sliders,
      title: 'Preprocessing',
      active: currentStep === 'preprocess',
      completed: currentStep !== 'upload' && currentStep !== 'preprocess',
      info: pipelineState.preprocessing.standardization
        ? 'Standardization'
        : pipelineState.preprocessing.normalization
        ? 'Normalization'
        : 'No preprocessing',
    },
    {
      id: 'split',
      icon: Split,
      title: 'Train-Test Split',
      active: currentStep === 'split',
      completed: !!pipelineState.trainTestData,
      info: pipelineState.trainTestData
        ? `${Math.round(pipelineState.splitRatio * 100)}% train`
        : 'Configure split',
    },
    {
      id: 'model',
      icon: Brain,
      title: 'Model',
      active: currentStep === 'model',
      completed: !!pipelineState.modelType && currentStep === 'results',
      info: pipelineState.modelType
        ? pipelineState.modelType === 'logistic_regression'
          ? 'Logistic Regression'
          : pipelineState.modelType === 'decision_tree'
          ? 'Decision Tree'
          : pipelineState.modelType === 'random_forest'
          ? 'Random Forest'
          : pipelineState.modelType === 'naive_bayes'
          ? 'Naive Bayes'
          : pipelineState.modelType === 'knn'
          ? 'K-Nearest Neighbors'
          : pipelineState.modelType === 'svm'
          ? 'Support Vector Machine'
          : 'Selected'
        : 'Select model',
    },
    {
      id: 'results',
      icon: BarChart3,
      title: 'Results',
      active: currentStep === 'results',
      completed: !!pipelineState.results,
      info: pipelineState.results
        ? `${(pipelineState.results.accuracy * 100).toFixed(1)}% accuracy`
        : 'View results',
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-6 sticky top-8 border border-slate-200 dark:border-slate-700">
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center">
        <span className="mr-2">📊</span>
        Pipeline Flow
      </h3>
      <div className="space-y-3">
        {steps.map((step, index) => (
          <div key={step.id}>
            <div
              className={`p-4 rounded-xl border-2 transition-all duration-300 transform ${
                step.active
                  ? 'border-blue-500 dark:border-blue-400 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 shadow-md scale-105'
                  : step.completed
                  ? 'border-green-500 dark:border-green-400 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 shadow-sm'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full ${
                    step.active
                      ? 'bg-blue-600 text-white'
                      : step.completed
                      ? 'bg-green-600 text-white'
                      : 'bg-slate-300 dark:bg-slate-600 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {step.completed ? (
                    <span className="text-lg">✓</span>
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`font-medium ${
                      step.active
                        ? 'text-blue-800 dark:text-blue-300'
                        : step.completed
                        ? 'text-green-800 dark:text-green-300'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {step.title}
                  </p>
                  <p
                    className={`text-xs truncate ${
                      step.active
                        ? 'text-blue-600 dark:text-blue-400'
                        : step.completed
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {step.info}
                  </p>
                </div>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className="flex justify-center py-2">
                <ArrowDown
                  className={`w-5 h-5 ${
                    step.completed ? 'text-green-500 dark:text-green-400' : 'text-slate-300 dark:text-slate-600'
                  }`}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl">
        <p className="text-xs text-slate-700 dark:text-slate-300">
          <strong className="text-blue-800 dark:text-blue-300">💡 Tip:</strong> Follow the steps in order to build your ML pipeline. Each
          step depends on the previous one.
        </p>
      </div>
    </div>
  );
}
