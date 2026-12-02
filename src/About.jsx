
import Navbar from "./Navbar";
import { useTheme } from "./ThemeContext";

function About() {
    const { darkMode } = useTheme();

    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <Navbar />

            <section className="about-section">
                <h1>About Castmind Socials</h1>

                <p>
                    Castmind Socials is a platform designed to help users
                    discover social media accounts and digital growth services.
                </p>
            </section>
        </div>
    );
}

export default About;
