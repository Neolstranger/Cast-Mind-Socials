import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import "./SellerListings.css";

const API_URL = "https://cast-mind-socials-backend-1.onrender.com";

function SellerListings() {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    async function fetchMyListings() {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/api/listings/my-listings`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to load listings");
            }

            setListings(data.listings || []);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchMyListings();
    }, []);

    async function handleDelete(listingId) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this listing? This action cannot be undone."
        );

        if (!confirmed) return;

        try {
            setDeletingId(listingId);

            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/api/listings/${listingId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete listing");
            }

            setListings(prev =>
                prev.filter(listing => listing._id !== listingId)
            );

            toast.success(data.message || "Listing deleted successfully");
        } catch (error) {
            toast.error(error.message);
        } finally {
            setDeletingId(null);
        }
    }

    if (loading) {
        return <p>Loading your listings...</p>;
    }

    return (
        <section className="seller-listings-section">
            <div className="seller-section-heading">
                <div>
                    <h2>My Listings</h2>
                    <p>Manage the social media assets you have listed for sale.</p>
                </div>

                <span>{listings.length} Listings</span>
            </div>

            {listings.length === 0 ? (
                <div className="empty-listings">
                    <h3>No listings yet</h3>
                    <p>Your listings will appear here when you create them.</p>
                </div>
            ) : (
                <div className="seller-listings-grid">
                    {listings.map(listing => (
                        <article className="seller-listing-card" key={listing._id}>
                            <img
                                src={listing.image}
                                alt={listing.title}
                            />

                            <div className="seller-listing-details">
                                <h3>{listing.title}</h3>

                                <p>Category: {listing.category}</p>

                                <strong>
                                    ₦{Number(listing.price).toLocaleString("en-NG")}
                                </strong>

                                <p>
                                    Status: {listing.status || "available"}
                                </p>

                                <button
                                    type="button"
                                    className="delete-listing-btn"
                                    onClick={() => handleDelete(listing._id)}
                                    disabled={deletingId === listing._id}
                                >
                                    {deletingId === listing._id
                                        ? "Deleting..."
                                        : "Delete Listing"}
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default SellerListings;