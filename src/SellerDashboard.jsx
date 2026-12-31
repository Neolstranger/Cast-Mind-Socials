import "./SellerDashboard.css"
import { useState, useEffect } from "react";
import { useTheme } from "./ThemeContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import toast from "react-hot-toast";
import SellerListings from "./SellerListings";
import SellerPayoutAccount from "./SellerPayoutAccount";
import SellerEarnings from "./SellerEarnings";

const API_URL = "https://cast-mind-socials-backend-1.onrender.com";

function SellerDashboard() {
    const { darkMode } = useTheme();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedOrder, setSelectedOrder] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const [delivery, setDelivery] = useState({
        username: "",
        password: "",
        recoveryContact: "",
        instructions: ""
    });

    async function fetchOrders() {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/api/payments/seller-orders`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to load orders");
            }

            setOrders(data.orders || []);
            setError("");

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchOrders();
    }, []);

    function openDeliveryForm(order) {
        setSelectedOrder(order._id);

        setDelivery({
            username: "",
            password: "",
            recoveryContact: "",
            instructions: ""
        });
    }

    function closeDeliveryForm() {
        setSelectedOrder(null);
    }

    function handleDeliveryChange(e) {
        const { name, value } = e.target;

        setDelivery(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function submitDelivery(e) {
        e.preventDefault();

        if (!delivery.username.trim() || !delivery.password.trim()) {
            toast.error("Username and password are required");
            return;
        }

        try {
            setSubmitting(true);

            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/api/payments/${selectedOrder}/manual-delivery`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(delivery)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to submit delivery"
                );
            }

            toast.success(data.message || "Delivery submitted successfully");

            setSelectedOrder(null);

            setDelivery({
                username: "",
                password: "",
                recoveryContact: "",
                instructions: ""
            });

            await fetchOrders();

        } catch (err) {
            toast.error(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <Navbar />

            <main className="seller-dashboard">
                
                <h1>Seller Dashboard</h1>
                <p>Manage your sales and customer orders.</p>
                <SellerListings />
                {loading && <p>Loading orders...</p>}

                {error && <p className="error-message">{error}</p>}

                {!loading && !error && orders.length === 0 && (
                    <p>You don't have any orders yet.</p>
                )}
                <SellerPayoutAccount />
                 <SellerEarnings />
                <div className="seller-orders">
                    {orders.map((order) => (
                        <div className="seller-order-card" key={order._id}>
                            <h3>{order.listing?.title || "Listing"}</h3>

                            <p>Category: {order.listing?.category}</p>

                            <p>
                                Amount: ₦
                                {Number(order.amount / 100).toLocaleString("en-NG")}
                            </p>

                            <h4>Customer Information</h4>
                            <p>Name: {order.buyer?.name || "Unavailable"}</p>
                            <p>Email: {order.buyer?.email || "Unavailable"}</p>

                            <p>Status: {order.status}</p>
                            <p>Payment: {order.paymentStatus}</p>

                            <p>
                                Date: {new Date(order.createdAt).toLocaleDateString("en-NG")}
                            </p>

                            {order.status === "awaiting_delivery" &&
                                order.paymentStatus === "success" && (
                                    <button
                                        type="button"
                                        className="submit-delivery-btn"
                                        onClick={() => openDeliveryForm(order)}
                                    >
                                        Submit Delivery Details
                                    </button>
                                )}

                            {order.status === "delivered" && (
                                <p className="delivery-submitted">
                                    Delivery submitted successfully.
                                </p>
                            )}

                            {selectedOrder === order._id && (
                                <form
                                    className="seller-delivery-form"
                                    onSubmit={submitDelivery}
                                >
                                    <h3>Submit Delivery Details</h3>

                                    <label>Username or Email *</label>
                                    <input
                                        type="text"
                                        name="username"
                                        value={delivery.username}
                                        onChange={handleDeliveryChange}
                                        placeholder="Enter account username or email"
                                        required
                                    />

                                    <label>Password *</label>
                                    <input
                                        type="text"
                                        name="password"
                                        value={delivery.password}
                                        onChange={handleDeliveryChange}
                                        placeholder="Enter account password"
                                        required
                                    />

                                    <label>Recovery Contact (Optional)</label>
                                    <input
                                        type="text"
                                        name="recoveryContact"
                                        value={delivery.recoveryContact}
                                        onChange={handleDeliveryChange}
                                        placeholder="Recovery email or phone number"
                                    />

                                    <label>Instructions (Optional)</label>
                                    <textarea
                                        name="instructions"
                                        value={delivery.instructions}
                                        onChange={handleDeliveryChange}
                                        placeholder="Add instructions for the buyer"
                                        rows="4"
                                    />

                                    <div className="delivery-form-actions">
                                        <button
                                            type="submit"
                                            disabled={submitting}
                                        >
                                            {submitting
                                                ? "Submitting..."
                                                : "Submit Delivery"}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={closeDeliveryForm}
                                            disabled={submitting}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default SellerDashboard;
