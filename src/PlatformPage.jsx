import Navbar from "./Navbar";
import { useState,useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useTheme } from "./ThemeContext";
import { FaFacebook } from "react-icons/fa";
import { SlSocialInstagram } from "react-icons/sl";
import { SiTiktok } from "react-icons/si";
import { FaYoutube } from "react-icons/fa6";
import Footer from "./Footer";


const platforms = {
    instagram: {
        name: "Instagram",
        icon: <SlSocialInstagram />,
        gradient: "linear-gradient(120deg, #6938ef, #d629a8, #ff8a36)"
    },

    tiktok: {
        name: "TikTok",
        icon: <SiTiktok />,
        gradient: "linear-gradient(120deg, #111827, #164e63, #db2777)"
    },

    youtube: {
        name: "YouTube",
        icon: <FaYoutube />,
        gradient: "linear-gradient(120deg, #991b1b, #ef4444, #f97316)"
    },

    facebook: {
        name: "Facebook",
        icon: <FaFacebook />,
        gradient: "linear-gradient(120deg, #123c91, #2563eb, #60a5fa)"
    }
};

const listings = []

function PlatformPage() {
   const { darkMode } = useTheme();
    const { platformName } = useParams();
    const currentPlatform = platforms[platformName?.toLowerCase()];
    const [listings, setListings] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

const [search, setSearch] = useState("");
const [listingType, setListingType] = useState("All listing types");
const [sortBy, setSortBy] = useState("Featured");
const [maxPrice, setMaxPrice] = useState("Any price");
useEffect(() => {
    const fetchListings = async () => {
        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/listings"
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to load listings");
            }

            setListings(data.listings);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    fetchListings();
}, []);

    if (!currentPlatform) {
        return <h2>Platform not found</h2>;
    }

    // Get listings for the selected platform
    let filteredListings = listings.filter((item) => {
       return item.category?.toLowerCase() === platformName.toLowerCase();
    });

    // Search listings
    filteredListings = filteredListings.filter((item) => {
        return (
            item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.description.toLowerCase().includes(search.toLowerCase())
        );
    });

    // Filter by listing type
    if (listingType !== "All listing types") {
        filteredListings = filteredListings.filter((item) => {
            return item.type === listingType;
        });
    }

    // Filter by price
    if (maxPrice === "Under ₦100,000") {
        filteredListings = filteredListings.filter(
            (item) => item.price < 100000
        );
    }

    if (maxPrice === "₦100,000 - ₦300,000") {
        filteredListings = filteredListings.filter(
            (item) => item.price >= 100000 && item.price <= 300000
        );
    }

    if (maxPrice === "Above ₦300,000") {
        filteredListings = filteredListings.filter(
            (item) => item.price > 300000
        );
    }

    // Sort listings
    if (sortBy === "Price: Low to High") {
        filteredListings.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "Price: High to Low") {
        filteredListings.sort((a, b) => b.price - a.price);
    }

    return (
        <>
         <div className={darkMode ? "app dark" : "app light"}>
        <Navbar />

        <main className="platform-page" style={{boxSizing:"border-box", padding:'0'}}>

            

            <section
                className="platform-hero"
                style={{ background: currentPlatform.gradient,boxSizing:"border-box", padding:' 0 70px' }}
            >
                <div className="platform-hero-content">

                    <Link style={{textDecoration:"none", color:"white"}} to="/categories" className="back-link">
                        ← Back to categories
                    </Link>

                    <div className="platform-title" >
                        <div className="platform-logo">
                            {currentPlatform.icon}
                        </div>

                        <div>
                            <h1>{currentPlatform.name} Marketplace</h1>
                            <p>
                                Discover {currentPlatform.name} accounts,
                                pages and services from sellers.
                            </p>
                        </div>
                    </div>

                    <div className="platform-search">
                        <input
                            type="search"
                            placeholder={`Search ${currentPlatform.name} listings...`}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <button>Search</button>
                    </div>

                </div>

                <div className="platform-hero-art">
                    {currentPlatform.icon}
                </div>
            </section>


            

            <section className="platform-content" style={{padding:'0 70px'}}>

                <div className="platform-filters">

                    <select
                        value={listingType}
                        onChange={(e) => setListingType(e.target.value)}
                    >
                        <option>All listing types</option>
                        <option>Account</option>
                        <option>Growth Service</option>
                    </select>

                    <select
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                    >
                        <option>Any price</option>
                        <option>Under ₦100,000</option>
                        <option>₦100,000 - ₦300,000</option>
                        <option>Above ₦300,000</option>
                    </select>

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option>Featured</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                    </select>

                    <span className="result-count">
                        {filteredListings.length} results
                    </span>

                </div>


                

                <div className="platform-listing-heading">
                    <div>
                        <h2>Featured {currentPlatform.name} Listings</h2>
                        <p>
                            Discover {currentPlatform.name} accounts and services.
                        </p>
                    </div>
                </div>

                <div className="platform-listing-grid">
                    {loading && <p>Loading listings...</p>}

{error && <p className="error-message">{error}</p>}
{filteredListings.map((item) => (
    <div className="platform-listing-card" key={item._id}>

        <div className="platform-listing-top">
            <span className="listing-platform">
                {currentPlatform.icon} {currentPlatform.name}
            </span>

            <span className="listing-badge">
                Available
            </span>
        </div>

        <div className="listing-card-content">

            <img
                src={item.image}
                alt={item.title}
                className="listing-image"
            />

            <h3>{item.title}</h3>

            <p className="platform-description">
                {item.description}
            </p>

            <div className="platform-stats">
                <div>
                    <strong>{item.seller?.name || "Seller"}</strong>
                    <small>Seller</small>
                </div>

                <div>
                    <strong>
                        {new Date(item.createdAt).toLocaleDateString()}
                    </strong>
                    <small>Date posted</small>
                </div>
            </div>

        </div>

        <div className="platform-card-bottom">

            <div>
                <small>Asking price</small>

                <strong>
                    ₦{Number(item.price).toLocaleString("en-NG")}
                </strong>
            </div>

            <Link
    to={`/listing/${item._id}`}
    className="view-listing-btn"
>
    View Listing →
</Link>
        </div>

    </div>
))}

    {!loading && !error && filteredListings.length === 0 && (
    <p className="no-listings">
        No listings match your search.
    </p>
)}

</div>

                


                
            </section>

        </main>
        <Footer />
        </div>
        
        </>
           );
}

export default PlatformPage;
