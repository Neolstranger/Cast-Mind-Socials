
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaFacebook } from "react-icons/fa";
import { SlSocialInstagram } from "react-icons/sl";
import { SiTiktok } from "react-icons/si";
import { FaYoutube } from "react-icons/fa6";

const categories = [
    {
        name: "Instagram",
        icon: <SlSocialInstagram />,
        description: "Profiles & services",
        link: "/platform/instagram"
    },
    {
        name: "TikTok",
        icon: <SiTiktok />,
        description: "Accounts & services",
        link: "/platform/tiktok"
    },
    {
        name: "YouTube",
        icon: <FaYoutube />,
        description: "Channels & services",
        link: "/platform/youtube"
    },
    {
        name: "Facebook",
        icon: <FaFacebook />,
        description: "Pages & services",
        link: "/platform/facebook"
    }
];

function BrowseCategories() {
    const [searchParams] = useSearchParams();
    const searchTerm = searchParams.get("search") || "";

    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!searchTerm.trim()) {
            setListings([]);
            return;
        }

        async function fetchListings() {
            setLoading(true);
            setError("");

            try {
                const response = await fetch(
                    "https://cast-mind-socials-backend-1.onrender.com/api/listings"
                );

                if (!response.ok) {
                    throw new Error("Could not fetch listings");
                }

                const data = await response.json();

                const allListings = Array.isArray(data)
                    ? data
                    : data.listings || [];

                const results = allListings.filter((item) => {
                    const searchableText = [
                        item.title,
                        item.description,
                        item.category
                    ].join(" ").toLowerCase();

                    return searchableText.includes(
                        searchTerm.trim().toLowerCase()
                    );
                });

                setListings(results);

            } catch (err) {
                console.error("SEARCH ERROR:", err);
                setError("Unable to load search results.");
            } finally {
                setLoading(false);
            }
        }

        fetchListings();
    }, [searchTerm]);

    return (
        <section className="browse-section">

            <div className="browse-heading">
                <div>
                    <h2>Browse Categories</h2>
                    <p>Choose a platform to explore.</p>
                </div>
            </div>

            <div className="category-container">
                {categories.map((category) => (
                    <Link
                        to={category.link}
                        className="category-card"
                        key={category.name}
                    >
                        <div className="category-icon">
                            {category.icon}
                        </div>

                        <div className="category-info">
                            <h3>{category.name}</h3>
                            <p>{category.description}</p>
                        </div>
                    </Link>
                ))}
            </div>

            {searchTerm && (
                <div className="search-results">

                    <h2>Search results for "{searchTerm}"</h2>

                    {loading && <p>Searching listings...</p>}

                    {error && <p>{error}</p>}

                    {!loading && !error && listings.length > 0 && (
                        <div className="listing-container">
                            {listings.map((item) => (
                                <div
                                    className="listing-card"
                                    key={item._id || item.id}
                                >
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
                                        <button>View listing</button>
                                        <button>Contact</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {!loading && !error && listings.length === 0 && (
                        <p>No listings match your search.</p>
                    )}

                </div>
            )}

        </section>
    );
}

export default BrowseCategories;
