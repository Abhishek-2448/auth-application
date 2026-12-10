
import { useNavigate } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="not-found-container">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>
                Sorry, the page you're looking for doesn't exist
                or may have been moved.
            </p>

            <button onClick={() => navigate("/")}>
                Back to Home
            </button>
        </div>
    );
}
