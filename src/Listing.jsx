import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function FeaturedListings() {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchListings() {
            try {
                const response = await fetch(
                    "https://cast-mind-socials-backend-1.onrender.com/api/listings"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch listings");
                }

                const data = await response.json();

                setListings(Array.isArray(data) ? data : data.listings || []);
            } catch (error) {
                console.error("LISTINGS ERROR:", error);
                setError("Unable to load listings. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        fetchListings();
    }, []);
    const [listingType, setListingType] = useState("All listing types");
    const [sortBy, setSortBy] = useState("Featured");

    let filteredListings = listings.filter((item) => {
        return listingType === "All listing types" ||
            item.category === listingType;
    });

    if (sortBy === "Price: Low to High") {
        filteredListings.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "Price: High to Low") {
        filteredListings.sort((a, b) => b.price - a.price);
    }

    return (
        <section className="featured-section">

            <div className="featured-heading">
                <div>
                    <h2>Featured listings</h2>
                    <p>Discover available social media listings.</p>
                </div>

                <button onClick={() => setListingType("All listing types")}>
                    Clear filters ↗
                </button>
            </div>

            <div className="listing-filters">

                <select
                    value={listingType}
                    onChange={(e) => setListingType(e.target.value)}
                >
                    <option value="All listing types">All listing types</option>
                    <option value="Instagram">Instagram</option>
                    <option value="TikTok">TikTok</option>
                    <option value="YouTube">YouTube</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Website">Website</option>
                    <option value="Other">Other</option>
                </select>
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option>Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                </select>

            </div>

            <div className="listing-container">

                {loading && <p>Loading listings...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && filteredListings.map((item) => (

                    <div className="listing-card" key={item._id || item.id}>

                        <div className="listing-top">
                            <span>{item.category}</span>
                            <small>Available</small>
                        </div>

                        <h3>{item.title}</h3>

                        <p className="listing-description">
                            {item.description}
                        </p>

                        <div className="listing-price">
                            ₦{Number(item.price).toLocaleString("en-NG")}
                        </div>

                        <div className="listing-buttons">

                            <Link
                                to={`/listing/${item._id}`}
                                className="view-listing-btn"
                            >
                                View listing
                            </Link>

                            <button>Contact</button>

                        </div>

                    </div>

                ))}

                {!loading && !error && filteredListings.length === 0 && (
                    <p>No listings available yet.</p>
                )}

            </div>
        </section>
    );
}

export default FeaturedListings;