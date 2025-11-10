from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Load model
model = joblib.load('./model/loan_prediction_model.pkl')

@app.route('/')
def home():
    return jsonify({"message": "Loan Default Prediction API is running ✅"})

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    print("Received data:", data)

    try:
        # Arrange the inputs in the same order as training
        features = np.array([[ 
            float(data['age']),
            float(data['creditScore']),
            float(data['income']),
            float(data['loanAmount']),
            float(data['tenure'])
        ]])

        prediction = model.predict(features)
        result = "✅ Likely to Repay" if prediction[0] == 1 else "❌ Likely to Default"

        return jsonify({'prediction': result})
    except Exception as e:
        print("Error during prediction:", e)
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
