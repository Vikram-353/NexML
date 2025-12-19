# User Guide: No-Code ML Pipeline Builder

## Introduction

Welcome to the No-Code ML Pipeline Builder! This guide will help you understand how to use the application to train machine learning models without writing any code.

## What is Machine Learning?

Machine Learning (ML) is a way for computers to learn patterns from data and make predictions. For example:
- Predicting if a loan application will be approved
- Detecting spam emails
- Recommending products

## Getting Started

### What You Need

1. A dataset file (CSV or Excel format)
2. Your dataset should have:
   - Multiple columns with numbers
   - One column that represents what you want to predict (like "yes/no" or "0/1")

### Sample Dataset

The application includes a sample dataset (`sample-data.csv`) that predicts loan approvals based on:
- Age
- Income
- Credit Score
- Loan Amount
- Approved (0 = No, 1 = Yes)

## Step-by-Step Tutorial

### Step 1: Upload Your Dataset

**What to do:**
1. Click the upload area or drag your file onto it
2. Wait for the file to upload
3. You'll see a success message when it's ready

**What happens:**
- The application reads your file
- It counts the rows and columns
- It stores the data for processing

**Tips:**
- Use CSV files for best results
- Make sure your file has column headers
- Remove any empty rows

**Troubleshooting:**
- "Upload Failed" error: Check that your file is a CSV or Excel file
- "Empty dataset" error: Make sure your file has data in it

### Step 2: Choose Preprocessing

**What to do:**
1. Read the descriptions of each preprocessing method
2. Check the boxes for methods you want to use
3. Click "Continue"

**What is Preprocessing?**

Preprocessing prepares your data for training. Think of it like preparing ingredients before cooking.

**Standardization:**
- Makes all your numbers use the same scale
- Example: Converting inches and feet to the same unit
- Use when: Your columns have very different ranges (like age: 20-60 and income: 30,000-100,000)

**Normalization:**
- Squeezes all numbers between 0 and 1
- Example: Converting grades to percentages
- Use when: You want everything on the same 0-1 scale

**Tips:**
- You can use both methods together
- You can skip preprocessing if your data is already prepared
- When in doubt, try Standardization first

### Step 3: Configure Train-Test Split

**What to do:**
1. Move the slider to choose your split ratio
2. Select your target column (what you want to predict)
3. Check the boxes for your feature columns (what you'll use to predict)
4. Click "Continue"

**What is Train-Test Split?**

Imagine you're studying for a test:
- **Training Data**: Like your study materials - this is what the model learns from
- **Testing Data**: Like the actual test - this is how we check if the model really learned

**Choosing the Split Ratio:**
- 70% Train / 30% Test: Balanced approach (recommended for beginners)
- 80% Train / 20% Test: More learning, less testing (good for larger datasets)
- 60% Train / 40% Test: More testing (good for smaller datasets)

**Choosing Columns:**

**Target Column:**
- This is what you want to predict
- Example: "approved" column in loan dataset (0 = rejected, 1 = approved)
- Should usually be the last column

**Feature Columns:**
- These are the inputs used to make predictions
- Example: age, income, credit_score, loan_amount
- Usually all columns except the target

**Tips:**
- More training data = better learning
- More testing data = better evaluation
- The split is random but reproducible

### Step 4: Select and Train Model

**What to do:**
1. Read about each model
2. Click on the model you want to use
3. Click "Train Model"
4. Wait for training to complete (usually a few seconds)

**Available Models (6 Options):**

**1. Logistic Regression**
- **Best for:** Linearly separable data, interpretability
- **Example:** Predicting loan approval where higher income = higher chance
- **Pros:** Fast training, interpretable, good for linearly separable data, low memory usage
- **Cons:** Assumes linear relationships, may underfit complex patterns

**2. Decision Tree**
- **Best for:** Non-linear relationships, feature importance
- **Example:** "If age > 30 AND income > 60000, then approve"
- **Pros:** Handles non-linear patterns, no feature scaling needed, easy to interpret, shows feature importance
- **Cons:** Can overfit, sensitive to small data variations, unstable

**3. Random Forest**
- **Best for:** Complex patterns, high accuracy needs
- **Example:** Combining multiple decision trees for better predictions
- **Pros:** Reduces overfitting, handles non-linear patterns, feature importance, robust to outliers
- **Cons:** Slower training, less interpretable, higher memory usage

**4. Naive Bayes**
- **Best for:** Text classification, small datasets, speed
- **Example:** Quick predictions with probabilistic approach
- **Pros:** Very fast training, works well with small datasets, good for text classification, probabilistic outputs
- **Cons:** Assumes feature independence, may oversimplify relationships

**5. K-Nearest Neighbors (KNN)**
- **Best for:** Non-linear patterns, small to medium datasets
- **Example:** Classifying based on similar examples
- **Pros:** Simple to understand, no training phase, works well for non-linear data, adapts to new data
- **Cons:** Slow prediction, sensitive to irrelevant features, memory intensive

**6. Support Vector Machine (SVM)**
- **Best for:** High-dimensional data, complex boundaries
- **Example:** Finding optimal separation between classes
- **Pros:** Effective in high dimensions, memory efficient, versatile, good generalization
- **Cons:** Does not scale well, sensitive to feature scaling, black box model

**Which Should You Choose?**
- **Beginners:** Start with Logistic Regression for simplicity
- **Complex Patterns:** Try Random Forest or Decision Tree
- **Speed Needed:** Use Naive Bayes or Logistic Regression
- **High Accuracy:** Try Random Forest
- **Experiment:** Try different models and compare results!

**What Happens During Training:**
- The model looks at the training data
- It finds patterns (like "higher income = more approvals")
- It creates rules for making predictions
- It tests itself on the testing data

### Step 5: View Results and Download Report

**What You'll See:**

**1. Performance Metrics:**
- **Accuracy**: Overall percentage of correct predictions
- **Precision**: How many predicted positives were actually positive
- **Recall**: How many actual positives were correctly identified
- **F1-Score**: Balanced measure combining precision and recall

**2. Visualizations:**
- **Confusion Matrix Chart**: Visual breakdown of predictions
- **Performance Metrics Radar Chart**: Overview of all metrics
- **Color-Coded Cards**: Quick visual assessment of performance

**3. Analysis:**
- Performance assessment message
- Recommendations for improvement
- Educational content explaining metrics

**4. Export Results:**
- Click "Download PDF" button to export your results
- PDF includes:
  - Model information
  - All performance metrics
  - Confusion matrix breakdown
  - Recommendations
  - Generation date
- File automatically named: `ML_Results_{ModelName}_{Date}.pdf`

**Understanding Your Results:**

**Accuracy:**
- 90%+ = Excellent! Your model is highly accurate
- 80-90% = Good performance
- 70-80% = Fair, consider trying different models
- Below 70% = Low, try different features or preprocessing

**Precision vs Recall:**
- **High Precision, Low Recall**: Model is conservative (fewer false positives, but misses some positives)
- **Low Precision, High Recall**: Model is aggressive (catches most positives, but has false positives)
- **Balanced**: Both precision and recall are similar (ideal)

**F1-Score:**
- Combines precision and recall
- Higher is better
- Use when you need balanced evaluation

**Tips for Better Results:**

**If Accuracy is Low (<70%):**
1. Try different preprocessing methods
2. Select different feature columns
3. Try a different model (especially Random Forest)
4. Check if your data has enough examples
5. Ensure your target column has both 0s and 1s

**If You Want to Improve:**
1. Experiment with different models
2. Try different split ratios
3. Use both preprocessing methods
4. Select more or fewer features
5. Review the recommendations provided

## Theme Customization

### Dark/Light Mode

The application supports both dark and light themes for your comfort.

**How to Switch Themes:**
1. Look for the moon/sun icon button in the top-right of the header
2. Click it to toggle between dark and light modes
3. Your preference is automatically saved
4. The theme will persist across sessions

**When to Use Each:**
- **Light Mode**: Better for daytime use, easier to read in bright environments
- **Dark Mode**: Better for nighttime use, reduces eye strain, modern appearance

**Features:**
- Smooth transitions between themes
- All components adapt automatically
- Charts and visualizations adjust colors
- Professional appearance in both modes

## Understanding Your Results

**Fair Results (Accuracy 60-80%):**
- Your model works but could be better
- Try:
  - Different preprocessing methods
  - The other model
  - Different feature columns

**Poor Results (Accuracy <60%):**
- Your model needs improvement
- Try:
  - Adding more features
  - Using different preprocessing
  - Getting more data
  - The features might not predict the target well

**Start New Pipeline:**
- Click this button to build another pipeline
- Try different settings to compare results

## Common Questions

### How much data do I need?
- Minimum: 50 rows
- Recommended: 200+ rows
- More data usually = better results

### What if my accuracy is low?
Try these in order:
1. Use standardization preprocessing
2. Try the other model
3. Check if you selected the right columns
4. Make sure your data has clear patterns

### Can I use this for predictions?
- The application trains models but doesn't save them for future predictions
- It's designed for learning and experimentation
- For production use, you'd need to export and deploy the model

### What types of problems can I solve?
This builder works for **binary classification** problems:
- Yes/No questions
- Approved/Rejected decisions
- Pass/Fail outcomes
- Any 0/1 or true/false predictions

### My file won't upload, what's wrong?
Check these:
- File must be .csv, .xlsx, or .xls
- File must have column headers
- File must contain data
- File size should be reasonable (<10MB)

### How long does training take?
- Usually a few seconds
- Longer for larger datasets
- Decision Trees may take longer than Logistic Regression

## Tips for Success

### Data Preparation
1. **Clean your data:** Remove rows with missing values
2. **Use numbers:** Text columns won't work (except column headers)
3. **Binary target:** Your target should be 0/1 or similar binary values
4. **Meaningful features:** Choose columns that logically relate to your target

### Experimentation
1. **Try both models:** Different models work better for different data
2. **Test preprocessing:** Try with and without preprocessing
3. **Adjust split ratio:** See how it affects accuracy
4. **Feature selection:** Try different combinations of features

### Interpreting Results
1. **Don't just look at accuracy:** Check the confusion matrix too
2. **False positives vs false negatives:** Consider which errors are more costly
3. **Compare models:** Train both models and compare their confusion matrices
4. **Real-world context:** 85% accuracy might be great or terrible depending on your use case

## Example Walkthrough

Let's walk through the sample loan dataset:

**Dataset:** Loan applications with age, income, credit score, loan amount, and approval status

**Step 1: Upload**
- Upload `sample-data.csv`
- See: 40 rows, 5 columns

**Step 2: Preprocessing**
- Choose: Standardization
- Reason: Income and age have very different scales

**Step 3: Split**
- Split: 70% train, 30% test
- Target: "approved" column
- Features: age, income, credit_score, loan_amount

**Step 4: Model**
- Try: Logistic Regression first
- Wait: About 2 seconds
- Result: See accuracy score

**Step 5: Results**
- Accuracy: Should be 80%+ with this dataset
- Confusion Matrix: Shows prediction patterns
- Interpretation: Model successfully learned that higher income, credit score predict approval

**Try Again:**
- Go back and try Decision Tree
- Compare results
- Which model performed better?

## Best Practices

### For Beginners
- Start with the sample dataset
- Use Standardization preprocessing
- Choose 70-30 split
- Try Logistic Regression first
- Don't worry if first attempt isn't perfect

### For Better Results
- Ensure data quality
- Choose relevant features
- Experiment with both models
- Try different preprocessing combinations
- Understand your confusion matrix

### For Learning
- Try intentionally bad configurations to see what happens
- Compare results with and without preprocessing
- Test different split ratios
- Experiment with different feature combinations

## Troubleshooting Guide

| Problem | Solution |
|---------|----------|
| File won't upload | Check file format (must be CSV or Excel) |
| "No valid numeric data" error | Ensure selected columns contain numbers |
| Very low accuracy | Try different preprocessing or model |
| Training takes forever | Dataset might be too large (>10,000 rows) |
| Can't select columns | Make sure you selected a target column first |

## Getting Help

If you're stuck:
1. Read the tooltips and information boxes in the app
2. Review this user guide
3. Try the sample dataset first
4. Check the Technical Documentation for advanced details

## Next Steps

After mastering the basics:
1. Try your own datasets
2. Experiment with different preprocessing combinations
3. Compare model performances
4. Learn about other ML algorithms
5. Explore more advanced ML tools and frameworks

## Glossary

- **Accuracy:** Percentage of correct predictions
- **Binary Classification:** Predicting one of two possible outcomes (yes/no, 0/1)
- **Confusion Matrix:** Table showing prediction correctness
- **Feature:** Input variable used for prediction (e.g., age, income)
- **Model:** The trained algorithm that makes predictions
- **Normalization:** Scaling data to 0-1 range
- **Preprocessing:** Preparing data before training
- **Split Ratio:** Percentage of data used for training vs testing
- **Standardization:** Transforming data to mean=0, std=1
- **Target:** The variable you want to predict (e.g., approved/rejected)
- **Training:** Teaching the model by showing it examples
- **Testing:** Checking how well the model learned

## Conclusion

Congratulations! You now know how to build machine learning pipelines without code. Remember:
- Start simple
- Experiment freely
- Learn from results
- Practice makes perfect

Happy ML building!
