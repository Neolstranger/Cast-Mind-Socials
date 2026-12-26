import React, { useState, useEffect } from "react";
import green_logo from "./assets/green_logo.png";
import black_logo from "./assets/black_logo.png";
import "./index.css";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { useTheme } from "./ThemeContext";



function Navbar() {
    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem("user") || "null")
    );

    useEffect(() => {
        function updateUser() {
            setUser(JSON.parse(localStorage.getItem("user") || "null"));
        }

        window.addEventListener("authChanged", updateUser);

        return () => {
            window.removeEventListener("authChanged", updateUser);
        };
    }, []);

    const canCreateListing =
        ["seller", "admin", "superadmin"].includes(user?.role);
    const canAccessSellerDashboard =
        ["seller", "admin", "superadmin"].includes(user?.role);
    const [menuOpen, setMenuOpen] = useState(false);
    const { darkMode, setDarkMode } = useTheme();
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
        setMenuOpen(false);

        navigate("/login");
    }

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
                    {["admin", "superadmin"].includes(user?.role) && (
                        <li>
                            <Link to="/admin-dashboard" onClick={closeMenu}>
                                Admin Dashboard
                            </Link>
                        </li>
                    )}
                    {canAccessSellerDashboard && (
                        <li>
                            <Link to="/seller-dashboard" onClick={closeMenu}>
                                Seller Dashboard
                            </Link>
                        </li>
                    )}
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

                    {user ? (
                        <button id="but1" onClick={handleLogout}>
                            Logout
                        </button>
                    ) : (
                        <>
                            <button id="but1" onClick={() => navigate("/login")}>
                                Login
                            </button>

                            <button id="but2" onClick={() => navigate("/signup")}>
                                Sign up
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
