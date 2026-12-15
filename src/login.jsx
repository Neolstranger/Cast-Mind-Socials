
import { useState } from "react";

function Form() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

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
                alert(data.message || "Login failed");
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            alert("Login successful!");

        } catch (error) {
            console.error(error);
            alert("Something went wrong");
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

                    <input
                        className="login-input"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button className="login-button" type="submit">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Form;
