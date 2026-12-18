// 'user' and 'onDelete' are destructured from the props object passed by the parent
export default function UserCard({ user, onDelete }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "12px",
        marginBottom: "8px",
        width: "300px",
      }}
    >
      {/* Curly braces {} let you embed JavaScript expressions inside JSX */}
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>
        Role: <strong>{user.role}</strong>
      </p>

      {/* Lifting State Up: Clicking this calls the parent's delete function with this user's ID */}
      <button onClick={() => onDelete(user.id)}>Delete User</button>
    </div>
  );
}
