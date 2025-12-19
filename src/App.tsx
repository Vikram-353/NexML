import { useState } from 'react';
import DatasetUpload from './components/DatasetUpload';
import DataPreprocessing from './components/DataPreprocessing';
import TrainTestSplit from './components/TrainTestSplit';
import ModelSelection from './components/ModelSelection';
import Results from './components/Results';
import PipelineFlow from './components/PipelineFlow';
import ThemeToggle from './components/ThemeToggle';
import Footer from './components/Footer';
import { Dataset } from './lib/supabase';
import { PreprocessingOptions } from './lib/ml-utils';

export type Step = 'upload' | 'preprocess' | 'split' | 'model' | 'results';

export interface PipelineState {
  dataset: Dataset | null;
  preprocessing: PreprocessingOptions;
  splitRatio: number;
  targetColumn: string | null;
  featureColumns: string[];
  modelType: 'logistic_regression' | 'decision_tree' | 'random_forest' | 'naive_bayes' | 'knn' | 'svm' | null;
  trainTestData: {
    XTrain: number[][];
    XTest: number[][];
    yTrain: number[];
    yTest: number[];
  } | null;
  results: {
    accuracy: number;
    predictions: number[];
    confusionMatrix?: number[][];
    metrics?: {
      precision: number;
      recall: number;
      f1Score: number;
    };
  } | null;
}

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('upload');
  const [pipelineState, setPipelineState] = useState<PipelineState>({
    dataset: null,
    preprocessing: {},
    splitRatio: 0.7,
    targetColumn: null,
    featureColumns: [],
    modelType: null,
    trainTestData: null,
    results: null,
  });

  const steps: { id: Step; label: string; completed: boolean }[] = [
    { id: 'upload', label: 'Dataset Upload', completed: !!pipelineState.dataset },
    { id: 'preprocess', label: 'Preprocessing', completed: currentStep !== 'upload' && currentStep !== 'preprocess' },
    { id: 'split', label: 'Train-Test Split', completed: !!pipelineState.trainTestData },
    { id: 'model', label: 'Model Selection', completed: !!pipelineState.modelType && currentStep === 'results' },
    { id: 'results', label: 'Results', completed: !!pipelineState.results },
  ];

  const updatePipelineState = (updates: Partial<PipelineState>) => {
    setPipelineState(prev => ({ ...prev, ...updates }));
  };

  const goToStep = (step: Step) => {
    setCurrentStep(step);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'upload':
        return (
          <DatasetUpload
            onDatasetUploaded={(dataset) => {
              updatePipelineState({ dataset });
              goToStep('preprocess');
            }}
          />
        );
      case 'preprocess':
        return (
          <DataPreprocessing
            dataset={pipelineState.dataset}
            preprocessing={pipelineState.preprocessing}
            onPreprocessingConfigured={(preprocessing) => {
              updatePipelineState({ preprocessing });
              goToStep('split');
            }}
            onBack={() => goToStep('upload')}
          />
        );
      case 'split':
        return (
          <TrainTestSplit
            dataset={pipelineState.dataset}
            preprocessing={pipelineState.preprocessing}
            splitRatio={pipelineState.splitRatio}
            targetColumn={pipelineState.targetColumn}
            featureColumns={pipelineState.featureColumns}
            onSplitConfigured={(splitRatio, targetColumn, featureColumns, trainTestData) => {
              updatePipelineState({ splitRatio, targetColumn, featureColumns, trainTestData });
              goToStep('model');
            }}
            onBack={() => goToStep('preprocess')}
          />
        );
      case 'model':
        return (
          <ModelSelection
            trainTestData={pipelineState.trainTestData}
            modelType={pipelineState.modelType}
            onModelTrained={(modelType, results) => {
              updatePipelineState({ modelType, results });
              goToStep('results');
            }}
            onBack={() => goToStep('split')}
          />
        );
      case 'results':
        return (
          <Results
            results={pipelineState.results}
            modelType={pipelineState.modelType}
            dataset={pipelineState.dataset}
            onStartNew={() => {
              setPipelineState({
                dataset: null,
                preprocessing: {},
                splitRatio: 0.7,
                targetColumn: null,
                featureColumns: [],
                modelType: null,
                trainTestData: null,
                results: null,
              });
              goToStep('upload');
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-200">
      <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-800 dark:via-purple-800 dark:to-pink-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white flex items-center">
                <span className="mr-3">🤖</span>
                No-Code ML Pipeline Builder
              </h1>
              <p className="text-sm text-blue-100 dark:text-blue-200 mt-2">Build and train machine learning models without writing code</p>
            </div>
            <div className="ml-4">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between flex-wrap gap-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1 min-w-0">
                <div className="flex items-center min-w-0 flex-1">
                  <div className="flex items-center min-w-0">
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-full font-bold text-sm transition-all duration-300 transform ${
                        currentStep === step.id
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-110'
                          : step.completed
                          ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {step.completed ? '✓' : index + 1}
                    </div>
                    <div className="ml-3 min-w-0">
                      <div className={`text-sm font-semibold truncate ${
                        currentStep === step.id 
                          ? 'text-blue-600 dark:text-blue-400' 
                          : step.completed 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-slate-700 dark:text-slate-300'
                      }`}>
                        {step.label}
                      </div>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 rounded transition-all duration-300 ${
                      step.completed 
                        ? 'bg-gradient-to-r from-green-500 to-green-600' 
                        : 'bg-slate-200 dark:bg-slate-700'
                    }`} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8 border border-slate-200 dark:border-slate-700 animate-fadeIn">
              {renderStep()}
            </div>
          </div>

          <div className="lg:col-span-1">
            <PipelineFlow currentStep={currentStep} pipelineState={pipelineState} />
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
