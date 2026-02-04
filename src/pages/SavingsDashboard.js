import React, { useEffect, useState } from "react";
import axios from "axios";

function SavingsDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/savings")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!data) return <p>Loading savings...</p>;

  return (
    <div style={{
      marginTop: "20px",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      maxWidth: "400px"
    }}>
      <h3>Automated Savings</h3>
      <p><b>Current Balance:</b> ₹{data.balance}</p>
      <p style={{ color: "green", fontSize: "18px" }}>
        <b>Recommended Savings:</b> ₹{data.recommendedSavings}
      </p>
    </div>
  );
}

export default SavingsDashboard;
