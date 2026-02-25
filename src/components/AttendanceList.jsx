import { useState } from "react";
import { apiRequest } from "../api/api";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";
import EmptyState from "./EmptyState";

export default function AttendanceList() {
  const [employeeId, setEmployeeId] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchAttendance() {
    if (!employeeId) return;

    setLoading(true);
    setError("");

    try {
      const data = await apiRequest(
        `/api/attendance/${employeeId}`
      );
      setRecords(data);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  }

  return (
    <div className="card">
      <h3>View Attendance</h3>

      <div className="row">
        <input
          placeholder="Employee ID"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <button onClick={fetchAttendance}>Search</button>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && records.length === 0 && (
        <EmptyState message="No attendance records." />
      )}

      {records.map((r, i) => (
        <div key={i} className="list-item">
          <span>{r.date}</span>
          <span>{r.status}</span>
        </div>
      ))}
    </div>
  );
}