
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import "./SellerEarnings.css";

const API_URL = "https://cast-mind-socials-backend-1.onrender.com";

function SellerEarnings() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchEarnings = async () => {
            try {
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
                    throw new Error(
                        data.message || "Unable to retrieve earnings"
                    );
                }

                setOrders(data.orders || []);

            } catch (error) {
                toast.error(error.message);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchEarnings();
        } else {
            setLoading(false);
            toast.error("Please log in first");
        }
    }, [token]);

    // Paystack amounts are stored in kobo.
    const formatMoney = (amount) => {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 2,
        }).format((amount || 0) / 100);
    };

    const totalEarnings = orders.reduce(
        (total, order) => total + (order.sellerEarnings || 0),
        0
    );

    const paidOut = orders
        .filter((order) => order.payoutStatus === "paid")
        .reduce(
            (total, order) => total + (order.sellerEarnings || 0),
            0
        );

    const awaitingPayout = orders
        .filter((order) =>
            ["pending", "processing"].includes(order.payoutStatus)
        )
        .reduce(
            (total, order) => total + (order.sellerEarnings || 0),
            0
        );

    const getPayoutLabel = (status) => {
        switch (status) {
            case "paid":
                return "Paid";
            case "processing":
                return "Processing";
            case "pending":
                return "Pending";
            case "failed":
                return "Failed";
            case "reversed":
                return "Reversed";
            default:
                return status || "Not available";
        }
    };

    if (loading) {
        return (
            <section className="seller-earnings">
                <p>Loading earnings...</p>
            </section>
        );
    }

    return (
        <section className="seller-earnings">

            <div className="earnings-heading">
                <h2>Earnings & Payouts</h2>
                <p>Track your sales earnings and payment history.</p>
            </div>

            <div className="earnings-cards">

                <div className="earning-card">
                    <span>Total Sales Earnings</span>
                    <h3>{formatMoney(totalEarnings)}</h3>
                </div>

                <div className="earning-card">
                    <span>Successfully Paid Out</span>
                    <h3>{formatMoney(paidOut)}</h3>
                </div>

                <div className="earning-card">
                    <span>Awaiting Payout</span>
                    <h3>{formatMoney(awaitingPayout)}</h3>
                </div>

            </div>

            <div className="payout-history">

                <h3>Payout History</h3>

                {orders.length === 0 ? (
                    <p className="empty-earnings">
                        You don't have any paid orders yet.
                    </p>
                ) : (
                    <div className="earnings-table-wrapper">
                        <table className="earnings-table">

                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Buyer</th>
                                    <th>Your Earnings</th>
                                    <th>Date</th>
                                    <th>Payout Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order._id}>
                                        <td>
                                            {order.listing?.title || "Listing"}
                                        </td>

                                        <td>
                                            {order.buyer?.name || "Buyer"}
                                        </td>

                                        <td>
                                            {formatMoney(order.sellerEarnings)}
                                        </td>

                                        <td>
                                            {order.createdAt
                                                ? new Date(
                                                    order.createdAt
                                                ).toLocaleDateString()
                                                : "—"}
                                        </td>

                                        <td>
                                            <span
                                                className={`payout-status ${order.payoutStatus || "unknown"}`}
                                            >
                                                {getPayoutLabel(
                                                    order.payoutStatus
                                                )}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                )}

            </div>

        </section>
    );
}

export default SellerEarnings;