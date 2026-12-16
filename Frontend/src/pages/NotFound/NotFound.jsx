
import { useNavigate } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  return (
    <div className="not-found-container">
      <h1>404</h1>
      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you're looking for doesn't exist
        or may have been moved.
      </p>

      <button onClick={() => navigate(token ? "/" : "/login")}>
        {token ? "Back to Home" : "Go to Login"}
      </button>
    </div>
  );
}
