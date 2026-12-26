
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

const API_URL =
    "https://cast-mind-socials-backend-1.onrender.com/api";

function PaymentCallback() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const [message, setMessage] = useState(
        "Checking your payment..."
    );

    useEffect(() => {
        let cancelled = false;

        async function checkPayment() {
            const reference =
                searchParams.get("reference") ||
                searchParams.get("trxref");

            const token = localStorage.getItem("token");

            if (!reference || !token) {
                toast.error("Unable to confirm payment.");
                navigate("/my-orders", { replace: true });
                return;
            }

            setMessage("Waiting for payment confirmation...");

            // The Paystack webhook updates the order.
            // Check the buyer's successful orders for this reference.
            for (let attempt = 0; attempt < 15; attempt++) {
                if (cancelled) return;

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

                    if (response.ok) {
                        const matchingOrder = (data.orders || []).find(
                            order => order.paymentReference === reference
                        );

                        if (matchingOrder) {
                            if (!cancelled) {
                                setMessage("Payment successful! Redirecting...");
                                toast.success("Payment successful!");
                                navigate("/my-orders", { replace: true });
                            }
                            return;
                        }
                        if (response.status === 401) {
                            toast.error("Your session has expired. Please log in again.");
                            navigate("/login", { replace: true });
                            return;
                        }
                    }

                } catch (error) {
                    console.error("Payment confirmation check:", error);
                }

                await new Promise(resolve => setTimeout(resolve, 2000));
            }

            if (!cancelled) {
                setMessage(
                    "Your payment is still being confirmed. Check My Orders shortly."
                );

                toast("Payment confirmation is taking longer than expected.");

                navigate("/my-orders", { replace: true });
            }
        }

        checkPayment();

        return () => {
            cancelled = true;
        };
    }, [navigate, searchParams]);

    return (
        <div className="payment-callback">
            <h2>{message}</h2>
            <p>Please don't close this page.</p>
        </div>
    );
}

export default PaymentCallback;
