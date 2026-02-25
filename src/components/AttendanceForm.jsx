import { useState } from "react";
import { apiRequest } from "../api/api";

export default function AttendanceForm({ onSuccess }) {
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    employee_id: "",
    date: today,
    status: "Present",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await apiRequest("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      setSuccess("Attendance marked successfully");

      if (typeof onSuccess === "function") {
        onSuccess();
      }

      setForm({
        employee_id: "",
        date: today,
        status: "Present",
      });

      // Auto hide success after 3 seconds
      setTimeout(() => {
        setSuccess("");
      }, 3000);

    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="card">
      <h3>Mark Attendance</h3>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Employee ID"
          value={form.employee_id}
          onChange={(e) =>
            setForm({ ...form, employee_id: e.target.value })
          }
          required
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
          required
        />

        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option>Present</option>
          <option>Absent</option>
        </select>

        <button type="submit">Mark Attendance</button>
      </form>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </div>
  );
}