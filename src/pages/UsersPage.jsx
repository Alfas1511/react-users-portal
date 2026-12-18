import { useState } from "react";
import AddUserForm from "../components/AddUserForm";
import UserCard from "../components/UserCard";

export default function UsersPage() {
  // State holds our list of users (simulating an API response)
  const [users, setUsers] = useState([
    { id: 1, name: "Aarav Menon", email: "aarav@example.com", role: "Admin" },
    { id: 2, name: "Diya Nair", email: "diya@example.com", role: "User" },
  ]);

  // CREATE: Never use users.push()! Create a brand-new array using the spread operator (...)
  const handleAddUser = (newUser) => {
    setUsers((prevUsers) => [...prevUsers, newUser]);
  };

  // DELETE: filter() returns a brand-new array excluding the deleted ID
  const handleDeleteUser = (id) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  };

  return (
    <div style={{ margin: "0 auto" }}>
      <h2>User Management</h2>

      <AddUserForm onAddUser={handleAddUser} />

      <hr style={{ margin: "20px 0" }} />

      {/* Conditional Rendering */}
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <div
          style={{
            display: "flex",
            gap: "8px",
            margin: "auto 0",
            flexWrap: "wrap",
          }}
        >
          {/* Rendering Lists: Always provide a unique, stable 'key' prop */}
          {users.map((user) => (
            <UserCard key={user.id} user={user} onDelete={handleDeleteUser} />
          ))}
        </div>
      )}
    </div>
  );
}
