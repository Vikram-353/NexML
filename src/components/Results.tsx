import { CheckCircle, BarChart3, RefreshCw, TrendingUp, Target, Zap, Award, Download } from 'lucide-react';
import { Dataset } from '../lib/supabase';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import jsPDF from 'jspdf';

interface ResultsProps {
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
  modelType: 'logistic_regression' | 'decision_tree' | 'random_forest' | 'naive_bayes' | 'knn' | 'svm' | null;
  dataset: Dataset | null;
  onStartNew: () => void;
}

export default function Results({ results, modelType, dataset, onStartNew }: ResultsProps) {
  if (!results || !modelType || !dataset) {
    return <div>No results available</div>;
  }

  const modelNames = {
    logistic_regression: 'Logistic Regression',
    decision_tree: 'Decision Tree Classifier',
    random_forest: 'Random Forest',
    naive_bayes: 'Naive Bayes',
    knn: 'K-Nearest Neighbors',
    svm: 'Support Vector Machine',
  };

  const accuracyPercentage = (results.accuracy * 100).toFixed(2);
  const precisionPercentage = results.metrics ? (results.metrics.precision * 100).toFixed(2) : 'N/A';
  const recallPercentage = results.metrics ? (results.metrics.recall * 100).toFixed(2) : 'N/A';
  const f1Percentage = results.metrics ? (results.metrics.f1Score * 100).toFixed(2) : 'N/A';

  const getPerformanceColor = (value: number) => {
    if (value >= 0.8) return 'text-green-600';
    if (value >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPerformanceBg = (value: number) => {
    if (value >= 0.8) return 'bg-green-50 border-green-200';
    if (value >= 0.6) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const confusionData = results.confusionMatrix
    ? [
        { name: 'True Negative', value: results.confusionMatrix[0]?.[0] || 0, fill: '#10b981' },
        { name: 'False Positive', value: results.confusionMatrix[0]?.[1] || 0, fill: '#ef4444' },
        { name: 'False Negative', value: results.confusionMatrix[1]?.[0] || 0, fill: '#f59e0b' },
        { name: 'True Positive', value: results.confusionMatrix[1]?.[1] || 0, fill: '#3b82f6' },
      ]
    : [];

  const metricsData = results.metrics
    ? [
        { metric: 'Accuracy', value: results.accuracy * 100, fullMark: 100 },
        { metric: 'Precision', value: results.metrics.precision * 100, fullMark: 100 },
        { metric: 'Recall', value: results.metrics.recall * 100, fullMark: 100 },
        { metric: 'F1-Score', value: results.metrics.f1Score * 100, fullMark: 100 },
      ]
    : [];

  const getPerformanceMessage = (accuracy: number) => {
    if (accuracy >= 0.9) return 'Excellent performance! Your model is highly accurate.';
    if (accuracy >= 0.8) return 'Good performance! The model shows strong predictive capabilities.';
    if (accuracy >= 0.7) return 'Fair performance. Consider trying different preprocessing or model.';
    return 'Low performance. Try different features, preprocessing methods, or models.';
  };

  const getRecommendations = (accuracy: number, metrics?: { precision: number; recall: number; f1Score: number }) => {
    const recommendations = [];
    
    if (accuracy < 0.7) {
      recommendations.push('Try feature engineering or selecting different features');
      recommendations.push('Experiment with different preprocessing methods');
      recommendations.push('Consider trying ensemble methods like Random Forest');
    }
    
    if (metrics) {
      if (metrics.precision < 0.7 && metrics.recall >= 0.7) {
        recommendations.push('High recall but low precision: Model has many false positives');
      }
      if (metrics.recall < 0.7 && metrics.precision >= 0.7) {
        recommendations.push('High precision but low recall: Model misses many positive cases');
      }
      if (metrics.f1Score < 0.7) {
        recommendations.push('Low F1-score: Consider balancing precision and recall');
      }
    }
    
    return recommendations.length > 0 ? recommendations : ['Model performance looks good!'];
  };

  const downloadPDF = () => {
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    let yPosition = 20;

    // Title
    pdf.setFontSize(20);
    pdf.setTextColor(59, 130, 246); // Blue color
    pdf.text('ML Pipeline Results Report', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 15;

    // Date
    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    pdf.text(`Generated on: ${new Date().toLocaleString()}`, pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 15;

    // Model Information
    pdf.setFontSize(16);
    pdf.setTextColor(0, 0, 0);
    pdf.text('Model Information', 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(12);
    pdf.text(`Model Type: ${modelNames[modelType]}`, 20, yPosition);
    yPosition += 7;
    pdf.text(`Dataset: ${dataset.name}`, 20, yPosition);
    yPosition += 7;
    pdf.text(`Total Samples: ${dataset.rows.toLocaleString()}`, 20, yPosition);
    yPosition += 7;
    pdf.text(`Predictions Made: ${results.predictions.length.toLocaleString()}`, 20, yPosition);
    yPosition += 15;

    // Performance Metrics
    pdf.setFontSize(16);
    pdf.text('Performance Metrics', 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(12);
    pdf.text(`Accuracy: ${accuracyPercentage}%`, 20, yPosition);
    yPosition += 7;

    if (results.metrics) {
      pdf.text(`Precision: ${precisionPercentage}%`, 20, yPosition);
      yPosition += 7;
      pdf.text(`Recall: ${recallPercentage}%`, 20, yPosition);
      yPosition += 7;
      pdf.text(`F1-Score: ${f1Percentage}%`, 20, yPosition);
      yPosition += 7;
    }

    yPosition += 10;

    // Performance Message
    pdf.setFontSize(14);
    pdf.setTextColor(59, 130, 246);
    pdf.text('Performance Assessment', 20, yPosition);
    yPosition += 7;

    pdf.setFontSize(11);
    pdf.setTextColor(0, 0, 0);
    const performanceMessage = getPerformanceMessage(results.accuracy);
    const splitMessage = pdf.splitTextToSize(performanceMessage, pageWidth - 40);
    pdf.text(splitMessage, 20, yPosition);
    yPosition += splitMessage.length * 5 + 10;

    // Confusion Matrix
    if (results.confusionMatrix && confusionData.length > 0) {
      if (yPosition > pageHeight - 50) {
        pdf.addPage();
        yPosition = 20;
      }

      pdf.setFontSize(14);
      pdf.setTextColor(59, 130, 246);
      pdf.text('Confusion Matrix', 20, yPosition);
      yPosition += 10;

      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 0);
      
      const tn = confusionData[0]?.value || 0;
      const fp = confusionData[1]?.value || 0;
      const fn = confusionData[2]?.value || 0;
      const tp = confusionData[3]?.value || 0;

      pdf.text(`True Negative (TN): ${tn}`, 20, yPosition);
      yPosition += 6;
      pdf.text(`False Positive (FP): ${fp}`, 20, yPosition);
      yPosition += 6;
      pdf.text(`False Negative (FN): ${fn}`, 20, yPosition);
      yPosition += 6;
      pdf.text(`True Positive (TP): ${tp}`, 20, yPosition);
      yPosition += 15;
    }

    // Recommendations
    if (yPosition > pageHeight - 50) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.setFontSize(14);
    pdf.setTextColor(59, 130, 246);
    pdf.text('Recommendations', 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(11);
    pdf.setTextColor(0, 0, 0);
    const recommendations = getRecommendations(results.accuracy, results.metrics);
    recommendations.forEach((rec) => {
      if (yPosition > pageHeight - 30) {
        pdf.addPage();
        yPosition = 20;
      }
      const splitRec = pdf.splitTextToSize(`• ${rec}`, pageWidth - 40);
      pdf.text(splitRec, 20, yPosition);
      yPosition += splitRec.length * 5 + 3;
    });

    // Footer
    const totalPages = pdf.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text(
        `Page ${i} of ${totalPages}`,
        pageWidth / 2,
        pageHeight - 10,
        { align: 'center' }
      );
      pdf.text(
        'No-Code ML Pipeline Builder',
        pageWidth - 20,
        pageHeight - 10,
        { align: 'right' }
      );
    }

    // Download
    const fileName = `ML_Results_${modelNames[modelType].replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center">
            <CheckCircle className="w-7 h-7 text-green-600 mr-3" />
            Training Complete!
          </h2>
          <p className="text-slate-600 dark:text-slate-400">Your model has been trained successfully</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={downloadPDF}
            className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-700 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 dark:hover:from-blue-800 dark:hover:to-purple-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 font-medium"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
          <button
            onClick={onStartNew}
            className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 text-white rounded-lg hover:from-slate-700 hover:to-slate-800 dark:hover:from-slate-800 dark:hover:to-slate-900 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 font-medium"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Start New Pipeline</span>
          </button>
        </div>
      </div>

      {/* Model Info Card */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-800 dark:via-purple-800 dark:to-pink-800 rounded-xl p-6 text-white shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-sm text-blue-100 dark:text-blue-200 font-medium mb-1">Model</p>
            <p className="text-3xl font-bold">{modelNames[modelType]}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-blue-100 dark:text-blue-200 font-medium mb-1">Accuracy</p>
            <p className={`text-5xl font-bold ${getPerformanceColor(results.accuracy)}`}>
              {accuracyPercentage}%
            </p>
          </div>
        </div>
        <p className="text-blue-100 dark:text-blue-200 mt-4 text-sm">{getPerformanceMessage(results.accuracy)}</p>
      </div>

      {/* Metrics Grid */}
      {results.metrics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className={`border-2 rounded-xl p-5 ${getPerformanceBg(results.accuracy)} dark:border-opacity-50 transition-all hover:shadow-lg`}>
            <div className="flex items-center justify-between mb-2">
              <Target className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Accuracy</span>
            </div>
            <p className={`text-3xl font-bold ${getPerformanceColor(results.accuracy)}`}>
              {accuracyPercentage}%
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Overall correctness</p>
          </div>

          <div className={`border-2 rounded-xl p-5 ${getPerformanceBg(results.metrics.precision)} dark:border-opacity-50 transition-all hover:shadow-lg`}>
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Precision</span>
            </div>
            <p className={`text-3xl font-bold ${getPerformanceColor(results.metrics.precision)}`}>
              {precisionPercentage}%
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">True positives / All positives</p>
          </div>

          <div className={`border-2 rounded-xl p-5 ${getPerformanceBg(results.metrics.recall)} dark:border-opacity-50 transition-all hover:shadow-lg`}>
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Recall</span>
            </div>
            <p className={`text-3xl font-bold ${getPerformanceColor(results.metrics.recall)}`}>
              {recallPercentage}%
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">True positives / Actual positives</p>
          </div>

          <div className={`border-2 rounded-xl p-5 ${getPerformanceBg(results.metrics.f1Score)} dark:border-opacity-50 transition-all hover:shadow-lg`}>
            <div className="flex items-center justify-between mb-2">
              <Award className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">F1-Score</span>
            </div>
            <p className={`text-3xl font-bold ${getPerformanceColor(results.metrics.f1Score)}`}>
              {f1Percentage}%
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Harmonic mean of precision & recall</p>
          </div>
        </div>
      )}

      {/* Dataset Info */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:shadow-md transition-shadow">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Dataset</p>
          <p className="text-lg font-bold text-slate-800 dark:text-slate-200 truncate">{dataset.name}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:shadow-md transition-shadow">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total Samples</p>
          <p className="text-lg font-bold text-slate-800 dark:text-slate-200">{dataset.rows.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:shadow-md transition-shadow">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Predictions Made</p>
          <p className="text-lg font-bold text-slate-800 dark:text-slate-200">{results.predictions.length.toLocaleString()}</p>
        </div>
      </div>

      {/* Metrics Radar Chart */}
      {results.metrics && metricsData.length > 0 && (
        <div className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="w-6 h-6 text-slate-700 dark:text-slate-300" />
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Performance Metrics</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={metricsData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar
                name="Score"
                dataKey="value"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Confusion Matrix */}
      {results.confusionMatrix && confusionData.length > 0 && (
        <div className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="w-6 h-6 text-slate-700 dark:text-slate-300" />
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Confusion Matrix</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={confusionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" name="Count">
                {confusionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
              <p className="font-bold text-green-800 mb-1">True Negative (TN)</p>
              <p className="text-green-700 text-xs">{confusionData[0]?.value || 0} correctly predicted negative cases</p>
            </div>
            <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
              <p className="font-bold text-blue-800 mb-1">True Positive (TP)</p>
              <p className="text-blue-700 text-xs">{confusionData[3]?.value || 0} correctly predicted positive cases</p>
            </div>
            <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
              <p className="font-bold text-red-800 mb-1">False Positive (FP)</p>
              <p className="text-red-700 text-xs">{confusionData[1]?.value || 0} incorrectly predicted as positive</p>
            </div>
            <div className="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
              <p className="font-bold text-yellow-800 mb-1">False Negative (FN)</p>
              <p className="text-yellow-700 text-xs">{confusionData[2]?.value || 0} incorrectly predicted as negative</p>
            </div>
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-6">
        <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-3 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
          Recommendations
        </h3>
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          {getRecommendations(results.accuracy, results.metrics).map((rec, i) => (
            <li key={i} className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-2 mt-0.5">•</span>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Educational Content */}
      <div className="bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6">
        <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-3">Understanding Your Results</h3>
        <div className="text-sm text-slate-600 dark:text-slate-300 space-y-3">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">Accuracy:</p>
            <p>The percentage of correct predictions out of all predictions made. Higher is better, but consider other metrics for a complete picture.</p>
          </div>
          {results.metrics && (
            <>
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">Precision:</p>
                <p>Measures how many of the predicted positive cases were actually positive. High precision means fewer false positives.</p>
              </div>
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">Recall:</p>
                <p>Measures how many of the actual positive cases were correctly identified. High recall means fewer false negatives.</p>
              </div>
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">F1-Score:</p>
                <p>The harmonic mean of precision and recall. Provides a balanced measure when you need to consider both metrics.</p>
              </div>
            </>
          )}
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">Confusion Matrix:</p>
            <p>Shows how many predictions were correct (True Positive/Negative) and incorrect (False Positive/Negative), helping you understand what types of errors your model makes.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
