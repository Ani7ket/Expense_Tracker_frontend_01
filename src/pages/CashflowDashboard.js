import { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

function CashflowDashboard({ dataLoaded }) {
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  useEffect(() => {
    if (!dataLoaded) return;

    axios
      .get("http://localhost:5000/api/cashflow")
      .then((res) => {
        // setIncome(res.data.totalIncome);
        // setExpense(res.data.totalExpense);
        setIncome(Number(res.data.totalIncome) || 0);
        setExpense(Number(res.data.totalExpense) || 0);

      })
      .catch(console.error);
  }, [dataLoaded]);

  if (!dataLoaded) {
    return (
      <div className="card">
        <h3>FlowWise – Cash Flow Dashboard</h3>
        <p>No data available. Please upload a CSV file.</p>
      </div>
    );
  }

  // const balance = income - expense;
  const balance = Number(income) - Number(expense);


  const data = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  return (
    <div className="card">
      <h3>FlowWise – Cash Flow Dashboard</h3>

      <div className="kpi-label">Income</div>
      <div className="kpi green">₹{income.toLocaleString()}</div>

      <div className="kpi-label">Expense</div>
      <div className="kpi red">₹{expense.toLocaleString()}</div>

      <div className="kpi-label">Balance</div>
      <div className="kpi blue">₹{balance.toLocaleString()}</div>

      {income > 0 || expense > 0 ? (
  <PieChart width={260} height={260}>
    <Pie
      data={data}
      cx="50%"
      cy="50%"
      outerRadius={90}
      dataKey="value"
      label
    >
      {data.map((_, index) => (
        <Cell key={index} fill={COLORS[index]} />
      ))}
    </Pie>
    <Tooltip />
  </PieChart>
) : (
  <p style={{ marginTop: 20 }}>No chart data available</p>
)}

        {/* <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={90}
          dataKey="value"
          label
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart> */}
    </div>
  );
}

export default CashflowDashboard;
