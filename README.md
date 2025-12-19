# No-Code ML Pipeline Builder

A web-based, no-code Machine Learning pipeline builder that allows users to create and run simple ML workflows without writing any code. Built with React, TypeScript, and modern ML libraries. Features a beautiful, modern UI with dark/light theme support and comprehensive result reporting.

🔗 **Live App**: [Click here to try it out](https://nexml.netlify.app/)

## Features

### Core Functionality

1. **Dataset Upload**
   - Upload CSV or Excel files (.csv, .xlsx, .xls)
   - Drag-and-drop file upload interface
   - Display dataset information (rows, columns, column names)
   - Graceful error handling for invalid file formats
   - Real-time file validation

2. **Data Preprocessing**
   - Standardization (Z-score normalization)
   - Min-Max Scaling (Normalization)
   - Visual selection interface for preprocessing methods
   - Educational explanations for each method
   - Optional preprocessing (can be skipped)

3. **Train-Test Split**
   - Configurable split ratios (50-90% training data)
   - Interactive slider for easy adjustment
   - Visual display of training and testing sample counts
   - Column selection for features and target variable
   - Multi-select feature columns

4. **Model Selection** (6 Algorithms Available)
   - **Logistic Regression**: Linear model for binary classification
   - **Decision Tree Classifier**: Tree-based model for non-linear patterns
   - **Random Forest**: Ensemble of decision trees for improved accuracy
   - **Naive Bayes**: Probabilistic classifier, fast and efficient
   - **K-Nearest Neighbors (KNN)**: Instance-based learning algorithm
   - **Support Vector Machine (SVM)**: Effective for high-dimensional data
   - Detailed model descriptions with pros and cons
   - Best use case recommendations for each model

5. **Results & Visualization**
   - **Comprehensive Metrics**:
     - Accuracy: Overall correctness percentage
     - Precision: True positives / All predicted positives
     - Recall: True positives / All actual positives
     - F1-Score: Harmonic mean of precision and recall
   - **Visualizations**:
     - Interactive confusion matrix chart
     - Performance metrics radar chart
     - Color-coded metric cards
   - **Analysis Tools**:
     - Performance recommendations
     - Educational content explaining metrics
     - Detailed confusion matrix breakdown
   - **Export Capabilities**:
     - Download results as PDF report
     - Professional PDF formatting with all metrics

### User Experience

- **Step-based Workflow**: Clear progression through upload → preprocess → split → model → results
- **Visual Pipeline Flow**: Real-time visualization of pipeline progress in sidebar
- **Modern UI Design**: 
  - Beautiful gradient headers
  - Smooth animations and transitions
  - Responsive design for all screen sizes
  - Card-based layouts with shadows
- **Dark/Light Theme**: 
  - Toggle between dark and light modes
  - Theme preference persistence
  - System theme detection
  - Smooth theme transitions
- **Intuitive Interface**: Clean, modern design with clear status indicators
- **Beginner Friendly**: No coding required, explanations for each step
- **Footer**: Comprehensive footer with project information and links

## Tech Stack

### Frontend
- **React 18.3.1** - UI framework
- **TypeScript 5.5.3** - Type safety
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **Vite 5.4.2** - Fast build tool

### ML & Data Processing
- **ml-cart 2.1.1** - Decision Tree implementation
- **ml-matrix 6.12.1** - Matrix operations for ML
- **PapaParse 5.5.3** - CSV parsing
- **SheetJS (xlsx) 0.18.5** - Excel file parsing

### Visualization
- **Recharts 3.5.1** - Interactive charts and visualizations
- **Lucide React 0.344.0** - Modern icon library

### PDF Generation
- **jsPDF** - Client-side PDF generation for result reports

### Backend & Database
- **Supabase** - PostgreSQL database for data persistence
- **@supabase/supabase-js 2.57.4** - Database interaction

## Project Structure

```
src/
├── components/
│   ├── DatasetUpload.tsx       # File upload interface
│   ├── DataPreprocessing.tsx    # Preprocessing configuration
│   ├── TrainTestSplit.tsx       # Train-test split settings
│   ├── ModelSelection.tsx       # Model selection and training
│   ├── Results.tsx               # Results display with visualizations
│   ├── PipelineFlow.tsx         # Visual pipeline flow sidebar
│   ├── ThemeToggle.tsx           # Dark/light theme switcher
│   └── Footer.tsx                # Footer component
├── contexts/
│   └── ThemeContext.tsx          # Theme management context
├── lib/
│   ├── supabase.ts              # Supabase client configuration
│   ├── ml-utils.ts              # ML algorithms and utilities
│   └── file-parser.ts           # File parsing utilities
├── types/
│   └── ml-cart.d.ts             # Type definitions
├── App.tsx                       # Main application component
├── main.tsx                      # Application entry point
└── index.css                     # Global styles with animations
```

## Database Schema

### Tables

1. **datasets**
   - Stores uploaded dataset information
   - Columns: id, name, rows, columns, column_names, data, created_at

2. **pipelines**
   - Stores pipeline configurations
   - Columns: id, dataset_id, name, preprocessing, split_ratio, model_type, created_at, updated_at

3. **results**
   - Stores model training results
   - Columns: id, pipeline_id, accuracy, metrics, predictions, created_at

## ML Implementation

### Preprocessing

**StandardScaler**
- Transforms features to have mean = 0 and standard deviation = 1
- Formula: z = (x - μ) / σ
- Useful when features have different scales

**MinMaxScaler**
- Scales features to a fixed range [0, 1]
- Formula: x_scaled = (x - min) / (max - min)
- Preserves the shape of the original distribution

### Models

**Logistic Regression**
- Binary classification using sigmoid activation
- Gradient descent optimization
- 1000 iterations with learning rate of 0.01
- Best for: Linearly separable data, interpretability

**Decision Tree Classifier**
- Tree-based classification
- Handles non-linear relationships
- Uses entropy for split decisions
- Best for: Non-linear patterns, feature importance

**Random Forest**
- Ensemble of 10 decision trees
- Bootstrap sampling (80% of data per tree)
- Reduces overfitting through voting
- Best for: Complex patterns, high accuracy needs

**Naive Bayes**
- Probabilistic classifier based on Bayes theorem
- Gaussian distribution assumption
- Very fast training and prediction
- Best for: Text classification, small datasets, speed

**K-Nearest Neighbors (KNN)**
- Instance-based learning (k=5)
- Classifies based on k nearest neighbors
- No training phase required
- Best for: Non-linear patterns, small to medium datasets

**Support Vector Machine (SVM)**
- Linear SVM with hinge loss
- Finds optimal separating hyperplane
- Effective for high-dimensional data
- Best for: High-dimensional data, complex boundaries

### Evaluation Metrics

- **Accuracy**: Percentage of correct predictions out of all predictions
- **Precision**: Measures how many predicted positives were actually positive
- **Recall**: Measures how many actual positives were correctly identified
- **F1-Score**: Harmonic mean of precision and recall for balanced evaluation
- **Confusion Matrix**: Detailed breakdown of True Positives, True Negatives, False Positives, False Negatives

## Usage Guide

### Step 1: Upload Dataset
1. Click or drag-and-drop a CSV or Excel file
2. Supported formats: .csv, .xlsx, .xls
3. Dataset should have numeric features and a binary target column (0/1)
4. File is automatically validated and parsed

### Step 2: Configure Preprocessing
1. Choose preprocessing methods:
   - **Standardization**: For features with different scales
   - **Normalization**: To scale to [0, 1] range
2. You can skip preprocessing if data is already prepared
3. Click "Continue"

### Step 3: Train-Test Split
1. Select split ratio using the slider (50-90% training data)
2. Choose target column (what you want to predict)
3. Select feature columns (input variables) - multi-select available
4. View real-time training and testing sample counts
5. Click "Continue"

### Step 4: Select Model
1. Choose from 6 available algorithms:
   - Logistic Regression
   - Decision Tree
   - Random Forest
   - Naive Bayes
   - K-Nearest Neighbors
   - Support Vector Machine
2. Review model descriptions, pros, cons, and best use cases
3. Click "Train Model"

### Step 5: View Results
1. Review comprehensive performance metrics:
   - Accuracy, Precision, Recall, F1-Score
2. Analyze visualizations:
   - Confusion matrix chart
   - Performance metrics radar chart
3. Read performance recommendations
4. **Download PDF Report**: Click "Download PDF" to export results
5. Start a new pipeline if needed

### Theme Customization
1. Click the theme toggle button in the header (moon/sun icon)
2. Switch between light and dark modes
3. Theme preference is automatically saved

## Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Running Development Server
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

### Type Checking
```bash
npm run typecheck
```

### Linting
```bash
npm run lint
```

## Environment Variables

Create a `.env` file with the following variables:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Key Design Decisions

1. **Client-Side ML**: All ML processing happens in the browser using JavaScript libraries for instant results without server roundtrips

2. **Step-Based Flow**: Linear progression through steps ensures users understand each phase of the ML pipeline

3. **Visual Feedback**: Pipeline flow sidebar provides constant visual feedback on progress and configuration

4. **Persistent Storage**: Supabase database stores datasets and results for future reference and analysis

5. **Beginner-Friendly**: Clear explanations, tooltips, and guidance make ML accessible to non-technical users

6. **Modern UI**: Gradient designs, smooth animations, and responsive layouts provide an excellent user experience

7. **Theme Support**: Dark/light mode with persistence for user preference

8. **Export Capabilities**: PDF export allows users to save and share their results professionally

## Performance Considerations

- Large datasets may take longer to process in the browser
- Recommended dataset size: < 10,000 rows for optimal performance
- Train-test split uses seeded random shuffle for reproducibility
- All ML algorithms are optimized for browser execution

## Features Comparison

| Feature | Status |
|---------|--------|
| Dataset Upload (CSV/Excel) | ✅ |
| Data Preprocessing | ✅ |
| Train-Test Split | ✅ |
| 6 Classification Algorithms | ✅ |
| Comprehensive Metrics | ✅ |
| Interactive Visualizations | ✅ |
| Dark/Light Theme | ✅ |
| PDF Export | ✅ |
| Responsive Design | ✅ |
| Error Handling | ✅ |

## Future Enhancements

- Support for multi-class classification
- Additional models (Neural Networks, Gradient Boosting)
- Feature engineering capabilities
- Model comparison tools
- Export trained models
- Cross-validation support
- ROC curve and AUC metrics
- Feature importance visualization
- Hyperparameter tuning interface
- Model versioning and history

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT

## Author

Built as a demonstration of no-code ML pipeline capabilities with modern web technologies.
