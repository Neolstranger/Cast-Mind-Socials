
import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user || !["admin", "superadmin"].includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default AdminRoute;
