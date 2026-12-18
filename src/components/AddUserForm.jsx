import { useState } from "react";

export default function AddUserForm({ onAddUser }) {
  // Local state for each form field
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("User");

  const handleSubmit = (e) => {
    // Prevent the browser from doing a full-page reload on form submit
    e.preventDefault();

    if (!name.trim() || !email.trim()) return;

    // Pass the new user object up to the parent component
    onAddUser({
      id: Date.now(), // Temporary ID until we connect a database
      name,
      email,
      role,
    });

    // Reset form fields after submission
    setName("");
    setEmail("");
    setRole("User");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>Add New User</h3>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="User">User</option>
        <option value="Admin">Admin</option>
      </select>

      <button type="submit">Create User</button>
    </form>
  );
}
