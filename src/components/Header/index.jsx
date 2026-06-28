import "./index.css";

function Header({
  onAddUser,
  onOpenFilter,
}) {
  return (
    <header className="header">

      <h1>User Management Dashboard</h1>

      <div className="header-buttons">

        <button
          className="filter-btn"
          onClick={onOpenFilter}
        >
          Filter
        </button>

        <button
          className="add-btn"
          onClick={onAddUser}
        >
          + Add User
        </button>

      </div>

    </header>
  );
}

export default Header;