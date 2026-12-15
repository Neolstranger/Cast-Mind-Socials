import { useTheme } from "./ThemeContext";
import React, { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Herosection";
import "./index.css";
import FeaturedListings from "./Listing";
import PaystackPop from '@paystack/inline-js';
import Footer from "./Footer";

function App() {
    const { darkMode, setDarkMode } = useTheme();
    // const paystackInstance = new PaystackPop();
    // const onSuccess = transaction => alert(`Succesful! Ref: ${transaction.reference}`);
    // paystackInstance.newTransaction({
    //     key: 'pk_test_TYooMQauvdEDq54NiTphI7jx',
    //     email: 'demo@paystack.com',
    //     amount: 10000,
    //     onSuccess
    // });


    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <Navbar />

            <Hero />
            <FeaturedListings darkMode={darkMode}
                setDarkMode={setDarkMode} />
            <Footer />
        </div>
    );
}

export default App;
