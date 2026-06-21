import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminRoute from "./routes/AdminRoute"; 
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/admin/AdminDashboard";
import MyProfile from "./pages/MyProfile";
import MyOrders from "./pages/MyOrders";
import Feedback from "./pages/Feedback";
import { AuthProvider, useAuth } from "./context/AuthContext"; 
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import "./App.css";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  );
  return user ? children : <Navigate to="/login" />;
};

function AppContent() {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith("/admin") || location.pathname === "/admin-dashboard";

  return (
    <>
      {!isAdminPath && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<MyProfile />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/feedback" element={<Feedback />} />.
        <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
        <Route path="/wishlist" element={<PrivateRoute><Wishlist /></PrivateRoute>} />


        <Route 
          path="/admin-dashboard" 
          element={<AdminRoute><AdminDashboard /></AdminRoute>} 
        />
  
        <Route path="*" element={
          <div className="container my-5 text-center min-vh-100 d-flex flex-column justify-content-center">
            <h1 className="display-1 fw-bold text-muted">404</h1>
            <p className="lead">Oops! This page doesn't exist.</p>
            <button className="btn btn-primary rounded-pill px-4 mx-auto" onClick={() => window.location.href='/'}>
              Go Home
            </button>
          </div>
        } />
      </Routes>
      
      {!isAdminPath && <Footer />}
    </>
  );
}



export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <AppContent />
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}