import { Navigate } from "react-router-dom";

function GuestRoute({ children }) {
    const token = sessionStorage.getItem("token");
    if(token){
        return <Navigate to="/"/>; 
    }
    return children;
}

export default GuestRoute;