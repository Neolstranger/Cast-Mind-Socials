
import { useState, useRef } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import "./ResetPassword.css";

function ResetPassword() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [searchParams] = useSearchParams();
    const submittingRef = useRef(false);
    const navigate = useNavigate();

    const token = searchParams.get("token");

    async function handleResetPassword(e) {
        e.preventDefault();

        if (submittingRef.current) return;

        if (!token) {
            toast.error("Invalid or missing reset link.");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match.");
            return;
        }

        if (password.length < 8) {
            toast.error("Password must be at least 8 characters.");
            return;
        }

        submittingRef.current = true;
        setIsLoading(true);

        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/users/reset-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        token,
                        password
                    })
                }
            );

            const data = await response.json();

            if (response.status === 429) {
                toast.error(
                    data.message ||
                    "Too many password reset attempts. Try again later."
                );
                return;
            }

            if (!response.ok) {
                toast.error(data.message || "Password reset failed.");
                return;
            }

            toast.success(
                data.message || "Password reset successful. Please log in."
            );

            navigate("/login");

        } catch (error) {
            console.error("RESET PASSWORD ERROR:", error);
            toast.error(error.message || "Something went wrong.");

        } finally {
            submittingRef.current = false;
            setIsLoading(false);
        }
    }

    return (
        <div className="reset-page">
            <div className="reset-container">
                <h1>Reset Password</h1>

                <p>Enter your new password below.</p>

                {!token ? (
                    <div>
                        <p className="reset-error">
                            Your reset link is invalid or missing.
                        </p>

                        <Link to="/forgot-password">
                            Request a new reset link
                        </Link>
                    </div>
                ) : (
                    <form onSubmit={handleResetPassword}>
                        <div className="password-field">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="New password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                disabled={isLoading}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                disabled={isLoading}
                            >
                                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                            </button>
                        </div>

                        <div className="password-field">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Confirm new password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                disabled={isLoading}
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                disabled={isLoading}
                            >
                                {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                            </button>
                        </div>

                        <button type="submit" disabled={isLoading}>
                            {isLoading ? "Resetting..." : "Reset Password"}
                        </button>
                    </form>
                )}

                <p className="back-login">
                    Remember your password?{" "}
                    <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default ResetPassword;
