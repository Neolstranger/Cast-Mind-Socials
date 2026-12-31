
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

function VerifyEmail() {
    const [searchParams] = useSearchParams();

    const [status, setStatus] = useState("loading");
    const [message, setMessage] = useState("");

    const token = searchParams.get("token");

    useEffect(() => {
        const verifyEmail = async () => {
            if (!token) {
                setStatus("error");
                setMessage("Verification token is missing.");
                return;
            }

            try {
                const response = await fetch(
                    "https://cast-mind-socials-backend-1.onrender.com/api/users/verify-email",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({ token }),
                    }
                );

                const data = await response.json();

                if (response.status === 429) {
                    setStatus("error");
                    setMessage(data.message || "Too many attempts. Please try again later.");
                    return;
                }

                if (!response.ok) {
                    throw new Error(data.message || "Email verification failed.");
                }

                setStatus("success");
                setMessage(data.message || "Your email has been verified!");
                toast.success(data.message || "Email verified successfully!");

            } catch (error) {
                setStatus("error");
                setMessage(error.message || "Something went wrong.");
            }
        };

        verifyEmail();
    }, [token]);

    return (
        <div className="verify-email-container">
            <div className="verify-email-card">

                <h2>Email Verification</h2>

                {status === "loading" && (
                    <p>Verifying your email...</p>
                )}

                {status === "success" && (
                    <>
                        <p>{message}</p>
                        <Link to="/login">Continue to Login</Link>
                    </>
                )}

                {status === "error" && (
                    <>
                        <p>{message}</p>
                        <Link to="/resend-verification">
                            Request another verification email
                        </Link>
                    </>
                )}

            </div>
        </div>
    );
}

export default VerifyEmail;
