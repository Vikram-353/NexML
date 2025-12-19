import { DecisionTreeClassifier } from 'ml-cart';

export interface PreprocessingOptions {
  standardization?: boolean;
  normalization?: boolean;
}

export interface TrainTestSplit {
  XTrain: number[][];
  XTest: number[][];
  yTrain: number[];
  yTest: number[];
}

export class StandardScaler {
  private mean: number[] = [];
  private std: number[] = [];

  fit(X: number[][]): void {
    const n = X.length;
    const m = X[0].length;

    this.mean = new Array(m).fill(0);
    this.std = new Array(m).fill(0);

    for (let j = 0; j < m; j++) {
      let sum = 0;
      for (let i = 0; i < n; i++) {
        sum += X[i][j];
      }
      this.mean[j] = sum / n;
    }

    for (let j = 0; j < m; j++) {
      let sumSquares = 0;
      for (let i = 0; i < n; i++) {
        sumSquares += Math.pow(X[i][j] - this.mean[j], 2);
      }
      this.std[j] = Math.sqrt(sumSquares / n) || 1;
    }
  }

  transform(X: number[][]): number[][] {
    return X.map(row =>
      row.map((val, j) => (val - this.mean[j]) / this.std[j])
    );
  }

  fitTransform(X: number[][]): number[][] {
    this.fit(X);
    return this.transform(X);
  }
}

export class MinMaxScaler {
  private min: number[] = [];
  private max: number[] = [];

  fit(X: number[][]): void {
    const m = X[0].length;

    this.min = new Array(m).fill(Infinity);
    this.max = new Array(m).fill(-Infinity);

    for (let j = 0; j < m; j++) {
      for (let i = 0; i < X.length; i++) {
        this.min[j] = Math.min(this.min[j], X[i][j]);
        this.max[j] = Math.max(this.max[j], X[i][j]);
      }
    }
  }

  transform(X: number[][]): number[][] {
    return X.map(row =>
      row.map((val, j) => {
        const range = this.max[j] - this.min[j];
        return range === 0 ? 0 : (val - this.min[j]) / range;
      })
    );
  }

  fitTransform(X: number[][]): number[][] {
    this.fit(X);
    return this.transform(X);
  }
}

export class LogisticRegression {
  private weights: number[] = [];
  private bias = 0;
  private learningRate = 0.01;
  private iterations = 1000;

  private sigmoid(z: number): number {
    return 1 / (1 + Math.exp(-z));
  }

  train(X: number[][], y: number[]): void {
    const n = X.length;
    const m = X[0].length;

    this.weights = new Array(m).fill(0);
    this.bias = 0;

    for (let iter = 0; iter < this.iterations; iter++) {
      const predictions = X.map(row => {
        const z = row.reduce((sum, val, i) => sum + val * this.weights[i], this.bias);
        return this.sigmoid(z);
      });

      const dw = new Array(m).fill(0);
      let db = 0;

      for (let i = 0; i < n; i++) {
        const error = predictions[i] - y[i];
        db += error;
        for (let j = 0; j < m; j++) {
          dw[j] += error * X[i][j];
        }
      }

      for (let j = 0; j < m; j++) {
        this.weights[j] -= (this.learningRate * dw[j]) / n;
      }
      this.bias -= (this.learningRate * db) / n;
    }
  }

  predict(X: number[][]): number[] {
    return X.map(row => {
      const z = row.reduce((sum, val, i) => sum + val * this.weights[i], this.bias);
      return this.sigmoid(z) >= 0.5 ? 1 : 0;
    });
  }
}

export function trainTestSplit(
  X: number[][],
  y: number[],
  testSize: number = 0.3,
  randomSeed?: number
): TrainTestSplit {
  const n = X.length;
  const indices = Array.from({ length: n }, (_, i) => i);

  if (randomSeed !== undefined) {
    let seed = randomSeed;
    const seededRandom = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(seededRandom() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
  } else {
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
  }

  const trainSize = Math.floor(n * (1 - testSize));
  const trainIndices = indices.slice(0, trainSize);
  const testIndices = indices.slice(trainSize);

  return {
    XTrain: trainIndices.map(i => X[i]),
    XTest: testIndices.map(i => X[i]),
    yTrain: trainIndices.map(i => y[i]),
    yTest: testIndices.map(i => y[i]),
  };
}

export function calculateAccuracy(yTrue: number[], yPred: number[]): number {
  if (yTrue.length !== yPred.length) {
    throw new Error('Arrays must have the same length');
  }

  let correct = 0;
  for (let i = 0; i < yTrue.length; i++) {
    if (yTrue[i] === yPred[i]) {
      correct++;
    }
  }

  return correct / yTrue.length;
}

export function calculateConfusionMatrix(yTrue: number[], yPred: number[]): number[][] {
  const uniqueLabels = Array.from(new Set([...yTrue, ...yPred])).sort();
  const n = uniqueLabels.length;
  const matrix = Array.from({ length: n }, () => Array(n).fill(0));

  for (let i = 0; i < yTrue.length; i++) {
    const trueIdx = uniqueLabels.indexOf(yTrue[i]);
    const predIdx = uniqueLabels.indexOf(yPred[i]);
    matrix[trueIdx][predIdx]++;
  }

  return matrix;
}

// Random Forest Classifier
export class RandomForestClassifier {
  private trees: DecisionTreeClassifier[] = [];
  private nEstimators: number;
  private maxSamples: number;

  constructor(nEstimators: number = 10, maxSamples: number = 0.8) {
    this.nEstimators = nEstimators;
    this.maxSamples = maxSamples;
  }

  train(X: number[][], y: number[]): void {
    this.trees = [];
    const n = X.length;
    const sampleSize = Math.floor(n * this.maxSamples);

    for (let i = 0; i < this.nEstimators; i++) {
      const tree = new DecisionTreeClassifier();
      const indices = Array.from({ length: n }, (_, j) => j);
      
      // Bootstrap sampling
      const sampleIndices: number[] = [];
      for (let j = 0; j < sampleSize; j++) {
        const idx = Math.floor(Math.random() * n);
        sampleIndices.push(indices[idx]);
      }

      const XSample = sampleIndices.map(idx => X[idx]);
      const ySample = sampleIndices.map(idx => y[idx]);

      tree.train(XSample, ySample);
      this.trees.push(tree);
    }
  }

  predict(X: number[][]): number[] {
    return X.map((row) => {
      const predictions = this.trees.map(tree => tree.predict([row])[0]);
      const counts: { [key: number]: number } = {};
      predictions.forEach(pred => {
        counts[pred] = (counts[pred] || 0) + 1;
      });
      return parseInt(Object.keys(counts).reduce((a, b) => counts[parseInt(a)] > counts[parseInt(b)] ? a : b));
    });
  }
}

// Naive Bayes Classifier (Gaussian)
export class NaiveBayesClassifier {
  private classProbabilities: { [key: number]: number } = {};
  private featureMeans: { [key: number]: number[] } = {};
  private featureStds: { [key: number]: number[] } = {};

  train(X: number[][], y: number[]): void {
    const classes = Array.from(new Set(y));
    const n = X.length;
    const m = X[0].length;

    classes.forEach(cls => {
      const classIndices = y.map((val, idx) => val === cls ? idx : -1).filter(idx => idx !== -1);
      this.classProbabilities[cls] = classIndices.length / n;

      this.featureMeans[cls] = new Array(m).fill(0);
      this.featureStds[cls] = new Array(m).fill(0);

      for (let j = 0; j < m; j++) {
        let sum = 0;
        classIndices.forEach(idx => {
          sum += X[idx][j];
        });
        this.featureMeans[cls][j] = sum / classIndices.length;

        let sumSquares = 0;
        classIndices.forEach(idx => {
          sumSquares += Math.pow(X[idx][j] - this.featureMeans[cls][j], 2);
        });
        this.featureStds[cls][j] = Math.sqrt(sumSquares / classIndices.length) || 1e-10;
      }
    });
  }

  private gaussianPDF(x: number, mean: number, std: number): number {
    const variance = std * std;
    const coefficient = 1 / Math.sqrt(2 * Math.PI * variance);
    const exponent = -Math.pow(x - mean, 2) / (2 * variance);
    return coefficient * Math.exp(exponent);
  }

  predict(X: number[][]): number[] {
    return X.map((row) => {
      const classScores: { [key: number]: number } = {};
      
      Object.keys(this.classProbabilities).forEach(clsStr => {
        const cls = parseInt(clsStr);
        let score = Math.log(this.classProbabilities[cls]);
        
        row.forEach((val, j) => {
          const pdf = this.gaussianPDF(val, this.featureMeans[cls][j], this.featureStds[cls][j]);
          score += Math.log(pdf + 1e-10);
        });
        
        classScores[cls] = score;
      });

      return parseInt(Object.keys(classScores).reduce((a, b) => 
        classScores[parseInt(a)] > classScores[parseInt(b)] ? a : b
      ));
    });
  }
}

// K-Nearest Neighbors Classifier
export class KNNClassifier {
  private XTrain: number[][] = [];
  private yTrain: number[] = [];
  private k: number;

  constructor(k: number = 5) {
    this.k = k;
  }

  private euclideanDistance(a: number[], b: number[]): number {
    let sum = 0;
    for (let i = 0; i < a.length; i++) {
      sum += Math.pow(a[i] - b[i], 2);
    }
    return Math.sqrt(sum);
  }

  train(X: number[][], y: number[]): void {
    this.XTrain = X;
    this.yTrain = y;
  }

  predict(X: number[][]): number[] {
    return X.map((row) => {
      const distances = this.XTrain.map((trainRow, idx) => ({
        distance: this.euclideanDistance(row, trainRow),
        label: this.yTrain[idx],
      }));

      distances.sort((a, b) => a.distance - b.distance);
      const kNearest = distances.slice(0, this.k);
      
      const counts: { [key: number]: number } = {};
      kNearest.forEach(neighbor => {
        counts[neighbor.label] = (counts[neighbor.label] || 0) + 1;
      });

      return parseInt(Object.keys(counts).reduce((a, b) => 
        counts[parseInt(a)] > counts[parseInt(b)] ? a : b
      ));
    });
  }
}

// Support Vector Machine (Simplified Linear SVM)
export class SVMClassifier {
  private weights: number[] = [];
  private bias = 0;
  private learningRate = 0.01;
  private iterations = 1000;
  private lambda = 0.01;

  train(X: number[][], y: number[]): void {
    const n = X.length;
    const m = X[0].length;
    const yAdjusted = y.map(val => val === 0 ? -1 : 1);

    this.weights = new Array(m).fill(0);
    this.bias = 0;

    for (let iter = 0; iter < this.iterations; iter++) {
      for (let i = 0; i < n; i++) {
        const prediction = X[i].reduce((sum, val, j) => sum + val * this.weights[j], this.bias);
        const label = yAdjusted[i];

        if (label * prediction < 1) {
          for (let j = 0; j < m; j++) {
            this.weights[j] += this.learningRate * (label * X[i][j] - this.lambda * this.weights[j]);
          }
          this.bias += this.learningRate * label;
        } else {
          for (let j = 0; j < m; j++) {
            this.weights[j] -= this.learningRate * this.lambda * this.weights[j];
          }
        }
      }
    }
  }

  predict(X: number[][]): number[] {
    return X.map((row) => {
      const prediction = row.reduce((sum, val, i) => sum + val * this.weights[i], this.bias);
      return prediction >= 0 ? 1 : 0;
    });
  }
}

// Enhanced metrics
export interface ClassificationMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
}

export function calculateMetrics(yTrue: number[], yPred: number[]): ClassificationMetrics {
  const confusionMatrix = calculateConfusionMatrix(yTrue, yPred);
  const accuracy = calculateAccuracy(yTrue, yPred);

  // For binary classification
  if (confusionMatrix.length === 2) {
    const tn = confusionMatrix[0][0] || 0;
    const fp = confusionMatrix[0][1] || 0;
    const fn = confusionMatrix[1][0] || 0;
    const tp = confusionMatrix[1][1] || 0;

    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1Score = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;

    return { accuracy, precision, recall, f1Score };
  }

  // For multi-class, calculate macro-averaged metrics
  const classes = Array.from(new Set([...yTrue, ...yPred])).sort();
  let totalPrecision = 0;
  let totalRecall = 0;

  classes.forEach((cls, idx) => {
    const tp = confusionMatrix[idx][idx] || 0;
    const fp = classes.reduce((sum, _, j) => sum + (j !== idx ? (confusionMatrix[j][idx] || 0) : 0), 0);
    const fn = classes.reduce((sum, _, j) => sum + (j !== idx ? (confusionMatrix[idx][j] || 0) : 0), 0);

    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;

    totalPrecision += precision;
    totalRecall += recall;
  });

  const precision = totalPrecision / classes.length;
  const recall = totalRecall / classes.length;
  const f1Score = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;

  return { accuracy, precision, recall, f1Score };
}

export function trainModel(
  modelType: 'logistic_regression' | 'decision_tree' | 'random_forest' | 'naive_bayes' | 'knn' | 'svm',
  XTrain: number[][],
  yTrain: number[],
  XTest: number[][],
  yTest: number[]
): { 
  predictions: number[]; 
  accuracy: number; 
  metrics: ClassificationMetrics;
  model: LogisticRegression | DecisionTreeClassifier | RandomForestClassifier | NaiveBayesClassifier | KNNClassifier | SVMClassifier;
} {
  let model: LogisticRegression | DecisionTreeClassifier | RandomForestClassifier | NaiveBayesClassifier | KNNClassifier | SVMClassifier;
  let predictions: number[];

  if (modelType === 'logistic_regression') {
    model = new LogisticRegression();
    model.train(XTrain, yTrain);
    predictions = model.predict(XTest);
  } else if (modelType === 'decision_tree') {
    model = new DecisionTreeClassifier();
    model.train(XTrain, yTrain);
    predictions = model.predict(XTest);
  } else if (modelType === 'random_forest') {
    model = new RandomForestClassifier(10, 0.8);
    model.train(XTrain, yTrain);
    predictions = model.predict(XTest);
  } else if (modelType === 'naive_bayes') {
    model = new NaiveBayesClassifier();
    model.train(XTrain, yTrain);
    predictions = model.predict(XTest);
  } else if (modelType === 'knn') {
    model = new KNNClassifier(5);
    model.train(XTrain, yTrain);
    predictions = model.predict(XTest);
  } else if (modelType === 'svm') {
    model = new SVMClassifier();
    model.train(XTrain, yTrain);
    predictions = model.predict(XTest);
  } else {
    throw new Error(`Unknown model type: ${modelType}`);
  }

  const accuracy = calculateAccuracy(yTest, predictions);
  const metrics = calculateMetrics(yTest, predictions);

  return { predictions, accuracy, metrics, model };
}
