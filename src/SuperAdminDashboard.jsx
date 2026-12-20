
import { useTheme } from "./ThemeContext";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./SuperAdminDashboard.css";

function SuperAdminDashboard() {
    const { darkMode, setDarkMode } = useTheme();

    const token = localStorage.getItem("token");

    const [stats, setStats] = useState({
        totalUsers: 0,
        totalAdmins: 0,
        totalSellers: 0,
        totalListings: 0,
    });

    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [adminsLoading, setAdminsLoading] = useState(false);
    const [showAdmins, setShowAdmins] = useState(false);
    const [users, setUsers] = useState([]);
    const [usersLoading, setUsersLoading] = useState(false);
    const [showUsers, setShowUsers] = useState(false);

    const [searchUser, setSearchUser] = useState("");
    const [userRoleFilter, setUserRoleFilter] = useState("all");
    const [listings, setListings] = useState([]);
    const [listingsLoading, setListingsLoading] = useState(false);
    const [showListings, setShowListings] = useState(false);
    const [searchListing, setSearchListing] = useState("");
    const [listingCategoryFilter, setListingCategoryFilter] = useState("all");

    async function fetchStats() {
        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/superadmin/stats",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to load statistics");
            }

            setStats(data);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function fetchAdmins() {
        setAdminsLoading(true);

        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/superadmin/admins",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to retrieve admins");
            }

            setAdmins(data.admins || []);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setAdminsLoading(false);
        }
    }

    async function manageAdmins() {
        setShowAdmins(!showAdmins);

        if (!showAdmins) {
            await fetchAdmins();
        }
    }

    async function updateAdminRole(userId, role) {
        try {
            const response = await fetch(
                `https://cast-mind-socials-backend-1.onrender.com/api/superadmin/admins/${userId}/role`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ role }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update admin");
            }

            toast.success(data.message);

            await fetchAdmins();
            await fetchStats();

        } catch (error) {
            toast.error(error.message);
        }
    }

    async function removeAdmin(userId) {
        const confirmed = window.confirm(
            "Are you sure you want to remove this admin account?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `https://cast-mind-socials-backend-1.onrender.com/api/superadmin/admins/${userId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to remove admin");
            }

            toast.success(data.message);

            await fetchAdmins();
            await fetchStats();

        } catch (error) {
            toast.error(error.message);
        }
    }

    useEffect(() => {
        fetchStats();
    }, []);
    async function fetchUsers() {
        setUsersLoading(true);

        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/superadmin/users",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to retrieve users");
            }

            setUsers(data.users || []);

        } catch (error) {
            toast.error(error.message);
        } finally {
            setUsersLoading(false);
        }
    }
    async function manageUsers() {
        setShowUsers(!showUsers);

        if (!showUsers) {
            await fetchUsers();
        }
    }
    async function updateUserStatus(userId, isBlocked) {
        try {
            const response = await fetch(
                `https://cast-mind-socials-backend-1.onrender.com/api/superadmin/users/${userId}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ isBlocked }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update user");
            }

            toast.success(data.message);

            await fetchUsers();

        } catch (error) {
            toast.error(error.message);
        }
    }
    async function updateMarketplaceUserRole(userId, role) {
        try {
            const response = await fetch(
                `https://cast-mind-socials-backend-1.onrender.com/api/superadmin/users/${userId}/role`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ role }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update user role");
            }

            toast.success(data.message);

            await fetchUsers();
            await fetchStats();

        } catch (error) {
            toast.error(error.message);
        }
    }
    async function deleteMarketplaceUser(userId) {
        const confirmed = window.confirm(
            "Are you sure you want to permanently delete this user and their listings?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `https://cast-mind-socials-backend-1.onrender.com/api/superadmin/users/${userId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete user");
            }

            toast.success(data.message);

            await fetchUsers();
            await fetchStats();

        } catch (error) {
            toast.error(error.message);
        }
    }
    const fetchListings = async () => {
        setListingsLoading(true);

        try {
            const response = await fetch(
                "https://cast-mind-socials-backend-1.onrender.com/api/superadmin/listings",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch listings");
            }

            setListings(data.listings);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setListingsLoading(false);
        }
    };
    const manageListings = () => {
        if (showListings) {
            setShowListings(false);
        } else {
            setShowListings(true);
            fetchListings();
        }
    };
    const deleteMarketplaceListing = async (listingId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this listing?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(
                `https://cast-mind-socials-backend-1.onrender.com/api/superadmin/listings/${listingId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete listing");
            }

            toast.success("Listing deleted successfully");

            fetchListings();
            fetchStats();
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <Navbar
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            <main className="superadmin-dashboard">

                <div className="superadmin-heading">
                    <span>CASTMIND SOCIALS</span>
                    <h1>Super Admin Dashboard</h1>
                    <p>
                        Complete control and overview of your marketplace.
                    </p>
                </div>

                <div className="superadmin-stats">

                    <div className="superadmin-card">
                        <h3>Total Users</h3>
                        <p>{loading ? "..." : stats.totalUsers}</p>
                    </div>

                    <div className="superadmin-card">
                        <h3>Total Admins</h3>
                        <p>{loading ? "..." : stats.totalAdmins}</p>
                    </div>

                    <div className="superadmin-card">
                        <h3>Total Sellers</h3>
                        <p>{loading ? "..." : stats.totalSellers}</p>
                    </div>

                    <div className="superadmin-card">
                        <h3>Total Listings</h3>
                        <p>{loading ? "..." : stats.totalListings}</p>
                    </div>

                </div>

                <section className="superadmin-management">
                    <h2>Management Center</h2>

                    <div className="superadmin-actions">

                        <div>
                            <h3>Admin Management</h3>
                            <p>View, demote and remove admin accounts.</p>
                            <button onClick={manageAdmins}>
                                {showAdmins ? "Hide Admins" : "Manage Admins"}
                            </button>
                        </div>

                        <div>
                            <h3>User Management</h3>
                            <p>View and manage all marketplace users.</p>
                            <button onClick={manageUsers}>
                                {showUsers ? "Hide Users" : "Manage Users"}
                            </button>
                        </div>

                        <div>
                            <h3>Listing Management</h3>
                            <p>Monitor and manage marketplace listings.</p>
                            <button onClick={manageListings}>
                                {showListings ? "Hide Listings" : "Manage Listings"}
                            </button>
                        </div>

                    </div>
                </section>

                {showAdmins && (
                    <section className="admin-management-section">
                        <h2>Admin Accounts</h2>

                        {adminsLoading ? (
                            <p>Loading admin accounts...</p>
                        ) : admins.length === 0 ? (
                            <p>No ordinary admin accounts found.</p>
                        ) : (
                            <div className="admin-table-container">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Role</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {admins.map((admin) => (
                                            <tr key={admin._id}>
                                                <td>{admin.name}</td>
                                                <td>{admin.email}</td>
                                                <td>Admin</td>

                                                <td>
                                                    <select
                                                        defaultValue=""
                                                        onChange={(e) => {
                                                            const role = e.target.value;

                                                            if (role) {
                                                                updateAdminRole(
                                                                    admin._id,
                                                                    role
                                                                );
                                                                e.target.value = "";
                                                            }
                                                        }}
                                                    >
                                                        <option value="" disabled>
                                                            Change role
                                                        </option>
                                                        <option value="buyer">
                                                            Buyer
                                                        </option>
                                                        <option value="seller">
                                                            Seller
                                                        </option>
                                                    </select>

                                                    <button
                                                        onClick={() =>
                                                            removeAdmin(admin._id)
                                                        }
                                                    >
                                                        Remove
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                )}
                {showUsers && (
                    <section className="admin-management-section">

                        <h2>Marketplace Users</h2>

                        <div className="user-filters">

                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                value={searchUser}
                                onChange={(e) => setSearchUser(e.target.value)}
                            />

                            <select
                                value={userRoleFilter}
                                onChange={(e) => setUserRoleFilter(e.target.value)}
                            >
                                <option value="all">All Roles</option>
                                <option value="buyer">Buyers</option>
                                <option value="seller">Sellers</option>
                                <option value="admin">Admins</option>
                            </select>

                        </div>

                        {usersLoading ? (
                            <p>Loading users...</p>
                        ) : (
                            <div className="admin-table-container">

                                <table className="admin-table">

                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Role</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {users
                                            .filter((user) => {
                                                const search = searchUser.toLowerCase();

                                                const matchesSearch =
                                                    user.name?.toLowerCase().includes(search) ||
                                                    user.email?.toLowerCase().includes(search);

                                                const matchesRole =
                                                    userRoleFilter === "all" ||
                                                    user.role === userRoleFilter;

                                                return matchesSearch && matchesRole;
                                            })
                                            .map((user) => (
                                                <tr key={user._id}>

                                                    <td>{user.name}</td>

                                                    <td>{user.email}</td>

                                                    <td>
                                                        {user.role.toUpperCase()}
                                                    </td>

                                                    <td>
                                                        {user.isBlocked ? "Blocked" : "Active"}
                                                    </td>

                                                    <td className="user-actions">

                                                        <select
                                                            value={user.role}
                                                            onChange={(e) =>
                                                                updateMarketplaceUserRole(
                                                                    user._id,
                                                                    e.target.value
                                                                )
                                                            }
                                                        >
                                                            <option value="buyer">Buyer</option>
                                                            <option value="seller">Seller</option>
                                                            <option value="admin">Admin</option>
                                                        </select>

                                                        <button
                                                            onClick={() =>
                                                                updateUserStatus(
                                                                    user._id,
                                                                    !user.isBlocked
                                                                )
                                                            }
                                                        >
                                                            {user.isBlocked ? "Unblock" : "Block"}
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                deleteMarketplaceUser(user._id)
                                                            }
                                                        >
                                                            Delete
                                                        </button>

                                                    </td>

                                                </tr>
                                            ))}

                                        {users.filter((user) => {
                                            const search = searchUser.toLowerCase();

                                            return (
                                                (user.name?.toLowerCase().includes(search) ||
                                                    user.email?.toLowerCase().includes(search)) &&
                                                (userRoleFilter === "all" ||
                                                    user.role === userRoleFilter)
                                            );
                                        }).length === 0 && (
                                                <tr>
                                                    <td colSpan="5">No users found.</td>
                                                </tr>
                                            )}

                                    </tbody>

                                </table>

                            </div>
                        )}

                    </section>
                )}
                {showListings && (
                    <section className="admin-management-section">
                        <h2>Marketplace Listings</h2>

                        <div className="user-filters">
                            <input
                                type="text"
                                placeholder="Search listings..."
                                value={searchListing}
                                onChange={(e) => setSearchListing(e.target.value)}
                            />

                            <select
                                value={listingCategoryFilter}
                                onChange={(e) => setListingCategoryFilter(e.target.value)}
                            >
                                <option value="all">All Categories</option>
                                <option value="Instagram">Instagram</option>
                                <option value="TikTok">TikTok</option>
                                <option value="YouTube">YouTube</option>
                                <option value="Facebook">Facebook</option>
                                <option value="Website">Website</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        {listingsLoading ? (
                            <p>Loading listings...</p>
                        ) : (
                            <div className="admin-table-container">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Title</th>
                                            <th>Category</th>
                                            <th>Price</th>
                                            <th>Seller</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {listings
                                            .filter((listing) => {
                                                const search = searchListing.toLowerCase();

                                                const matchesSearch =
                                                    listing.title?.toLowerCase().includes(search);

                                                const matchesCategory =
                                                    listingCategoryFilter === "all" ||
                                                    listing.category === listingCategoryFilter;

                                                return matchesSearch && matchesCategory;
                                            })
                                            .map((listing) => (
                                                <tr key={listing._id}>
                                                    <td>{listing.title}</td>
                                                    <td>{listing.category}</td>
                                                    <td>₦{Number(listing.price).toLocaleString()}</td>
                                                    <td>
                                                        {listing.seller?.name || "Unknown"}
                                                        <br />
                                                        {listing.seller?.email || ""}
                                                    </td>
                                                    <td>{listing.status}</td>
                                                    <td>
                                                        <button
                                                            onClick={() =>
                                                                deleteMarketplaceListing(listing._id)
                                                            }
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}

                                        {listings.filter((listing) => {
                                            const search = searchListing.toLowerCase();

                                            return (
                                                listing.title?.toLowerCase().includes(search) &&
                                                (listingCategoryFilter === "all" ||
                                                    listing.category === listingCategoryFilter)
                                            );
                                        }).length === 0 && (
                                                <tr>
                                                    <td colSpan="6">No listings found.</td>
                                                </tr>
                                            )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default SuperAdminDashboard;
