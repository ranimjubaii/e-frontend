import { useWishlist } from "../context/WishlistContext"; 
import { useCart } from "../context/CartContext"; 
import { Link } from "react-router-dom";

export default function Wishlist() {
  const { wishlist, toggleWishlist, loading } = useWishlist(); 
  const { addToCart } = useCart();
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/110x160?text=No+Cover";
    
    // If it's already a full URL (like a placeholder), return as is
    if (imagePath.startsWith('http')) return imagePath;
    
    
    const cleanPath = imagePath.replace(/^\//, '');
    return `http://localhost:5000/uploads/${cleanPath}`;
  };

  if (loading) {
    return (
      <div className="container my-5 py-5 text-center">
        <div className="spinner-grow text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 fw-bold text-muted animate__animated animate__pulse animate__infinite">
          Gathering your favorites...
        </p>
      </div>
    );
  }

  return (
    <div className="container my-5 min-vh-100">
      {/* Header Section */}
      <div className="d-flex align-items-center justify-content-between mb-5">
        <div>
          <h2 className="fw-black m-0 display-6">My <span className="text-primary">Wishlist</span></h2>
          <p className="text-muted mb-0">Items you've saved for later</p>
        </div>
        <span className="badge rounded-pill bg-dark px-3 py-2 shadow-sm">
          {wishlist?.length || 0} {wishlist?.length === 1 ? 'Book' : 'Books'}
        </span>
      </div>

   
      {!wishlist || wishlist.length === 0 ? (
        <div className="text-center py-5 rounded-5 bg-white shadow-sm border border-light animate__animated animate__fadeIn">
          <div className="bg-light d-inline-flex align-items-center justify-content-center rounded-circle mb-4" style={{ width: '100px', height: '100px' }}>
            <i className="bi bi-heart-break text-primary opacity-50" style={{ fontSize: "2.5rem" }}></i>
          </div>
          <h4 className="fw-bold">Your wishlist is lonely</h4>
          <p className="text-muted mb-4 px-3">Start adding books that catch your eye while you browse the shop!</p>
          <Link to="/shop" className="btn btn-primary rounded-pill px-5 py-3 fw-black shadow-primary transition-all hover-lift text-uppercase">
            Start Exploring
          </Link>
        </div>
      ) : (
        
        <div className="row g-4 animate__animated animate__fadeIn">
          {wishlist.map((item) => (
            <div key={item.id} className="col-12">
              <div className="card border-0 shadow-sm rounded-5 overflow-hidden wishlist-card transition-all">
                <div className="card-body p-0">
                  <div className="row g-0 align-items-center">
                    
                    
                    <div className="col-md-2 col-4 p-3 p-md-4 text-center">
                      <div className="position-relative d-inline-block">
                        <img
                          src={getImageUrl(item.image)}
                          alt={item.title}
                          className="shadow-lg rounded-4 img-fluid wishlist-img"
                          style={{ 
                            width: "120px", 
                            height: "170px", 
                            objectFit: "cover",
                            transition: "transform 0.3s ease"
                          }}
                          onError={(e) => { e.target.src = "https://via.placeholder.com/110x160?text=No+Cover"; }}
                        />
                      </div>
                    </div>

                 
                    <div className="col-md-6 col-8 p-3 p-md-0">
                      <div className="pe-md-4">
                        <span className="badge bg-primary-subtle text-primary rounded-pill mb-2 px-3">
                          {item.category || "General"}
                        </span>
                        <h5 className="fw-black mb-1 text-truncate-2">{item.title}</h5>
                        <p className="text-muted small mb-2">
                          <i className="bi bi-person-fill me-1"></i>
                          {item.author || "Unknown Author"}
                        </p>
                        <h4 className="fw-bold text-dark mb-0">${Number(item.price).toFixed(2)}</h4>
                      </div>
                    </div>

                    <div className="col-md-4 p-4 bg-alice-blue d-flex flex-column gap-2">
                      <button 
                        className="btn btn-dark rounded-pill py-3 fw-bold shadow-sm d-flex align-items-center justify-content-center transition-all hover-lift"
                        onClick={() => addToCart(item)}
                      >
                        <i className="bi bi-cart-plus-fill me-2"></i> Move to Cart
                      </button>
                      
                      <button
                        className="btn btn-link text-danger text-decoration-none fw-bold small transition-all opacity-hover"
                        onClick={() => toggleWishlist(item)}
                      >
                        <i className="bi bi-trash3 me-2"></i> Remove from Nest
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    
      <style>{`
        .bg-alice-blue { background-color: #f8fbff; }
        .fw-black { font-weight: 900; }
        .wishlist-card { 
          background: #ffffff; 
          border: 1px solid rgba(0,0,0,0.03) !important;
        }
        .wishlist-card:hover .wishlist-img {
          transform: scale(1.05) rotate(-2deg);
        }
        .text-truncate-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;  
          overflow: hidden;
        }
        .opacity-hover:hover { opacity: 0.7; }
        .shadow-primary { box-shadow: 0 8px 24px rgba(13, 110, 253, 0.15); }
      `}</style>
    </div>
  );
}