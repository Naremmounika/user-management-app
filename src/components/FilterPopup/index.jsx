import { useState } from "react";
import "./index.css";

function FilterPopup({
  isOpen,
  onClose,
  onApply,
}) {
  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    department: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    const reset = {
      firstName: "",
      lastName: "",
      department: "",
    };

    setFilters(reset);
    onApply(reset);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="filter-overlay">

      <div className="filter-modal">

        <h2>Filter Users</h2>

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={filters.firstName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={filters.lastName}
          onChange={handleChange}
        />

        <select
          name="department"
          value={filters.department}
          onChange={handleChange}
        >
          <option value="">
            All Departments
          </option>

          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">
            Finance
          </option>
          <option value="Sales">
            Sales
          </option>
          <option value="Marketing">
            Marketing
          </option>
        </select>

        <div className="filter-buttons">

          <button
            className="apply-btn"
            onClick={handleApply}
          >
            Apply
          </button>

          <button
            className="reset-btn"
            onClick={handleReset}
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  );
}

export default FilterPopup;