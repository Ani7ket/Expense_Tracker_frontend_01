import { useState } from "react";
import Sidebar from "./components/Sidebar";
import UploadCSV from "./pages/UploadCSV";
import CashflowDashboard from "./pages/CashflowDashboard";
import SavingsDashboard from "./pages/SavingsDashboard";
import ExpenseDashboard from "./pages/ExpenseDashboard";
import CreditDashboard from "./pages/CreditDashboard";

function App() {
  const [dataLoaded, setDataLoaded] = useState(false);

  return (
    <>
      <Sidebar />

      <div className="dashboard">
        {/* Upload always visible */}
        <UploadCSV onUploadSuccess={() => setDataLoaded(true)} />

        {/* Dashboards visible ONLY after upload */}
        {dataLoaded && (
          <>
            <CashflowDashboard dataLoaded={dataLoaded} />
            <SavingsDashboard />
            <ExpenseDashboard />
            <CreditDashboard />
          </>
        )}
      </div>
    </>
  );
}

export default App;
