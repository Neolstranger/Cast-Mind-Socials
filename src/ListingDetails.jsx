
import { useState, useEffect,useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { useTheme } from "./ThemeContext";
import Navbar from "./Navbar";
import Footer from "./Footer";

const API_URL =
    "https://cast-mind-socials-backend-1.onrender.com";

function ListingDetails() {
    const { listingId } = useParams();
    const { darkMode } = useTheme();

    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [buying, setBuying] = useState(false);
    const buyingRef = useRef(false);

    // Fetch the selected listing
    useEffect(() => {
        const fetchListing = async () => {
            try {
                const response = await fetch(
                    `${API_URL}/api/listings`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to load listing"
                    );
                }

                const selectedListing = data.listings.find(
                    (item) => item._id === listingId
                );

                if (!selectedListing) {
                    throw new Error("Listing not found");
                }

                setListing(selectedListing);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchListing();
    }, [listingId]);

    // Initialize Paystack payment
        const handlePurchase = async () => {
    if (buyingRef.current) return;

    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please log in before purchasing.");
        return;
    }

    if (!listing || !isAvailable) return;

    buyingRef.current = true;
    setBuying(true);
    setError("");

    try {
        const response = await fetch(
            `${API_URL}/api/payments/initialize`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    listingId: listing._id,
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Unable to initialize payment"
            );
        }

        if (!data.authorizationUrl) {
            throw new Error("Paystack checkout URL was not returned");
        }

        window.location.href = data.authorizationUrl;

    } catch (err) {
        setError(err.message);
        buyingRef.current = false;
        setBuying(false);
    }
};

    if (loading) {
        return <p>Loading listing...</p>;
    }

    if (error && !listing) {
        return (
            <div className={darkMode ? "app dark" : "app light"}>
                <Navbar />
                <main className="listing-details-page">
                    <h2>{error}</h2>
                    <Link to="/categories">Back to marketplace</Link>
                </main>
                <Footer />
            </div>
        );
    }

    const isAvailable =
        listing.status === "available" && !listing.isReserved;

    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <Navbar />

            <main className="listing-details-page">

                <Link
                    to={`/platform/${listing.category.toLowerCase()}`}
                    className="listing-back-link"
                >
                    ← Back to marketplace
                </Link>

                <div className="listing-details-container">

                    <div className="listing-details-image">
                        <img
                            src={listing.image}
                            alt={listing.title}
                        />
                    </div>

                    <div className="listing-details-info">

                        <span className="listing-platform-tag">
                            {listing.category}
                        </span>

                        <h1>{listing.title}</h1>

                        <p className="listing-full-description">
                            {listing.description}
                        </p>

                        <div className="listing-seller-info">
                            <div>
                                <small>Seller</small>
                                <strong>
                                    {listing.seller?.name || "Seller"}
                                </strong>
                            </div>

                            <div>
                                <small>Date posted</small>
                                <strong>
                                    {new Date(
                                        listing.createdAt
                                    ).toLocaleDateString()}
                                </strong>
                            </div>
                        </div>

                        <div className="listing-details-price">
                            <small>Asking price</small>

                            <h2>
                                ₦{Number(
                                    listing.price
                                ).toLocaleString("en-NG")}
                            </h2>
                        </div>

                        <p className="listing-availability">
                            Status: {isAvailable ? "Available" : "Unavailable"}
                        </p>

                        {error && (
                            <p className="error-message">{error}</p>
                        )}

                        <button
                            className="view-listing-btn"
                            onClick={handlePurchase}
                            disabled={!isAvailable || buying}
                        >
                            {buying
                                ? "Processing..."
                                : isAvailable
                                ? "Buy Now"
                                : "Unavailable"}
                        </button>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default ListingDetails;
