import React, { useEffect, useState } from "react";
import axios from "axios";

function CreditDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/credit")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!data) return <p>Loading credit data...</p>;

  const color =
    data.status === "Good" ? "green" :
    data.status === "Warning" ? "orange" : "red";

  return (
    <div style={{
      marginTop: "20px",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      maxWidth: "400px"
    }}>
      <h3>Credit Health</h3>

      <p><b>Monthly Income:</b> ₹{data.income}</p>
      <p><b>Credit Limit:</b> ₹{data.creditLimit}</p>
      <p><b>Monthly EMI:</b> ₹{data.monthlyEMI}</p>

      <p style={{ color, fontSize: "18px" }}>
        <b>Credit Utilization:</b> {data.creditUtilization}%
      </p>

      <p><b>Status:</b> {data.status}</p>
    </div>
  );
}

export default CreditDashboard;
