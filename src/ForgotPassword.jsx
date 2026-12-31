import { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import "./ForgotPassword.css";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const submittingRef = useRef(false);
    const navigate = useNavigate();

    async function handleForgotPassword(e) {
        e.preventDefault();

        if (submittingRef.current) return;

        submittingRef.current = true;
        setIsLoading(true);

        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/users/forgot-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email.trim().toLowerCase()
                    })
                }
            );

            const data = await response.json();

            if (response.status === 429) {
                toast.error(
                    data.message ||
                    "Too many password reset requests. Please try again later."
                );
                return;
            }

            if (!response.ok) {
                toast.error(data.message || "Request failed");
                return;
            }

            toast.success(
                data.message ||
                "If an account exists with this email, a reset link will be sent."
            );

            navigate("/login");

        } catch (error) {
            console.error("FORGOT PASSWORD ERROR:", error);
            toast.error(error.message || "Something went wrong");

        } finally {
            submittingRef.current = false;
            setIsLoading(false);
        }
    }

    return (
        <div className="forgot-page">
            <div className="forgot-container">
                <h1>Forgot Password?</h1>

                <p>
                    Enter your email address and we'll send you a
                    link to reset your password.
                </p>

                <form onSubmit={handleForgotPassword}>
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isLoading}
                    />

                    <button type="submit" disabled={isLoading}>
                        {isLoading ? "Sending..." : "Send Reset Link"}
                    </button>
                </form>

                <p>
                    Remember your password?{" "}
                    <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default ForgotPassword;