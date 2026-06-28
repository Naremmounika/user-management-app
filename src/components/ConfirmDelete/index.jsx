import "./index.css";

function ConfirmDelete({
  isOpen,
  user,
  onCancel,
  onConfirm,
}) {
  if (!isOpen) return null;

  return (
    <div className="delete-overlay">
      <div className="delete-modal">

        <h2>Delete User</h2>

        <p>
          Are you sure you want to delete{" "}
          <strong>
            {user?.firstName} {user?.lastName}
          </strong>
          ?
        </p>

        <div className="delete-buttons">

          <button
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="delete-btn"
            onClick={onConfirm}
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

export default ConfirmDelete;