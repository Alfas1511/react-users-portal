import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import AddUserForm from "../components/AddUserForm";
import UserCard from "../components/UserCard";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // READ (GET): Runs once when the component mounts
  useEffect(() => {
    // AbortController cancels the HTTP request if the user leaves the page mid-fetch
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axiosClient.get("/users", {
          signal: controller.signal,
        });

        // Map API response to ensure every user has a 'role' field
        const formattedUsers = response.data.slice(0, 5).map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          role: u.id === 1 ? "Admin" : "User",
        }));

        setUsers(formattedUsers);
      } catch (err) {
        // Ignore errors caused intentionally by AbortController cleanup
        if (err.name !== "CanceledError") {
          setError("Failed to load users. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();

    // CLEANUP FUNCTION: Runs when component unmounts
    return () => controller.abort();
  }, []); // Empty dependency array [] = run once on initial mount

  // CREATE (POST)
  const handleAddUser = async (newUserPayload) => {
    try {
      setIsSubmitting(true);
      setError(null);
      const response = await axiosClient.post("/users", newUserPayload);

      // JSONPlaceholder always returns id: 11 for new posts, so we ensure a unique UI key
      const createdUser = {
        ...response.data,
        id: Date.now(),
      };

      setUsers((prev) => [createdUser, ...prev]);
      return true;
    } catch (err) {
      setError("Could not create user.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  // DELETE (DELETE)
  const handleDeleteUser = async (id) => {
    // Save snapshot in case we need to roll back on API failure
    const previousUsers = [...users];

    // Optimistic UI update: remove immediately from screen
    setUsers((prev) => prev.filter((user) => user.id !== id));

    try {
      await axiosClient.delete(`/users/${id}`);
    } catch (err) {
      // Rollback state if the server delete fails
      setUsers(previousUsers);
      setError("Failed to delete user. Restoring list.");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h2>User Management (Live API)</h2>

      {error && (
        <div
          style={{
            background: "#fee2e2",
            color: "#b91c1c",
            padding: "10px",
            marginBottom: "12px",
          }}
        >
          {error}
        </div>
      )}

      <AddUserForm onAddUser={handleAddUser} isSubmitting={isSubmitting} />

      {loading ? (
        <p>Loading users from API...</p>
      ) : users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user) => (
          <UserCard key={user.id} user={user} onDelete={handleDeleteUser} />
        ))
      )}
    </div>
  );
}
