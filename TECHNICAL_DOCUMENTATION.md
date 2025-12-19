# Technical Documentation

## Architecture Overview

The No-Code ML Pipeline Builder is a single-page application (SPA) built with React and TypeScript, implementing a step-based workflow for machine learning pipeline construction. The architecture follows a modular component-based design with clear separation of concerns.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     User Interface Layer                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Dataset  │→ │Preprocess│→ │   Split  │→ │  Model   │   │
│  │ Upload   │  │   -ing   │  │          │  │ Training │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    Business Logic Layer                      │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  ML Utilities (Preprocessing, Training, Evaluation)  │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │      File Parsers (CSV, Excel Processing)            │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    Data Persistence Layer                    │
│                     Supabase PostgreSQL                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │ Datasets │  │Pipelines │  │ Results  │                  │
│  └──────────┘  └──────────┘  └──────────┘                 │
└─────────────────────────────────────────────────────────────┘
```

## Component Architecture

### App.tsx (Main Controller)

The main application component manages the global state and orchestrates the workflow between different steps.

**State Management:**
- `currentStep`: Tracks the active step in the pipeline
- `pipelineState`: Contains all configuration and data for the pipeline

**Key Responsibilities:**
- Step navigation
- State management
- Component rendering based on current step
- Progress tracking

### DatasetUpload Component

**Purpose:** Handle file upload and initial dataset validation

**Key Features:**
- Drag-and-drop file upload
- File type validation (CSV, Excel)
- Asynchronous file parsing
- Error handling and user feedback
- Supabase integration for data persistence

**Data Flow:**
```
User File → File Parser → Validation → Supabase → Dataset Object → Next Step
```

### DataPreprocessing Component

**Purpose:** Configure preprocessing transformations

**Key Features:**
- Checkbox-based selection for preprocessing methods
- Visual feedback on selected options
- Educational descriptions of each method
- Optional preprocessing (can be skipped)

**Preprocessing Options:**
- Standardization (Z-score normalization)
- Min-Max Normalization

### TrainTestSplit Component

**Purpose:** Configure data splitting and feature selection

**Key Features:**
- Interactive slider for split ratio
- Column selection for target variable
- Multi-select for feature columns
- Real-time calculation of sample sizes
- Data validation and type conversion

**Data Processing:**
1. Extract features and target from dataset
2. Convert to numeric arrays
3. Handle missing values
4. Apply preprocessing transformations
5. Perform train-test split
6. Pass processed data to next step

### ModelSelection Component

**Purpose:** Model selection and training

**Key Features:**
- Visual model cards with descriptions
- Pros and cons for each model
- Training status indicators
- Error handling

**Supported Models:**
1. **Logistic Regression**: Linear model for binary classification
2. **Decision Tree Classifier**: Tree-based model for non-linear patterns
3. **Random Forest**: Ensemble of decision trees (10 trees, 80% bootstrap sampling)
4. **Naive Bayes**: Probabilistic classifier using Gaussian distribution
5. **K-Nearest Neighbors (KNN)**: Instance-based learning (k=5)
6. **Support Vector Machine (SVM)**: Linear SVM with hinge loss

**Training Process:**
```
Select Model → Train on Training Data → Predict on Test Data → Calculate Metrics
```

**Model Selection Features:**
- Color-coded model cards
- Detailed pros and cons for each model
- Best use case recommendations
- Visual selection indicators
- Training status feedback

### Results Component

**Purpose:** Display training results and visualizations

**Key Features:**
- Accuracy display with color coding
- Confusion matrix visualization (using Recharts)
- Performance recommendations
- Detailed explanations of metrics
- Option to start new pipeline

**Metrics Displayed:**
- **Accuracy**: Overall correctness percentage
- **Precision**: True positives / All predicted positives
- **Recall**: True positives / All actual positives
- **F1-Score**: Harmonic mean of precision and recall
- **Confusion Matrix**: Detailed breakdown (TP, TN, FP, FN)
- Dataset information
- Model type
- Performance recommendations

**Visualizations:**
- Interactive confusion matrix bar chart
- Performance metrics radar chart
- Color-coded metric cards

**Export Features:**
- PDF report generation using jsPDF
- Professional formatting with all metrics
- Automatic filename generation
- Multi-page support for large reports

### PipelineFlow Component

**Purpose:** Visual representation of pipeline progress

**Key Features:**
- Real-time status updates
- Color-coded steps (active, completed, pending)
- Quick reference information for each step
- Sticky positioning for constant visibility
- Dark mode support
- Gradient backgrounds for active/completed states

### ThemeToggle Component

**Purpose:** Dark/light theme switcher

**Key Features:**
- Toggle button in header
- Moon/sun icon indicators
- Smooth theme transitions
- Accessible button with ARIA labels

### ThemeContext

**Purpose:** Global theme management

**Key Features:**
- React Context API for theme state
- localStorage persistence
- System theme detection
- Automatic class toggling on document root

**Implementation:**
```typescript
const { theme, toggleTheme } = useTheme();
// theme: 'light' | 'dark'
```

### Footer Component

**Purpose:** Application footer with information and links

**Key Features:**
- About section with project description
- Features list with visual indicators
- Quick links navigation
- Social media links (GitHub, Email)
- Copyright information
- Responsive grid layout
- Dark mode styling

## Machine Learning Implementation

### StandardScaler Class

Implements Z-score standardization for feature scaling.

**Algorithm:**
```
z = (x - μ) / σ

where:
- x: original value
- μ: mean of feature
- σ: standard deviation of feature
```

**Methods:**
- `fit(X)`: Calculate mean and std from training data
- `transform(X)`: Apply transformation to data
- `fitTransform(X)`: Fit and transform in one step

**Implementation Details:**
- Stores mean and standard deviation for each feature
- Handles division by zero (sets std to 1 if 0)
- Transforms entire feature matrix

### MinMaxScaler Class

Implements Min-Max normalization to scale features to [0, 1] range.

**Algorithm:**
```
x_scaled = (x - min) / (max - min)

where:
- x: original value
- min: minimum value in feature
- max: maximum value in feature
```

**Methods:**
- `fit(X)`: Calculate min and max from training data
- `transform(X)`: Apply transformation to data
- `fitTransform(X)`: Fit and transform in one step

**Implementation Details:**
- Stores min and max for each feature
- Handles zero range (returns 0 if max equals min)
- Preserves distribution shape

### LogisticRegression Class

Custom implementation of logistic regression for binary classification.

**Algorithm:**
```
sigmoid(z) = 1 / (1 + e^(-z))
z = w₁x₁ + w₂x₂ + ... + wₙxₙ + b

Gradient Descent Update:
w = w - α * (∂L/∂w)
b = b - α * (∂L/∂b)
```

**Hyperparameters:**
- Learning Rate: 0.01
- Iterations: 1000

**Methods:**
- `train(X, y)`: Train model using gradient descent
- `predict(X)`: Make predictions on new data

**Implementation Details:**
- Uses sigmoid activation function
- Gradient descent optimization
- Binary classification (threshold at 0.5)
- Iterative weight updates

### Decision Tree Classifier

Uses the ml-cart library for decision tree implementation.

**Key Features:**
- Handles non-linear relationships
- Automatic feature selection
- Interpretable decision rules

**Integration:**
```typescript
const model = new DecisionTreeClassifier();
model.train(XTrain, yTrain);
const predictions = model.predict(XTest);
```

### RandomForestClassifier Class

Custom ensemble implementation using multiple decision trees.

**Algorithm:**
```
1. Create n_estimators (default: 10) decision trees
2. For each tree:
   - Bootstrap sample 80% of training data
   - Train tree on sampled data
3. For prediction:
   - Get prediction from each tree
   - Use majority voting for final prediction
```

**Hyperparameters:**
- n_estimators: 10
- max_samples: 0.8 (80% of data per tree)

**Methods:**
- `train(X, y)`: Train ensemble of trees
- `predict(X)`: Make predictions using majority voting

### NaiveBayesClassifier Class

Gaussian Naive Bayes implementation for binary classification.

**Algorithm:**
```
P(class|features) = P(class) * ∏ P(feature_i|class)

where P(feature_i|class) follows Gaussian distribution:
P(x|μ,σ) = (1/√(2πσ²)) * e^(-(x-μ)²/(2σ²))
```

**Methods:**
- `train(X, y)`: Calculate class probabilities and feature statistics
- `predict(X)`: Predict using log probabilities for numerical stability

**Implementation Details:**
- Stores mean and standard deviation for each feature per class
- Uses log probabilities to avoid underflow
- Handles zero variance with small epsilon

### KNNClassifier Class

K-Nearest Neighbors implementation for classification.

**Algorithm:**
```
1. For each test sample:
   - Calculate Euclidean distance to all training samples
   - Find k nearest neighbors
   - Predict majority class of k neighbors
```

**Hyperparameters:**
- k: 5 (number of neighbors)

**Methods:**
- `train(X, y)`: Store training data (lazy learning)
- `predict(X)`: Find k nearest neighbors and predict

**Distance Metric:**
- Euclidean distance: √(Σ(x_i - y_i)²)

### SVMClassifier Class

Simplified linear Support Vector Machine implementation.

**Algorithm:**
```
Hinge Loss: L = max(0, 1 - y(w·x + b))
Gradient: ∂L/∂w = -y·x if y(w·x + b) < 1, else -λw
Update: w = w - α * ∂L/∂w
```

**Hyperparameters:**
- Learning Rate: 0.01
- Iterations: 1000
- Lambda (regularization): 0.01

**Methods:**
- `train(X, y)`: Train using gradient descent with hinge loss
- `predict(X)`: Predict based on sign of (w·x + b)

**Implementation Details:**
- Binary classification (labels: -1, 1 internally)
- L2 regularization to prevent overfitting
- Linear kernel only

### Train-Test Split Function

Implements random shuffling and data splitting.

**Algorithm:**
```
1. Create array of indices [0, 1, 2, ..., n-1]
2. Shuffle indices randomly (with optional seed)
3. Split indices based on ratio
4. Use train indices for training set
5. Use test indices for testing set
```

**Features:**
- Configurable test size
- Optional random seed for reproducibility
- Maintains feature-target alignment

### Evaluation Metrics

#### Accuracy
```
Accuracy = (TP + TN) / (TP + TN + FP + FN)
```

#### Precision
```
Precision = TP / (TP + FP)
```
Measures how many predicted positives were actually positive.

#### Recall
```
Recall = TP / (TP + FN)
```
Measures how many actual positives were correctly identified.

#### F1-Score
```
F1-Score = 2 * (Precision * Recall) / (Precision + Recall)
```
Harmonic mean of precision and recall for balanced evaluation.

#### Confusion Matrix
```
           Predicted
           0    1
Actual 0  TN   FP
       1  FN   TP

Where:
- TP: True Positives
- TN: True Negatives
- FP: False Positives
- FN: False Negatives
```

**Multi-class Support:**
- Metrics calculated for each class
- Macro-averaged for overall performance
- Confusion matrix supports multiple classes

## Data Persistence

### Supabase Integration

The application uses Supabase (PostgreSQL) for data persistence with Row Level Security (RLS).

### Database Schema

#### datasets Table
```sql
CREATE TABLE datasets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  rows integer NOT NULL,
  columns integer NOT NULL,
  column_names jsonb NOT NULL,
  data jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);
```

**Purpose:** Store uploaded dataset information and data

**Key Fields:**
- `data`: JSONB array of row objects
- `column_names`: JSONB array of column names

#### pipelines Table
```sql
CREATE TABLE pipelines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dataset_id uuid REFERENCES datasets(id),
  name text NOT NULL,
  preprocessing jsonb DEFAULT '{}',
  split_ratio numeric DEFAULT 0.7,
  model_type text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

**Purpose:** Store pipeline configurations

**Key Fields:**
- `preprocessing`: JSONB object with preprocessing flags
- `split_ratio`: Numeric value between 0 and 1

#### results Table
```sql
CREATE TABLE results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pipeline_id uuid REFERENCES pipelines(id),
  accuracy numeric,
  metrics jsonb DEFAULT '{}',
  predictions jsonb DEFAULT '[]',
  created_at timestamptz DEFAULT now()
);
```

**Purpose:** Store model training results

**Key Fields:**
- `metrics`: JSONB object with additional metrics
- `predictions`: JSONB array of prediction values

### Row Level Security Policies

All tables have public access policies for demo purposes:

```sql
CREATE POLICY "Allow public read access"
  ON table_name FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert"
  ON table_name FOR INSERT
  TO anon
  WITH CHECK (true);
```

## PDF Export Functionality

### jsPDF Integration

The Results component includes PDF export functionality using jsPDF library.

**Features:**
- Professional report formatting
- Multi-page support
- Automatic page breaks
- Header and footer on each page
- Comprehensive metrics inclusion

**PDF Content:**
1. Title and generation date
2. Model information (type, dataset, samples)
3. Performance metrics (accuracy, precision, recall, F1-score)
4. Performance assessment message
5. Confusion matrix breakdown
6. Recommendations
7. Page numbers and footer

**Implementation:**
```typescript
const pdf = new jsPDF();
// Add content with proper formatting
pdf.text('Title', x, y);
pdf.addPage(); // For multi-page support
pdf.save('filename.pdf');
```

**File Naming:**
- Format: `ML_Results_{ModelName}_{Date}.pdf`
- Example: `ML_Results_Random_Forest_2024-01-15.pdf`

## File Processing

### CSV Parsing

Uses PapaParse library for robust CSV parsing.

**Features:**
- Header detection
- Dynamic typing (automatic type conversion)
- Empty line skipping
- Error handling

**Configuration:**
```typescript
Papa.parse(file, {
  header: true,
  dynamicTyping: true,
  skipEmptyLines: true,
  complete: (results) => { /* handle results */ },
  error: (error) => { /* handle error */ }
});
```

### Excel Parsing

Uses SheetJS (xlsx) library for Excel file processing.

**Features:**
- Support for .xlsx and .xls formats
- Multiple sheet handling (uses first sheet)
- Cell type detection
- Binary data reading

**Processing Flow:**
```
File → ArrayBuffer → XLSX.read → First Sheet → JSON → Validation
```

## State Management

The application uses React's built-in state management with hooks and Context API for theme management.

### Global State (App.tsx)

```typescript
interface PipelineState {
  dataset: Dataset | null;
  preprocessing: PreprocessingOptions;
  splitRatio: number;
  targetColumn: string | null;
  featureColumns: string[];
  modelType: 'logistic_regression' | 'decision_tree' | 'random_forest' | 'naive_bayes' | 'knn' | 'svm' | null;
  trainTestData: TrainTestSplit | null;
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
```

### Theme State (ThemeContext)

```typescript
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}
```

**Theme Management:**
- Persisted in localStorage
- Detects system preference on first load
- Applies 'dark' class to document root
- Smooth transitions between themes

### State Flow

```
Upload → Dataset
Preprocess → Preprocessing Config
Split → Train/Test Data + Column Selection
Model → Model Type + Results
```

## Error Handling

### Levels of Error Handling

1. **File Upload Errors**
   - Invalid file format
   - Empty files
   - Parsing errors

2. **Data Validation Errors**
   - Missing columns
   - Non-numeric data
   - Empty datasets after filtering

3. **Training Errors**
   - Insufficient data
   - Invalid model configuration
   - Runtime errors during training

### Error Display Pattern

All errors are displayed using a consistent UI pattern:

```tsx
<div className="flex items-start space-x-3 p-4 bg-red-50 border border-red-200 rounded-lg">
  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
  <div>
    <h3 className="font-medium text-red-800">Error Title</h3>
    <p className="text-sm text-red-700 mt-1">{errorMessage}</p>
  </div>
</div>
```

## Performance Considerations

### Optimization Strategies

1. **Client-Side Processing**
   - All ML operations run in browser
   - No server roundtrips for training
   - Instant feedback to users

2. **Data Validation**
   - Early validation prevents wasted processing
   - Type conversion at split stage
   - Missing value handling

3. **Component Rendering**
   - Conditional rendering based on step
   - Minimal re-renders with proper state management
   - Memoization opportunities for future optimization

### Limitations

1. **Dataset Size**
   - Recommended max: 10,000 rows
   - Browser memory constraints
   - Processing time increases with data size

2. **Model Complexity**
   - Six classification algorithms available
   - Ensemble methods (Random Forest) included
   - Limited hyperparameter tuning (fixed parameters)
   - No deep learning models

## Security Considerations

### Data Handling

- All data processing happens client-side
- No sensitive data sent to external APIs
- Supabase RLS protects database access

### Input Validation

- File type validation
- Data type checking
- Column existence verification
- Numeric value validation

## Testing Recommendations

### Unit Testing

Recommended test coverage:
- ML utility functions (scalers, models, metrics)
- File parsing functions
- Data validation logic

### Integration Testing

- End-to-end workflow testing
- Component interaction testing
- Database integration testing

### Manual Testing

- Upload various file formats
- Test with different dataset sizes
- Verify preprocessing effects
- Compare model performances

## Future Technical Improvements

1. **Performance**
   - Web Workers for ML processing
   - Lazy loading of components
   - Code splitting for libraries

2. **Features**
   - More ML algorithms
   - Cross-validation
   - Hyperparameter tuning UI
   - Model export functionality

3. **Architecture**
   - State management library (Redux/Zustand)
   - API layer for model serving
   - Caching strategy for datasets

4. **Developer Experience**
   - Comprehensive test suite
   - Storybook for component development
   - API documentation

## UI/UX Features

### Dark Mode Implementation

**Tailwind Configuration:**
```javascript
export default {
  darkMode: 'class',
  // ... other config
}
```

**Theme Application:**
- Dark mode controlled via 'dark' class on document root
- All components use `dark:` prefix for dark mode styles
- Smooth transitions between themes
- Persistent user preference

**Component Styling:**
- Gradient backgrounds adapt to theme
- Text colors adjust for contrast
- Border colors change appropriately
- Background colors switch between light/dark variants

### Animations

**CSS Animations (index.css):**
- `fadeIn`: Smooth entry animations
- `shake`: Error feedback animation
- `pulse-glow`: Attention-grabbing effects

**Component Transitions:**
- Hover effects with scale transforms
- Color transitions on theme change
- Smooth state changes

### Responsive Design

- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Flexible grid layouts
- Adaptive component sizing

## Build Configuration

### Vite Configuration

The project uses Vite for fast development and optimized builds.

**Key Settings:**
```typescript
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

### Dependencies

**New Dependencies:**
- `jspdf`: PDF generation library
- All existing dependencies maintained

**Package Management:**
- npm for dependency management
- Lock file for reproducible builds

### TypeScript Configuration

Strict mode enabled for type safety:
- `strict: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- `noFallthroughCasesInSwitch: true`

## Deployment

### Production Build

```bash
npm run build
```

**Output:**
- Optimized JavaScript bundles
- Minified CSS
- Static assets

### Environment Variables

Required for production:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Hosting Options

Compatible with:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

## Monitoring and Analytics

### Recommended Metrics

- Page load time
- Model training time
- File upload success rate
- Error rates by type
- User progression through steps

### Logging

Consider adding:
- Error logging service (e.g., Sentry)
- Analytics (e.g., Google Analytics, Plausible)
- Performance monitoring (e.g., Web Vitals)

## Conclusion

The No-Code ML Pipeline Builder demonstrates a well-architected approach to making machine learning accessible to non-technical users. The modular design, clear separation of concerns, and comprehensive error handling create a robust and maintainable application suitable for production use with appropriate scaling considerations.
