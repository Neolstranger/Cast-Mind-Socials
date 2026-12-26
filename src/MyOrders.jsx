
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import toast from "react-hot-toast";
import "./MyOrders.css";

const API_URL =
    "https://cast-mind-socials-backend-1.onrender.com/api";

function MyOrders() {
    const { darkMode, setDarkMode } = useTheme();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Delivery credentials states
    const [deliveryDetails, setDeliveryDetails] = useState(null);
    const [deliveryLoading, setDeliveryLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const token = localStorage.getItem("token");

    async function fetchOrders() {
        try {
            const response = await fetch(
                `${API_URL}/payments/buyer-orders`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to load your orders"
                );
            }

            setOrders(data.orders || []);

        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function requestRefund(orderId) {
        const confirmed = window.confirm(
            "The seller has missed the delivery deadline. Do you want to request a refund?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `${API_URL}/payments/${orderId}/request-refund`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to request refund"
                );
            }

            toast.success(data.message);
            await fetchOrders();

        } catch (error) {
            toast.error(error.message);
        }
    }

    // GET BUYER DELIVERY CREDENTIALS
    async function fetchDelivery(orderId) {
        // Close the panel if the same order is clicked again
        if (deliveryDetails?.orderId === orderId) {
            setDeliveryDetails(null);
            setShowPassword(false);
            return;
        }

        try {
            setDeliveryLoading(true);
            setDeliveryDetails(null);
            setShowPassword(false);

            const response = await fetch(
                `${API_URL}/payments/${orderId}/delivery`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to retrieve delivery details"
                );
            }

            setDeliveryDetails({
                orderId,
                ...data.delivery,
            });

            toast.success("Delivery details retrieved successfully");

        } catch (error) {
            toast.error(error.message);
        } finally {
            setDeliveryLoading(false);
        }
    }

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

            <main className="my-orders-page">
                <div className="my-orders-heading">
                    <span>CASTMIND SOCIALS</span>
                    <h1>My Orders</h1>
                    <p>View and manage your purchases.</p>
                </div>

                {loading ? (
                    <p>Loading your orders...</p>
                ) : orders.length === 0 ? (
                    <div className="empty-orders">
                        <h2>No orders yet</h2>
                        <p>Your purchases will appear here.</p>
                    </div>
                ) : (
                    <div className="orders-list">
                        {orders.map(order => (
                            <div className="order-card" key={order._id}>
                                <div className="order-card-image">
                                    <img
                                        src={order.listing?.image}
                                        alt={order.listing?.title || "Listing"}
                                    />
                                </div>

                                <div className="order-card-info">
                                    <h2>
                                        {order.listing?.title || "Listing unavailable"}
                                    </h2>

                                    <p>
                                        Seller: {order.seller?.name || "Unknown"}
                                    </p>

                                    <p>
                                        Amount paid: ₦
                                        {(order.amount / 100).toLocaleString("en-NG")}
                                    </p>

                                    <p>
                                        Order status: {order.status}
                                    </p>

                                    <p>
                                        Payment: {order.paymentStatus}
                                    </p>

                                    {order.refundStatus === "requested" ? (
                                        <p>Refund: Awaiting admin review</p>
                                    ) : order.refundStatus === "processing" ? (
                                        <p>Refund: Processing</p>
                                    ) : order.refundStatus === "refunded" ? (
                                        <p>Refund: Completed</p>
                                    ) : order.refundStatus === "failed" ? (
                                        <p>Refund: Failed</p>
                                    ) : order.refundStatus === "needs_attention" ? (
                                        <p>Refund: Requires attention</p>
                                    ) : order.deliveryDeadline &&
                                        new Date() > new Date(order.deliveryDeadline) &&
                                        order.status !== "delivered" &&
                                        order.status !== "disputed" &&
                                        order.status !== "completed" &&
                                        order.refundStatus === "none" ? (
                                        <button
                                            className="request-refund-btn"
                                            onClick={() => requestRefund(order._id)}
                                        >
                                            Request Refund
                                        </button>
                                    ) : null}

                                    {order.deliveryDeadline && (
                                        <p>
                                            Delivery deadline:{" "}
                                            {new Date(
                                                order.deliveryDeadline
                                            ).toLocaleString()}
                                        </p>
                                    )}

                                    {/* VIEW DELIVERY BUTTON */}
                                    {["delivered", "completed", "disputed"].includes(
                                        order.status
                                    ) && order.refundStatus === "none" && (
                                        <button
                                            className="view-delivery-btn"
                                            onClick={() => fetchDelivery(order._id)}
                                            disabled={
                                                deliveryLoading &&
                                                deliveryDetails?.orderId !== order._id
                                            }
                                        >
                                            {deliveryLoading &&
                                            deliveryDetails?.orderId !== order._id
                                                ? "Loading..."
                                                : deliveryDetails?.orderId === order._id
                                                ? "Hide Delivery Details"
                                                : "View Delivery Details"}
                                        </button>
                                    )}

                                    {/* DELIVERY CREDENTIALS */}
                                    {deliveryDetails?.orderId === order._id && (
                                        <div className="delivery-details">
                                            <div className="delivery-details-heading">
                                                <h3>Delivery Details</h3>

                                                <button
                                                    className="close-delivery-btn"
                                                    onClick={() => {
                                                        setDeliveryDetails(null);
                                                        setShowPassword(false);
                                                    }}
                                                >
                                                    ×
                                                </button>
                                            </div>

                                            <div className="credential-item">
                                                <span>Username</span>
                                                <p>{deliveryDetails.username}</p>
                                            </div>

                                            <div className="credential-item">
                                                <span>Password</span>

                                                <div className="password-field">
                                                    <p>
                                                        {showPassword
                                                            ? deliveryDetails.password
                                                            : "••••••••••••"}
                                                    </p>

                                                    <button
                                                        onClick={() =>
                                                            setShowPassword(!showPassword)
                                                        }
                                                    >
                                                        {showPassword ? "Hide" : "Show"}
                                                    </button>
                                                </div>
                                            </div>

                                            {deliveryDetails.recoveryContact && (
                                                <div className="credential-item">
                                                    <span>Recovery Contact</span>
                                                    <p>
                                                        {deliveryDetails.recoveryContact}
                                                    </p>
                                                </div>
                                            )}

                                            {deliveryDetails.instructions && (
                                                <div className="credential-item">
                                                    <span>Instructions</span>
                                                    <p>
                                                        {deliveryDetails.instructions}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default MyOrders;
