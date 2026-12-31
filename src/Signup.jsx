
import "./Signup.css";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const submittingRef = useRef(false);
    const navigate = useNavigate();


    async function handleSignup(e) {
        e.preventDefault();

        if (submittingRef.current) return;

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        if (password.length < 8) {
            toast.error("Password must be at least 8 characters");
            return;
        }

        submittingRef.current = true;
        setIsLoading(true);

        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/users/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: name.trim(),
                        email: email.trim().toLowerCase(),
                        password
                    })
                }
            );

            const data = await response.json();

            if (response.status === 429) {
                toast.error(
                    data.message ||
                    "Too many registration attempts. Please try again later."
                );
                return;
            }

            if (!response.ok) {
                toast.error(data.message || "Registration failed");
                return;
            }

            toast.success(
                data.message || "Account created successfully! Check your email for verification."
            );

            navigate("/login");

        } catch (error) {
            console.error("SIGNUP ERROR:", error);
            toast.error(error.message || "Something went wrong");

        } finally {
            submittingRef.current = false;
            setIsLoading(false);
        }
    }

    return (
        <div className="signup-page">
            <div className="signup-container">
                <h1>Create an account</h1>
                <p>Join Castmind Socials today.</p>

                <form onSubmit={handleSignup}>
                    <input
                        type="text"
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        disabled={isLoading}
                    />

                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isLoading}
                    />

                    <div className="password-field">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                        />

                        <button
                            type="button"
                            className="show-password"
                            onClick={() => setShowPassword(!showPassword)}
                            disabled={isLoading}
                        >
                            {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </button>
                    </div>

                    <div className="password-field">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            disabled={isLoading}
                        />

                        <button
                            type="button"
                            className="show-password"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            disabled={isLoading}
                        >
                            {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </button>
                    </div>

                    <button type="submit" disabled={isLoading}>
                        {isLoading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <p>
                    Already have an account?{" "}
                    <span onClick={() => !isLoading && navigate("/login")}>
                        Login
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Signup;
