
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useTheme } from "./ThemeContext";
import { useState } from "react";
import toast from "react-hot-toast";
import "./Contact-us.css";

function Contact() {
    const { darkMode, setDarkMode } = useTheme();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Message could not be sent");
            }

            toast.success("Message sent successfully!");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

        } catch (error) {
            toast.error(error.message || "Unable to send message");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

            <section className="support">

                <div className="support-heading">
                    <span>WE ARE HERE TO HELP</span>
                    <h1>Let's talk.</h1>
                    <p>Have a question or need assistance? Get in touch with us.</p>
                </div>

                <div className="support-options">

                    <div className="chat-support">
                        <h2>Chat Support</h2>
                        <p>Our support team is just a click away.</p>
                        <a
                            href="https://wa.me/2348051429755"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Chat with us on WhatsApp ↗
                        </a>
                    </div>

                    <div className="chat-support">
                        <h2>Email Support</h2>
                        <p>
                            Prefer to email? Send us a message and
                            we'll get back to you.
                        </p>
                        <a href="mailto:oladeleitegbojeeugene@gmail.com">
                            Send us an email ↗
                        </a>
                    </div>

                </div>

                <div className="contact-form-container">
                    <h2>Send us a message</h2>
                    <p>Fill in the form below and we'll get back to you.</p>

                    <form className="contact-form" onSubmit={handleSubmit}>

                        <div className="contact-form-row">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="Write your message..."
                            value={formData.message}
                            onChange={handleChange}
                            rows="6"
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Sending..." : "Send Message"}
                        </button>

                    </form>
                </div>

            </section>

            <Footer />
        </div>
    );
}

export default Contact;
