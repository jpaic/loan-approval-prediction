# Loan Approval Prediction

End-to-end machine learning classification project predicting loan approval decisions using Logistic Regression, Random Forest, and XGBoost with data preprocessing, exploratory data analysis, and comparative model evaluation.

## Key Highlights

- Built and compared three classification models:
  - Logistic Regression
  - Random Forest
  - XGBoost
- Performed exploratory data analysis (EDA) with class distribution, correlation analysis, feature distributions, and approval-rate visualizations
- Cleaned and validated the dataset by handling missing values, removing duplicates, and treating invalid negative financial values
- Built a complete preprocessing pipeline using median/most-frequent imputation, feature scaling, and one-hot encoding with `ColumnTransformer`
- Evaluated models using Accuracy, Precision, Recall, F1-score, and ROC-AUC
- Compared ROC curves, confusion matrices, and calculated feature importance using permutation importance

## Tech Stack

Python, Pandas, NumPy, Scikit-learn, XGBoost, Matplotlib, Seaborn

## Dataset

Kaggle **"Loan Risk Prediction Dataset"** (~5,000 synthetic loan applications).

Features include:

- Applicant age
- Income
- Loan amount
- Credit score
- Employment type
- Education
- City
- Years of experience

Target:

- **LoanApproved**
  - 1 = Approved
  - 0 = Rejected

The dataset intentionally contains missing values, slight class imbalance, and noisy observations to simulate real-world credit decision scenarios.

## Model Pipeline

1. Data loading
2. Exploratory Data Analysis (EDA)
3. Data cleaning
4. Missing value imputation
5. Feature encoding & scaling
6. Model training
7. Model comparison
8. Performance evaluation
9. Feature importance analysis

## Results / Conclusion

The training set contains 4,000 applications. On the 1,000 held-out cases, XGBoost and Random Forest agreed on 999 decisions. Each found 204 of 230 approvals. XGBoost made 10 false approvals and Random Forest made 11.

XGBoost had the highest F1 (0.9189), while Random Forest had the highest ROC-AUC (0.9366). The same split was used to compare and rank the models, so an independent evaluation would be needed to confirm the difference. These results describe synthetic approval decisions. The dataset contains no repayment outcomes.

## Presenting the dashboard

From `app/frontend`, run `npm ci` for the first setup, then `npm run dev`. Open the local URL printed by Next.js. The frontend uses the checked-in dashboard JSON. To regenerate it from the trusted project model files, run `python scripts/export_dashboard_data.py` from the project root with the Python dependencies installed.

1. **Start with the one disagreement.** Switch from XGBoost to Random Forest. Both missed 26 approvals. The extra error was a false approval.
2. **Explain why accuracy can mislead.** Predicting rejection for every application would be 77% accurate on this test split and would miss every approval. Show the model comparison, then open the confusion matrix if someone asks about precision or recall.
3. **Show one pattern in the data.** Of applications with a known credit score, 69 of 2,591 below 600 were approved, compared with 1,078 of 2,215 at or above 600. The other 194 applications had no recorded score.
4. **Close with the limitation.** A one-case advantage on a synthetic test set provides little evidence that one classifier will consistently outperform the other. For a follow-up experiment, compare models by cross-validation on the training set and evaluate the chosen model once on fresh data.
