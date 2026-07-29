import { Link } from "react-router-dom";

export default function Vault() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Vault Dashboard</h1>
        <p>Welcome back{user?.name ? `, ${user.name}` : ""}.</p>
        <p>Your password vault is ready.</p>
        <button onClick={() => localStorage.clear()}>Clear session</button>
        <p className="switch-page">
          <Link to="/login">Back to login</Link>
        </p>
      </div>
    </div>
  );
}
