import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  let user = null;

  try {
    user = JSON.parse(sessionStorage.getItem("user"));
  } catch (error) {
    user = null;
  }

  function handleLogout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <div className="home-container">
      <nav className="home-navbar">
        <h2>Auth System</h2>
        <button onClick={handleLogout}>Logout</button>
      </nav>

      <main className="home-content">
        <div className="welcome-card">
          <h1>Welcome, {user?.name || "User"}!</h1>

          <p>
            You have successfully logged in.
            Your account is authenticated.
          </p>

          {user && (
            <div className="user-details">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Role:</strong> {user.role}</p>
            </div>
          )}

          <span className="status-badge">
            Authenticated
          </span>
        </div>
      </main>
    </div>
  );
}
