import { useState } from "react";
import { apiRequest } from "../api/api";

export default function EmployeeForm({ onSuccess }) {
  const [form, setForm] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function getFriendlyError(message) {
    if (!message) return "Something went wrong. Please try again.";

    if (message.includes("already exists"))
      return "Employee ID already exists. Please use a different ID.";

    if (message.includes("email"))
      return "Please enter a valid email address.";

    return message;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await apiRequest("/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      setSuccess("Employee added successfully");

      setForm({
        employee_id: "",
        full_name: "",
        email: "",
        department: "",
      });

      if (typeof onSuccess === "function") {
        onSuccess();
      }

      // auto clear success message
      setTimeout(() => {
        setSuccess("");
      }, 3000);

    } catch (err) {
      setError(getFriendlyError(err.message));
    }
  }

  return (
    <div className="card">
      <h3>Add Employee</h3>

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
          placeholder="Full Name"
          value={form.full_name}
          onChange={(e) =>
            setForm({ ...form, full_name: e.target.value })
          }
          required
        />

        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          required
        />

        <input
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({ ...form, department: e.target.value })
          }
          required
        />

        <button type="submit">Add Employee</button>
      </form>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </div>
  );
}