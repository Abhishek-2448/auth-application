import { Navigate } from "react-router-dom";
import { isTokenValid } from "../utils/tokenUtils";

function GuestRoute({ children }) {
  const token = sessionStorage.getItem("token");

  if (isTokenValid(token)) {
    return <Navigate to="/" replace />;
  }

  if (token) {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
  }

  return children;
}

export default GuestRoute;
