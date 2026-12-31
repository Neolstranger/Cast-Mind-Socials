import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function ResendVerification() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const submittingRef = useRef(false);

    const handleResend = async (e) => {
        e.preventDefault();

        if (submittingRef.current) return;

        if (!email.trim()) {
            toast.error("Please enter your email address.");
            return;
        }

        submittingRef.current = true;
        setIsLoading(true);

        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/users/resend-verification",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: email.trim().toLowerCase(),
                    }),
                }
            );

            const data = await response.json();

            if (response.status === 429) {
                toast.error(
                    data.message || "Too many requests. Please try again after 15 minutes."
                );
                return;
            }

            if (!response.ok) {
                throw new Error(data.message || "Unable to resend verification email.");
            }

            toast.success(
                data.message || "Verification email sent. Check your inbox."
            );

        } catch (error) {
            toast.error(error.message || "Something went wrong.");
        } finally {
            submittingRef.current = false;
            setIsLoading(false);
        }
    };

    return (
        <div className="verify-email-container">
            <div className="verify-email-card">

                <h2>Resend Verification Email</h2>

                <p>Enter your email address to receive another verification link.</p>

                <form onSubmit={handleResend}>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={isLoading}>
                        {isLoading ? "Sending..." : "Resend Verification"}
                    </button>
                </form>

                <Link to="/login">Back to Login</Link>

            </div>
        </div>
    );
}

export default ResendVerification;
