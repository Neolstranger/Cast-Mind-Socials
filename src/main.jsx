import { Toaster } from "react-hot-toast";
import React from "react";
import ReactDOM from "react-dom/client";
import AppRoutes from "./Routes";
import { ThemeProvider } from "./ThemeContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <ThemeProvider>
            <AppRoutes />
            <Toaster
    position="top-right"
    toastOptions={{
        duration: 3500,
        style: {
            background: "#111111",
            color: "#ffffff",
            border: "2px solid #10B981",
            borderRadius: "14px",
            padding: "16px 20px",
            fontSize: "14px",
            fontWeight: "500",
            boxShadow: "0 8px 25px rgba(16,185,129,0.2)",
        },
        success: {
            style: {
                background: "#071D13",
                border: "2px solid #10B981",
                color: "#ffffff",
            },
            iconTheme: {
                primary: "#10B981",
                secondary: "#ffffff",
            },
        },
        error: {
            style: {
                background: "#211010",
                border: "2px solid #EF4444",
                color: "#ffffff",
            },
        },
    }}
/>
        </ThemeProvider>
    </React.StrictMode>
);
