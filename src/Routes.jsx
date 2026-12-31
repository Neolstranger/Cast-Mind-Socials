
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import CategoriesPage from "./CategoriesPage.jsx";
import PlatformPage from "./PlatformPage.jsx";
import About from "./About.jsx";
import Contact from "./Contact-us.jsx";
import Form from "./login.jsx";
import CreateListing from "./CreateListing.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Signup from "./Signup.jsx";
import AdminRoute from "./AdminRoutes.jsx";
import AdminDashboard from "./AdminDashboard.jsx";
import SuperAdminRoute from "./SuperAdminRoute.jsx";
import SuperAdminDashboard from "./SuperAdminDashboard.jsx";
import ListingDetails from "./ListingDetails";
import SellerDashboard from "./SellerDashboard.jsx";
import MyOrders from "./MyOrders";
import PaymentCallback from "./PaymentCallback";
import SessionTimeout from "./SessionTimeout";
import SellerRoute from "./SellerRoute.jsx";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";
import ResendVerification from "./pages/ResendVerification";

function AppRoutes({ darkMode, setDarkMode }) {
  return (
    <BrowserRouter>
      <SessionTimeout />
      <Routes>
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route path="/" element={<App />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route
          path="/platform/:platformName"
          element={<PlatformPage />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/login" element={<Form />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/resend-verification" element={<ResendVerification />} />
        <Route
          path="/superadmin-dashboard"
          element={
            <SuperAdminRoute>
              <SuperAdminDashboard />
            </SuperAdminRoute>
          }
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/listing/:listingId"
          element={<ListingDetails />}
        />
        <Route
          path="/listing"
          element={
            <ProtectedRoute>
              <CreateListing
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seller-dashboard"
          element={<SellerRoute><SellerDashboard /></SellerRoute>}
        />

        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <MyOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <MyOrders />
            </ProtectedRoute>
          }
        />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/payment/callback" element={<PaymentCallback />} />
      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;
