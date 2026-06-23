import { useState } from "react"; 
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { user } = useAuth(); 
  const [showMessage, setShowMessage] = useState(false);
  const navigate = useNavigate();

  const deepBlue = "#003366";
  const electricBlue = "#4361ee"; 
  const aliceBlue = "#F0F8FF"; // The requested background
  const isLoggedIn = !!user;

  const isFavorite = wishlist?.some((item) => item.id === product.id);
  const isSoldOut = (product.stock || 0) <= 0;
  const currentPrice = parseFloat(product.price || 0);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://placehold.co/200x300?text=No+Cover";
    if (imagePath.startsWith('http')) return imagePath;
    let cleanPath = imagePath.replace(/^\/+/, "");
    if (!cleanPath.startsWith("uploads/")) {
      cleanPath = `uploads/${cleanPath}`;
    }
    return `https://e-backend-cydl.onrender.com/${cleanPath}`;
  };

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      alert("Please login to start shopping at BookNest!");
      navigate("/login");
      return;
    }
    if (!isSoldOut) {
      addToCart(product);
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 2000);
    }
  };

  return (
    <div 
      className={`card h-100 border-0 rounded-5 premium-card position-relative overflow-hidden ${isSoldOut ? 'opacity-75' : ''}`}
      style={{ backgroundColor: aliceBlue }} // Added Alice Blue here
      data-aos="fade-up"
    >
      {/* Success Badge */}
      {showMessage && (
        <div className="position-absolute top-0 start-50 translate-middle-x mt-3 z-3 w-75 animate-pop">
          <div className="alert alert-success py-2 px-3 rounded-pill shadow-lg d-flex align-items-center justify-content-center small fw-bold border-0 text-white glow-green">
             <i className="bi bi-cart-check-fill me-2"></i> Added!
          </div>
        </div>
      )}
      <div className="bg-white m-3 rounded-4 p-4 d-flex align-items-center justify-content-center position-relative shadow-sm" style={{ height: "240px" }}>
        {isSoldOut && (
          <span className="badge bg-dark position-absolute top-50 start-50 translate-middle z-2 px-3 py-2 rounded-pill">
            SOLD OUT
          </span>
        )}
        <img
          src={getImageUrl(product.image)}
          className={`product-img ${isSoldOut ? 'grayscale' : ''}`}
          alt={product.name} 
          style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
          onError={(e) => { e.target.src = "https://placehold.co/200x300?text=Image+Not+Found"; }}
        />
      </div>

      <div className="card-body d-flex flex-column px-4 pb-4 pt-1">
        <h6 className="fw-black mb-1 text-truncate book-title" style={{ color: deepBlue }}>
          {product.name}
        </h6>
        
        <p className="text-muted small mb-3 text-truncate-2">
          {product.description || "No description available."}
        </p>

        <div className="mt-auto d-flex justify-content-between align-items-center mb-3">
          <span className="fw-black fs-4" style={{ color: electricBlue }}>
            ${currentPrice.toFixed(2)}
          </span>
          <span className="badge bg-white text-primary rounded-pill border border-light-subtle small fw-bold">Brand New</span>
        </div>

        <div className="d-flex gap-2">
          <button 
            className="btn btn-glow-primary w-100 py-2 rounded-pill fw-bold" 
            style={{ backgroundColor: isSoldOut ? "#6c757d" : electricBlue }}
            onClick={handleAddToCart} 
            disabled={isSoldOut}
          >
            {isSoldOut ? "Restocking..." : "Buy Now"}
          </button>
          
          <button 
            className={`btn fav-btn ${isFavorite ? 'active' : ''} rounded-circle d-flex align-items-center justify-content-center bg-white`}
            onClick={() => isLoggedIn ? toggleWishlist(product) : navigate("/login")}
          >
            <i className={`bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
}