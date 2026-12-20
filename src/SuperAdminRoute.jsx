import { Navigate } from "react-router-dom";

function SuperAdminRoute({ children }) {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user || user.role !== "superadmin") {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default SuperAdminRoute;