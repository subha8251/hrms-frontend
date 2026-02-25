import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";
import EmptyState from "./EmptyState";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchEmployees() {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest("/api/employees");
      setEmployees(data);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  }

  async function handleDelete(id) {
    await apiRequest(`/api/employees/${id}`, {
      method: "DELETE",
    });
    fetchEmployees();
  }

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="card">
      <h3>Employee List</h3>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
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