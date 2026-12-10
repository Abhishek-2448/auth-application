
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
    const navigate = useNavigate();

    function handleLogout() {
        sessionStorage.removeItem("token");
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
                    <h1>Welcome to Home Page!</h1>
                    <p>
                        You have successfully logged in.
                        Your account is authenticated.
                    </p>
                    <span className="status-badge">
                        Authenticated
                    </span>
                </div>
            </main>
        </div>
    );
}
