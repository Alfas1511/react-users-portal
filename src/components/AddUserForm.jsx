import { useState } from "react";

export default function AddUserForm({ onAddUser, isSubmitting }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("User");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    // Wait for the parent's API POST call to succeed before clearing the form
    const success = await onAddUser({ name, email, role });
    if (success) {
      setName("");
      setEmail("");
      setRole("User");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: "500px",
        margin: "0 auto",
        border: "1px solid #ccc",
        padding: "12px",
        marginBottom: "100px",
        display: "flex",
        flexDirection: "column",
        flexWrap: "wrap",
      }}
    >
      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={isSubmitting}
        style={{ height: "25px" }}
      />
      <br />
      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isSubmitting}
        style={{ height: "25px" }}
      />
      <br />

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        disabled={isSubmitting}
        style={{ height: "25px" }}
      >
        <option value="User">User</option>
        <option value="Admin">Admin</option>
      </select>
      <br />

      <button type="submit" disabled={isSubmitting} style={{ height: "25px" }}>
        {isSubmitting ? "Saving..." : "Create User"}
      </button>
    </form>
  );
}
