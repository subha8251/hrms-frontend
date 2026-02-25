import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";
import EmptyState from "./EmptyState";

export default function EmployeeList({ refresh }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function fetchEmployees() {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest("/api/employees");
      setEmployees(data);
    } catch (err) {
      setError(err.message || "Failed to load employees.");
    }

    setLoading(false);
  }

  async function handleDelete(id) {
    setError("");
    setSuccess("");

    try {
      await apiRequest(`/api/employees/${id}`, {
        method: "DELETE",
      });

      setSuccess("Employee deleted successfully");
      fetchEmployees();

      // auto clear success
      setTimeout(() => {
        setSuccess("");
      }, 3000);

    } catch (err) {
      setError(err.message || "Failed to delete employee.");
    }
  }

  useEffect(() => {
    fetchEmployees();
  }, [refresh]);

  return (
    <div className="card">
      <h3>Employee List</h3>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {success && <p className="success">{success}</p>}

      {!loading && employees.length === 0 && (
        <EmptyState message="No employees found." />
      )}

      {employees.map((emp) => (
        <div key={emp.employee_id} className="list-item">
          <div>
            <strong>{emp.full_name}</strong>
            <p>{emp.department}</p>
          </div>
          <button
            className="delete-btn"
            onClick={() => handleDelete(emp.employee_id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}