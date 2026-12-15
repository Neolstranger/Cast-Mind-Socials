import green_logo from "./assets/green_logo.png";
import black_logo from "./assets/black_logo.png";
import { Link } from 'react-router-dom'
import { useTheme } from "./ThemeContext";
import { FaFacebook } from "react-icons/fa";
import { SlSocialInstagram } from "react-icons/sl";
import { SiTiktok } from "react-icons/si";
import { FaYoutube } from "react-icons/fa6";
import BrowseCategories from "./BrowseCategories";

function Footer(){
    const { darkMode } = useTheme();
    return(
        <>
        <footer>
        <div className='footer'>
            <div className="footer-container">
            <div className='footer-logo'>
                <img src={darkMode ? green_logo: black_logo} alt="Castmind Socials logo" />
                <p>Your trusted marketplace for discovering and buying quality Social media accounts</p>
                <div className="footer-socials">
                <FaFacebook />
                <SlSocialInstagram />
                <SiTiktok />
                <FaYoutube />
                </div>
            </div> 
            <div className="footer-links">
                <h3>Quick Links</h3>
                <Link to="/">Home</Link>
                <Link to="/categories">Explore</Link>
                <Link to="/about">About us</Link>
                <Link to="/contact-us">Contact us</Link>
            </div>
            <div className="footer-categories">
                   <h3>Categories</h3>
                <Link to="/platform/instagram">Instagram</Link>
                <Link to="/platform/facebook">Facebook</Link>
                    <Link to="/platform/tiktok">TikTok</Link>
                    <Link to="/platform/youtube">YouTube</Link>
            </div>
             <div className="footer-contact">
                    <h3>Get in Touch</h3>
                    <p>Email: oladeleitegbojeeugene@gmail.com</p>
                    <Link to="/contact-us" className="footer-button">
                        Contact Support →
                    </Link>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © 2026 Castmind Socials. All rights reserved.
                </p>
            </div>
            </div>

        </footer>

        
        </>
    )
}
 export default Footer;