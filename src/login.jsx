import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

function Form() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const submittingRef = useRef(false);
    const navigate = useNavigate();

    
    
    
async function handleLogin(e) {
    e.preventDefault();

    if (submittingRef.current) return;

    submittingRef.current = true;
    setIsLoading(true);

    try {
        const response = await fetch(
            "https://cast-mind-socials-backend-1.onrender.com/api/users/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email.trim().toLowerCase(),
                    password
                })
            }
        );

        const data = await response.json();

        if (response.status === 429) {
            toast.error(
                data.message || "Too many login attempts. Please try again later."
            );
            return;
        }

        if (!response.ok) {
            toast.error(data.message || "Login failed");
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        window.dispatchEvent(new Event("authChanged"));

        toast.success("Login successful!");

        navigate("/");

    } catch (error) {
        console.error("LOGIN ERROR:", error);
        toast.error(error.message || "Something went wrong");

    } finally {
        submittingRef.current = false;
        setIsLoading(false);
    }
}

    return (
        <div className="form">
            <div className="login-page">
                <form className="login" onSubmit={handleLogin}>
                    <input
                        className="login-input"
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isLoading}
                    />

                    <div className="password-wrapper">
                        <input
                            className="login-input"
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                            disabled={isLoading}
                        >
                            {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </button>
                    </div>

                    <button
                        className="login-button"
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading ? "Logging in..." : "Login"}
                    </button>
                    <Link to="/forgot-password">Forgot password?</Link>
                </form>
            </div>
        </div>
    );
}

export default Form;
