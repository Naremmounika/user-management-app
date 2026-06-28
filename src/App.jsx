import { useEffect, useMemo, useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import UserTable from "./components/UserTable";
import UserForm from "./components/UserForm";
import Pagination from "./components/Pagination";
import FilterPopup from "./components/FilterPopup";
import ConfirmDelete from "./components/ConfirmDelete";

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./api/userService";

import "./styles/global.css";

function App() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(true);

  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] =
  useState(false);

  const [selectedUser, setSelectedUser] =
   useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [isFilterOpen, setIsFilterOpen] =
  useState(false);

  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    department: "",
  });
  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getUsers();

      const departments = [
        "IT",
        "HR",
        "Finance",
        "Sales",
        "Marketing",
      ];

      const mappedUsers = response.data.map((user, index) => {
        const names = user.name.split(" ");

        return {
          id: user.id,
          firstName: names[0] || "",
          lastName: names.slice(1).join(" "),
          email: user.email,
          department: departments[index % departments.length],
        };
      });

      setUsers(mappedUsers);
    } catch (err) {
      setError("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder((prev) =>
        prev === "asc" ? "desc" : "asc"
      );
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const filteredUsers = useMemo(() => {
  return users.filter((user) => {

    const search = searchTerm.toLowerCase();

    const searchMatch =
      user.firstName.toLowerCase().includes(search) ||
      user.lastName.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search);

    const firstNameMatch =
      filters.firstName === "" ||
      user.firstName
        .toLowerCase()
        .includes(filters.firstName.toLowerCase());

    const lastNameMatch =
      filters.lastName === "" ||
      user.lastName
        .toLowerCase()
        .includes(filters.lastName.toLowerCase());

    const departmentMatch =
      filters.department === "" ||
      user.department === filters.department;

    return (
      searchMatch &&
      firstNameMatch &&
      lastNameMatch &&
      departmentMatch
    );
  });
}, [users, searchTerm, filters]);

  const sortedUsers = useMemo(() => {
    if (!sortField) return filteredUsers;

    return [...filteredUsers].sort((a, b) => {
      const valueA = a[sortField]
        .toString()
        .toLowerCase();

      const valueB = b[sortField]
        .toString()
        .toLowerCase();

      return sortOrder === "asc"
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    });
  }, [filteredUsers, sortField, sortOrder]);

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;

    return sortedUsers.slice(
      startIndex,
      startIndex + pageSize
    );
  }, [sortedUsers, currentPage, pageSize]);

  const totalPages = Math.max(
    1,
    Math.ceil(sortedUsers.length / pageSize)
  );

  const handleAddUser = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  
  const handleSaveUser = async (userData) => {
  try {
    setError("");

    if (editingUser) {
      await updateUser(editingUser.id, userData);
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingUser.id
            ? { ...editingUser, ...userData }
            : user
        )
      );
      toast.success("User updated successfully!");
    } else {
      const response = await createUser(userData);
      const newUser = {
        ...userData,
        id: response.data.id || users.length + 1,
      };
      setUsers((prev) => [...prev,newUser]);
      toast.success("User added successfully!");
    }

    setCurrentPage(1);
    setEditingUser(null);
    return true;   // ✅ return success so UserForm knows it worked
  } catch (err) {
    setError("Unable to save user.");
    return false;  // return failure
  }
};
const confirmDelete = async () => {

  try{

    setError("");

    await deleteUser(selectedUser.id);

    setUsers((prev)=>
      prev.filter(
        user=>user.id!==selectedUser.id
      )
    );

    setCurrentPage(1);

    setIsDeleteOpen(false);

    setSelectedUser(null);

  }
  catch(err){

    setError("Unable to delete user.");

  }

};

  const handleDeleteUser = (user) => {
  setSelectedUser(user);
  setIsDeleteOpen(true);
};
    return (
    <div className="container">

      <Header
        onAddUser={handleAddUser}
        onOpenFilter={() =>
          setIsFilterOpen(true)
        }
      />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {error && (
        <div
          style={{
            background: "#ffebee",
            color: "#c62828",
            padding: "10px",
            borderRadius: "5px",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          {error}
        </div>
      )}

      {loading ? (
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >
          Loading Users...
        </div>
      ) : (
        <>
          <UserTable
            users={paginatedUsers}
            handleSort={handleSort}
            sortField={sortField}
            sortOrder={sortOrder}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
          />

          {sortedUsers.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              setCurrentPage={setCurrentPage}
              pageSize={pageSize}
              setPageSize={setPageSize}
            />
          )}

          {sortedUsers.length === 0 && (
            <div
              style={{
                textAlign: "center",
                marginTop: "40px",
                fontSize: "20px",
                color: "#777",
              }}
            >
              No users found.
            </div>
          )}
        </>
      )}

      <UserForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingUser(null);
        }}
        onSave={handleSaveUser}
        editingUser={editingUser}
      />
      <ConfirmDelete
        isOpen={isDeleteOpen}
        user={selectedUser}
        onCancel={()=>{
          setIsDeleteOpen(false);
          setSelectedUser(null);
        }}
        onConfirm={confirmDelete}
      />
      <FilterPopup
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={setFilters}
      />

    </div>
  );
}

export default App;