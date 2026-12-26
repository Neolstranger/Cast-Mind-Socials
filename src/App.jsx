import { useTheme } from "./ThemeContext";
import React, { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Herosection";
import "./index.css";
import FeaturedListings from "./Listing";
import MyOrders from "./MyOrders";
import Footer from "./Footer";
import SessionTimeout from "./components/SessionTimeout";

function App() {
    const { darkMode, setDarkMode } = useTheme();
    


    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <SessionTimeout />
            <Navbar />

            <Hero />
            
            <FeaturedListings darkMode={darkMode}
                setDarkMode={setDarkMode} />
            <Footer />
        </div>
    );
}

export default App;
