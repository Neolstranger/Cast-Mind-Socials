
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

    const [menuOpen, setMenuOpen] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);

    const { darkMode, setDarkMode } = useTheme();
    const navigate = useNavigate();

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

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
        setMenuOpen(false);
        setAccountOpen(false);

        window.dispatchEvent(new Event("authChanged"));

        navigate("/login");
    }

    function toggleTheme() {
        setDarkMode(!darkMode);
    }

    function closeMenu() {
        setMenuOpen(false);
        setAccountOpen(false);
    }

    return (
        <nav className="navbar">
            <div className="logo">
                <img
                    src={darkMode ? green_logo : black_logo}
                    alt="Castmind Socials logo"
                />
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

                    <NavLink to="/" onClick={closeMenu}>Home</NavLink>
                    <NavLink to="/about" onClick={closeMenu}>About us</NavLink>
                    <NavLink to="/categories" onClick={closeMenu}>
                        Categories
                    </NavLink>
                    <NavLink to="/contact-us" onClick={closeMenu}>
                        Contact us
                    </NavLink>

                    {canCreateListing && (
                        <NavLink to="/listing" onClick={closeMenu}>
                            Listing
                        </NavLink>
                    )}

                    {user && (
                        <NavLink to="/my-orders" onClick={closeMenu}>
                            My Orders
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
                        <div className="account-menu">
                            <button
                                className="account-btn"
                                onClick={() => setAccountOpen(!accountOpen)}
                            >
                                My Account ▾
                            </button>

                            {accountOpen && (
                                <div className="account-dropdown">
                                    <Link
                                        to="/my-orders"
                                        onClick={closeMenu}
                                    >
                                        My Orders
                                    </Link>

                                    {canAccessSellerDashboard && (
                                        <Link
                                            to="/seller-dashboard"
                                            onClick={closeMenu}
                                        >
                                            Seller Dashboard
                                        </Link>
                                    )}

                                    {["admin", "superadmin"].includes(user?.role) && (
                                        <Link
                                            to="/admin-dashboard"
                                            onClick={closeMenu}
                                        >
                                            Admin Dashboard
                                        </Link>
                                    )}

                                    <button onClick={handleLogout}>
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <button
                                id="but1"
                                onClick={() => navigate("/login")}
                            >
                                Login
                            </button>

                            <button
                                id="but2"
                                onClick={() => navigate("/signup")}
                            >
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
