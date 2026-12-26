
import { useState, useRef } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./CreateListing.css";
import { useTheme } from "./ThemeContext";
import toast from "react-hot-toast";

function CreateListing() {
    const { darkMode } = useTheme();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Instagram");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [deliveryMethod, setDeliveryMethod] = useState("manual");
    const [credentials, setCredentials] = useState({
        username: "",
        password: "",
        recoveryContact: "",
        instructions: "",
    });

    const submittingRef = useRef(false);

    const API_URL = "https://cast-mind-socials-backend-1.onrender.com";

    function handleImageChange(e) {
        const file = e.target.files[0];

        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        // Prevent repeated submissions
        if (submittingRef.current) return;

        const token = localStorage.getItem("token");

        if (!token) {
            toast.error("Please log in first");
            return;
        }

        if (!title.trim() || !description.trim() || !price || Number(price) <= 0) {
            toast.error("Please complete all listing details");
            return;
        }

        if (!image) {
            toast.error("Please select an image");
            return;
        }

        submittingRef.current = true;
        setIsSubmitting(true);

        try {
            const formData = new FormData();
            formData.append("image", image);

            const uploadResponse = await fetch(
                `${API_URL}/api/listings/upload-image`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: formData
                }
            );

            const uploadData = await uploadResponse.json();

            if (!uploadResponse.ok) {
                throw new Error(
                    uploadData.message || "Image upload failed"
                );
            }

            const listingResponse = await fetch(
                `${API_URL}/api/listings`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        title: title.trim(),
                        description: description.trim(),
                        category,
                        price: Number(price),
                        image: uploadData.imageUrl,
                        imageHash: uploadData.imageHash,
                        deliveryMethod,
                        deliveryCredentials:
                            deliveryMethod === "automatic" ? credentials : null,
                    })
                }
            );

            const listingData = await listingResponse.json();

            if (!listingResponse.ok) {
                throw new Error(
                    listingData.message || "Listing creation failed"
                );
            }

            toast.success("Listing created successfully!");

            setTitle("");
            setDescription("");
            setCategory("Instagram");
            setPrice("");
            setImage(null);
            setPreview("");

            e.target.reset();
            setDeliveryMethod("manual");

setCredentials({
    username: "",
    password: "",
    recoveryContact: "",
    instructions: "",
});

        } catch (error) {
            console.error(error);
            toast.error(error.message || "Something went wrong");

        } finally {
            submittingRef.current = false;
            setIsSubmitting(false);
        }
    }

    return (
        <div className={darkMode ? "create-listing dark" : "create-listing light"}>
            <Navbar />

            <div className="create-container">
                <h1>Create a Listing</h1>
                <p>Showcase your social media asset to potential buyers.</p>

                <form onSubmit={handleSubmit}>
                    <label>Listing Title</label>
                    <input
                        type="text"
                        placeholder="Enter listing title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        disabled={isSubmitting}
                    />

                    <label>Description</label>
                    <textarea
                        placeholder="Describe your listing"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        disabled={isSubmitting}
                    />

                    <label>Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        disabled={isSubmitting}
                    >
                        <option>Instagram</option>
                        <option>TikTok</option>
                        <option>YouTube</option>
                        <option>Facebook</option>
                        <option>Website</option>
                        <option>Other</option>
                    </select>

                    <label>Price (₦)</label>
                    <input
                        type="number"
                        placeholder="Enter price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        disabled={isSubmitting}
                    />
                    <label>Delivery Method</label>

                    <select
                        value={deliveryMethod}
                        onChange={(e) => setDeliveryMethod(e.target.value)}
                        disabled={isSubmitting}
                    >
                        <option value="manual">Manual Delivery</option>
                        <option value="automatic">Automatic Delivery</option>
                    </select>

                    {deliveryMethod === "automatic" && (
                        <>
                            <h3>Account Delivery Information</h3>
                            <p>
                                These details will be securely stored and made available
                                to the buyer after successful payment.
                            </p>

                            <label>Account Username or Email</label>
                            <input
                                type="text"
                                value={credentials.username}
                                onChange={(e) =>
                                    setCredentials({
                                        ...credentials,
                                        username: e.target.value,
                                    })
                                }
                                disabled={isSubmitting}
                                required
                            />

                            <label>Account Password</label>
                            <input
                                type="password"
                                value={credentials.password}
                                onChange={(e) =>
                                    setCredentials({
                                        ...credentials,
                                        password: e.target.value,
                                    })
                                }
                                disabled={isSubmitting}
                                required
                            />

                            <label>Recovery Email or Phone (Optional)</label>
                            <input
                                type="text"
                                value={credentials.recoveryContact}
                                onChange={(e) =>
                                    setCredentials({
                                        ...credentials,
                                        recoveryContact: e.target.value,
                                    })
                                }
                                disabled={isSubmitting}
                            />

                            <label>Additional Instructions (Optional)</label>
                            <textarea
                                value={credentials.instructions}
                                onChange={(e) =>
                                    setCredentials({
                                        ...credentials,
                                        instructions: e.target.value,
                                    })
                                }
                                disabled={isSubmitting}
                            />
                        </>
                    )}
                    <label>Upload Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        disabled={isSubmitting}
                    />

                    {preview && (
                        <img
                            src={preview}
                            alt="Listing preview"
                            className="image-preview"
                        />
                    )}

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Creating Listing..." : "Create Listing"}
                    </button>
                </form>
            </div>

            <Footer />
        </div>
    );
}

export default CreateListing;
