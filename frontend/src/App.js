import React, { useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function App() {
  const [formData, setFormData] = useState({
    age: "",
    income: "",
    creditScore: "",
    loanAmount: "",
    tenure: "",
  });
  const [result, setResult] = useState("");
  const [chartData, setChartData] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePredict = async () => {
    console.log("Sending data:", formData);
    try {
      const response = await axios.post("http://localhost:5000/predict", formData);
      console.log("Response received:", response.data);

      if (response.data && response.data.prediction) {
        setResult(response.data.prediction);

        // Generate visualization
        const values = [
          Number(formData.age),
          Number(formData.income),
          Number(formData.creditScore),
          Number(formData.loanAmount),
          Number(formData.tenure),
        ];

        setChartData({
          labels: ["Age", "Income", "Credit Score", "Loan Amount", "Tenure"],
          datasets: [
            {
              label: "Input Parameters",
              data: values,
              backgroundColor: [
                "rgba(0,255,255,0.6)",
                "rgba(0,255,100,0.6)",
                "rgba(255,0,255,0.6)",
                "rgba(255,255,0,0.6)",
                "rgba(0,100,255,0.6)",
              ],
              borderColor: "rgba(255,255,255,0.8)",
              borderWidth: 1.5,
            },
          ],
        });
      } else {
        alert("No prediction received.");
      }
    } catch (error) {
      console.error("Error during prediction:", error);
      alert("Prediction failed. Please check backend connection.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top, #0a0f1a, #000)",
        color: "#00ffff",
        fontFamily: "Poppins, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ color: "#00ffea", fontSize: "2rem", marginBottom: "1rem" }}>
        💡 Loan Default Prediction Dashboard
      </h1>

      <div
        style={{
          background: "rgba(20, 20, 40, 0.8)",
          padding: "2rem",
          borderRadius: "15px",
          boxShadow: "0 0 15px #00ffff",
          width: "350px",
        }}
      >
        {["age", "income", "creditScore", "loanAmount", "tenure"].map((field) => (
          <input
            key={field}
            type="number"
            name={field}
            value={formData[field]}
            onChange={handleChange}
            placeholder={field.replace(/([A-Z])/g, " $1")}
            style={{
              width: "100%",
              margin: "8px 0",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #00ffff",
              background: "rgba(0,0,0,0.4)",
              color: "#00ffea",
              outline: "none",
            }}
          />
        ))}

        <button
          onClick={handlePredict}
          style={{
            marginTop: "10px",
            width: "100%",
            padding: "12px",
            background: "#00ffea",
            color: "#000",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.background = "#0ff")}
          onMouseOut={(e) => (e.target.style.background = "#00ffea")}
        >
          Predict
        </button>

        {result && (
          <div
            style={{
              marginTop: "15px",
              padding: "10px",
              borderRadius: "8px",
              background:
                result.includes("No Default") ? "rgba(0,255,100,0.3)" : "rgba(255,0,80,0.3)",
              boxShadow: result.includes("No Default")
                ? "0 0 10px #00ff80"
                : "0 0 10px #ff0055",
              textAlign: "center",
              color: result.includes("No Default") ? "#00ff80" : "#ff4081",
            }}
          >
            <h3>{result}</h3>
          </div>
        )}
      </div>

      {chartData && (
        <div
          style={{
            marginTop: "2rem",
            background: "rgba(15,15,35,0.9)",
            padding: "1.5rem",
            borderRadius: "15px",
            boxShadow: "0 0 15px #00ffff",
            width: "450px",
          }}
        >
          <h3 style={{ textAlign: "center", color: "#00ffff" }}>Input Data Overview</h3>
          <Bar data={chartData} />
        </div>
      )}
    </div>
  );
}

export default App;
