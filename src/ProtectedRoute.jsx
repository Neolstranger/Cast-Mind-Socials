
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const allowedRoles = ["seller", "admin", "superadmin"];

    if (!user || !allowedRoles.includes(user.role)) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;
