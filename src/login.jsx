import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";



function Form() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);


    async function handleLogin(e) {
        e.preventDefault();

        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/users/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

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
                    />

                   <div className="password-wrapper">
    <input
        className="login-input"
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
    />

    <button
        type="button"
        className="password-toggle"
        onClick={() => setShowPassword(!showPassword)}
    >
        {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
    </button>
</div>

                    <button className="login-button" type="submit">
                        Login
                    </button>

                </form>
            </div>
        </div>
    );
}

export default Form;
