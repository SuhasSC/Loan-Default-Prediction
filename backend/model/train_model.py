# train_model.py
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

np.random.seed(42)
data_size = 1000

ages = np.random.randint(18, 65, data_size)
credit_scores = np.random.randint(300, 900, data_size)
incomes = np.random.randint(10000, 100000, data_size)
loan_amounts = np.random.randint(5000, 300000, data_size)
tenures = np.random.randint(1, 10, data_size)   # new feature

# Loan repayment rule
# Loan repayment rule
def can_repay(age, credit_score, income, loan_amount, tenure):
    if age < 21 or age > 60 or credit_score < 700 or income < 25000 or loan_amount > 5 * income or tenure > 7:
        return 0
    else:
        return 1

repay = [can_repay(a, c, i, l, t) for a, c, i, l, t in zip(ages, credit_scores, incomes, loan_amounts, tenures)]

df = pd.DataFrame({
    'Age': ages,
    'CreditScore': credit_scores,
    'Income': incomes,
    'LoanAmount': loan_amounts,
    'Tenure': tenures,
    'WillRepay': repay
})

# -------------------------------
# STEP 2: SPLIT DATA
# -------------------------------
X = df[['Age', 'CreditScore', 'Income', 'LoanAmount', 'Tenure']]
y = df['WillRepay']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# -------------------------------
# STEP 3: TRAIN MODEL
# -------------------------------
model = RandomForestClassifier(
    n_estimators=250,
    max_depth=10,
    random_state=42,
)
model.fit(X_train, y_train)

# -------------------------------
# STEP 4: EVALUATE MODEL
# -------------------------------
accuracy = model.score(X_test, y_test)
print(f"✅ Model trained successfully with accuracy: {accuracy*100:.2f}%")

# -------------------------------
# STEP 5: SAVE MODEL
# -------------------------------
joblib.dump(model, 'loan_prediction_model.pkl')
print("💾 Model saved as 'loan_prediction_model.pkl'")
