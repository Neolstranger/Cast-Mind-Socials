
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const INACTIVITY_LIMIT = 30 * 60 * 1000;

function SessionTimeout() {
    const navigate = useNavigate();

    useEffect(() => {
        let timeout;

        const logout = () => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            navigate("/login", { replace: true });
        };

        const resetTimer = () => {
            clearTimeout(timeout);

            if (localStorage.getItem("token")) {
                timeout = setTimeout(logout, INACTIVITY_LIMIT);
            }
        };

        const events = [
            "mousemove",
            "mousedown",
            "keydown",
            "scroll",
            "touchstart",
            "click",
        ];

        events.forEach((event) => {
            window.addEventListener(event, resetTimer);
        });

        // Start the timer when the component mounts
        resetTimer();

        return () => {
            clearTimeout(timeout);

            events.forEach((event) => {
                window.removeEventListener(event, resetTimer);
            });
        };
    }, [navigate]);

    return null;
}

export default SessionTimeout;
