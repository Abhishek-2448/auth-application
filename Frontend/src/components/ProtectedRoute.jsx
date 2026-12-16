import { Navigate } from "react-router-dom";
import { isTokenValid } from "../utils/tokenUtils";

function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem("token");

  if (!isTokenValid(token)) {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
