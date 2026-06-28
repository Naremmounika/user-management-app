import "./index.css";

function UserTable({
  users,
  handleSort,
  sortField,
  sortOrder,
  onEdit,
  onDelete,
}) {
  const getArrow = (field) => {
    if (sortField !== field) return "";

    return sortOrder === "asc" ? " ▲" : " ▼";
  };

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>

            <th onClick={() => handleSort("firstName")}>
              First Name
              {getArrow("firstName")}
            </th>

            <th onClick={() => handleSort("lastName")}>
              Last Name
              {getArrow("lastName")}
            </th>

            <th onClick={() => handleSort("email")}>
              Email
              {getArrow("email")}
            </th>

            <th onClick={() => handleSort("department")}>
              Department
              {getArrow("department")}
            </th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.email}</td>
                <td>{user.department}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => onEdit(user)}
                    >
                    Edit
                    </button>

                    <button
                    className="delete-btn"
                    onClick={() => onDelete(user)}
                    >
                    Delete
                    </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                className="no-users"
              >
                No Users Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;