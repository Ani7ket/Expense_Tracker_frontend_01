import { useEffect, useState } from "react";
import axios from "axios";

function PredictionDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/predict-expense")
      .then(res => setData(res.data));
  }, []);

  if (!data) return null;

  return (
    <div className="card">
      <h3>AI Expense Prediction</h3>
      <p><b>Predicted Next Month Expense:</b></p>
      <h2 style={{ color: "#38bdf8" }}>
        ₹{data.predictedNextMonthExpense}
      </h2>
      <small>{data.logic}</small>
    </div>
  );
}

export default PredictionDashboard;
