import React, { useState } from "react";
import green_logo from "./assets/green_logo.png";
import black_logo from "./assets/black_logo.png";
import "./index.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "./ThemeContext";



function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { darkMode, setDarkMode } = useTheme();
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const canCreateListing =
        user?.role === "seller" || user?.role === "admin";

    function toggleTheme() {
        setDarkMode(!darkMode);
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <nav className="navbar">
            <div className="logo">
                <img src={darkMode ? green_logo : black_logo} alt="Castmind Socials logo" />
            </div>

            <button
                className="hamburger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            <div className={`nav-menu ${menuOpen ? "show" : ""}`}>
                <ul className="navlink">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/about">About us</NavLink>
                    <NavLink to="/categories" onClick={closeMenu}>Categories</NavLink>
                    <NavLink to="/contact-us">contact us</NavLink>
                    {canCreateListing && (
                        <NavLink to="/listing" onClick={closeMenu}>
                            Listing
                        </NavLink>
                    )}

                </ul>

                <div className="nav-actions">
                    <button
                        className="theme-btn"
                        onClick={toggleTheme}
                    >
                        {darkMode ? "☀ Light mode" : "☾ Dark mode"}
                    </button>

                    <button id="but1" onClick={() =>
                        navigate("/login")}>login</button>
                    <button id="but2">Sign up</button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
