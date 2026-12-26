
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import toast from "react-hot-toast";
import "./AdminDashboard.css";

const API_URL = "https://cast-mind-socials-backend-1.onrender.com/api";

function AdminDashboard() {
    const { darkMode, setDarkMode } = useTheme();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refundRequests, setRefundRequests] = useState([]);
const [refundLoading, setRefundLoading] = useState(true);

    const token = localStorage.getItem("token");
    const currentUser = JSON.parse(localStorage.getItem("user") || "null");

    async function fetchUsers() {
        try {
            const response = await fetch(`${API_URL}/admin/users`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to load users");
            }

            setUsers(data.users || []);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function fetchRefundRequests() {
    try {
        const response = await fetch(
            `${API_URL}/payments/refund-requests`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Unable to load refund requests"
            );
        }

        setRefundRequests(data.orders || []);

    } catch (error) {
        toast.error(error.message);
    } finally {
        setRefundLoading(false);
    }
}
async function approveRefund(orderId) {
    const confirmed = window.confirm(
        "Are you sure you want to approve this refund? This will submit a refund request to Paystack."
    );

    if (!confirmed) return;

    try {
        const response = await fetch(
            `${API_URL}/payments/${orderId}/approve-refund`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to approve refund");
        }

        toast.success(data.message || "Refund submitted successfully");

        fetchRefundRequests();

    } catch (error) {
        toast.error(error.message);
    }
}
useEffect(() => {
    fetchUsers();
    fetchRefundRequests();
}, []);

    async function updateStatus(userId, isBlocked) {
        try {
            const response = await fetch(
                `${API_URL}/admin/users/${userId}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ isBlocked }),
                }
            );
            async function updateRole(userId, role) {
                try {
                    const response = await fetch(
                        `${API_URL}/admin/users/${userId}/role`,
                        {
                            method: "PATCH",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify({ role }),
                        }
                    );

                    const data = await response.json();

                    if (!response.ok) {
                        throw new Error(data.message || "Unable to change role");
                    }

                    toast.success(data.message);
                    fetchUsers();
                } catch (error) {
                    toast.error(error.message);
                }
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            toast.success(data.message);
            fetchUsers();
        } catch (error) {
            toast.error(error.message);
        }
    }
    async function updateRole(userId, role) {
        try {
            const response = await fetch(
                `${API_URL}/admin/users/${userId}/role`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ role }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to change role");
            }

            toast.success(data.message);
            fetchUsers();
        } catch (error) {
            toast.error(error.message);
        }
    }

    async function deleteUser(userId) {
        const confirmed = window.confirm(
            "Are you sure? This will permanently delete this user and all their listings."
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `${API_URL}/admin/users/${userId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            toast.success(data.message);
            fetchUsers();
        } catch (error) {
            toast.error(error.message);
        }
    }

    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

            <main className="admin-dashboard">
                <div className="admin-heading">
                    <span>CASTMIND SOCIALS</span>
                    <h1>Admin Dashboard</h1>
                    <p>Manage your users and marketplace accounts.</p>
                </div>

                <div className="admin-stats">
                    <div className="admin-stat-card">
                        <h3>Total Users</h3>
                        <p>{users.length}</p>
                    </div>

                    <div className="admin-stat-card">
                        <h3>Active Users</h3>
                        <p>{users.filter(user => !user.isBlocked).length}</p>
                    </div>

                    <div className="admin-stat-card">
                        <h3>Blocked Users</h3>
                        <p>{users.filter(user => user.isBlocked).length}</p>
                    </div>
                </div>

                <div className="admin-users">
                    <h2>Manage Users</h2>

                    {loading ? (
                        <p>Loading users...</p>
                    ) : users.length === 0 ? (
                        <p>No users found.</p>
                    ) : (
                        <div className="admin-table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.map(user => (
                                        <tr key={user._id}>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                            <td>
                                                {user.role === "superadmin" ? (
                                                    <strong>Super Admin</strong>
                                                ) : (
                                                    <select
                                                        value={user.role}
                                                        onChange={(e) => updateRole(user._id, e.target.value)}
                                                        disabled={user._id === currentUser?.id}
                                                    >
                                                        <option value="buyer">Buyer</option>
                                                        <option value="seller">Seller</option>
                                                        <option value="admin">Admin</option>
                                                    </select>
                                                )}
                                            </td>
                                            <td>
                                                {user.isBlocked ? "Blocked" : "Active"}
                                            </td>
                                            <td className="admin-actions">
                                                {user._id !== currentUser?.id && user.role !== "superadmin" && (
                                                    <>
                                                        <button
                                                            className="block-btn"
                                                            onClick={() =>
                                                                updateStatus(
                                                                    user._id,
                                                                    !user.isBlocked
                                                                )
                                                            }
                                                        >
                                                            {user.isBlocked ? "Unblock" : "Block"}
                                                        </button>

                                                        <button
                                                            className="delete-btn"
                                                            onClick={() => deleteUser(user._id)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
                <div className="admin-users">
    <h2>Refund Requests</h2>

    {refundLoading ? (
        <p>Loading refund requests...</p>
    ) : refundRequests.length === 0 ? (
        <p>No refund requests found.</p>
    ) : (
        <div className="admin-table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>Buyer</th>
                        <th>Seller</th>
                        <th>Listing</th>
                        <th>Amount</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {refundRequests.map(order => (
                        <tr key={order._id}>
                            <td>
                                {order.buyer?.name || "Unknown"}
                            </td>

                            <td>
                                {order.seller?.name || "Unknown"}
                            </td>

                            <td>
                                {order.listing?.title || "Deleted listing"}
                            </td>

                            <td>
                                ₦{Number(order.amount || 0).toLocaleString()}
                            </td>

                            <td>
                                {order.refundReason || "Not provided"}
                            </td>

                            <td>
                                {order.refundStatus}
                            </td>

                            <td>
                                {order.refundStatus === "requested" && (
                                    <button
                                        className="block-btn"
                                        onClick={() => approveRefund(order._id)}
                                    >
                                        Approve Refund
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )}
</div>
            </main>

            <Footer />
        </div>
    );
}

export default AdminDashboard;
