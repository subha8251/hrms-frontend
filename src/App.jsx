import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import AttendanceForm from "./components/AttendanceForm";
import AttendanceList from "./components/AttendanceList";
import "./styles.css";
import { useState } from "react";

export default function App() {
  const [refresh, setRefresh] = useState(false);

  function triggerRefresh() {
    setRefresh(!refresh);
  }
  return (
    <div className="container">
      <h1>HRMS Lite</h1>

      <div className="grid">
        <EmployeeForm onSuccess={triggerRefresh} />
        <EmployeeList refresh={refresh} />
      </div>

      <div className="grid">
        <AttendanceForm />
        <AttendanceList />
      </div>
    </div>
  );
}