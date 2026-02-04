import React, { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

function ExpenseDashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/expenses-by-category")
      .then(res => {
        const formatted = Object.keys(res.data).map(key => ({
          name: key,
          value: res.data[key]
        }));
        setData(formatted);
      })
      .catch(err => console.error(err));
  }, []);

  const COLORS = ["#ff7043", "#42a5f5", "#66bb6a", "#ab47bc", "#ffa726"];

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Expense Breakdown</h3>

      <PieChart width={350} height={300}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}

export default ExpenseDashboard;
