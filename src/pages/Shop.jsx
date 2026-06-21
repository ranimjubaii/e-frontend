import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext"; 
import API from "../api/axios"; 
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showToast, setShowToast] = useState(false);

  const { hash } = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth(); 
  const isLoggedIn = !!user; 

  useEffect(() => {
    const initShop = async () => {
      try {
        const catRes = await API.get("/categories");
        setCategories(catRes.data);
        fetchProducts(); 
      } catch (err) {
        console.error("Initialization error:", err);
        setLoading(false);
      }
    };
    initShop();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== "All") params.append("category", category);
      if (search) params.append("search", search);

      const res = await API.get(`/products?${params.toString()}`);
      setProducts(res.data);
    } catch (err) {
      console.error("Fetch products error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 300); 
    return () => clearTimeout(delayDebounceFn);
  }, [category, search]);

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [hash]);

  const handleAuthAction = (actionFn) => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    actionFn();
  };

  const handleAddBundle = () => {
    handleAuthAction(() => {
      const bundleItem = {
        id: "bundle-hoover-set",
        name: "The Hoover Collection (Bundle)",
        price: 22.00,
        image: "hoover.jpg", 
        qty: 1
      };
      addToCart(bundleItem);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    });
  };

  if (loading && products.length === 0) {
    return (
      <div className="container text-center my-5 p-5">
        <div className="spinner-border text-primary mb-3" style={{ width: '3rem', height: '3rem' }}></div>
        <h3 className="fw-bold">Curating your library...</h3>
      </div>
    );
  }

  return (
    <div className="container-fluid px-lg-5 my-5 min-vh-100 position-relative">
      
  
      {showToast && (
        <div className="position-fixed bottom-0 start-50 translate-middle-x mb-4 z-3">
          <div className="alert bg-dark text-white border-0 shadow-lg rounded-pill py-3 px-4 d-flex align-items-center">
            <i className="bi bi-check-circle-fill text-info me-2 fs-5"></i>
            <span className="fw-bold">Bundle added to your Nest!</span>
          </div>
        </div>
      )}

      <div className="row">
    
        <div className="col-12 col-md-3 mb-4">
          <div className="p-4 bg-white rounded-5 shadow-lg border-0 sticky-top" style={{ top: '100px' }}>
            <div className="d-flex align-items-center mb-4">
              <div className="p-2 bg-primary bg-opacity-10 rounded-3 me-2">
                <i className="bi bi-sliders2-vertical text-primary fs-5"></i>
              </div>
              <h5 className="fw-black m-0">Filters</h5>
            </div>
            
            <div className="mb-4">
               <SearchBar search={search} setSearch={setSearch} />
            </div>

            <p className="text-uppercase text-muted fw-bold mb-3" style={{ fontSize: "0.65rem", letterSpacing: "1.5px" }}>
              Explore Genres
            </p>

            <div className="d-grid gap-2">
              <button
                className={`btn text-start py-2 px-3 rounded-4 transition-all border-0 ${category === "All" ? "bg-primary text-white shadow-primary" : "btn-light opacity-75"}`}
                onClick={() => setCategory("All")}
              >
                <span className="small fw-bold">All Collections</span>
              </button>

              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`btn text-start d-flex justify-content-between align-items-center py-2 px-3 rounded-4 transition-all border-0 ${category === cat.name ? "bg-primary text-white shadow-primary" : "btn-light opacity-75"}`}
                  onClick={() => setCategory(cat.name)}
                >
                  <span className="small fw-bold">{cat.name}</span>
                  <i className={`bi bi-chevron-right small ${category === cat.name ? "text-white" : "text-muted"}`}></i>
                </button>
              ))}
            </div>
          </div>
        </div>


        <div className="col-12 col-md-9 px-lg-4">
          <div 
            id="special-hoover-deal" 
            className="card border-0 rounded-5 text-white p-4 p-md-5 mb-5 shadow-2xl overflow-hidden position-relative"
            style={{ 
              background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
              minHeight: '300px'
            }}
          >
       
            <div className="position-absolute top-0 end-0 p-5 opacity-25">
               <i className="bi bi-stars display-1"></i>
            </div>

            <div className="row align-items-center position-relative z-1">
              <div className="col-lg-8">
                <div className="d-inline-block px-3 py-1 rounded-pill bg-warning text-dark fw-bold mb-3 small shadow-sm">
                  LIMITED TIME BUNDLE
                </div>
                <h2 className="display-5 fw-black mb-2">The Hoover Collection</h2>
                <p className="fs-5 opacity-75 mb-4 text-white">Unlock the most emotional best-sellers for a fraction of the cost.</p>
                
                <div className="d-flex align-items-center gap-3 mb-4">
                  <span className="display-5 fw-black text-info">$22.00</span>
                  <span className="fs-4 text-white-50 text-decoration-line-through">$30.00</span>
                </div>
                
                <button 
                  className="btn btn-info btn-lg px-5 rounded-pill fw-black shadow-lg hover-lift" 
                  onClick={handleAddBundle}
                  style={{ color: '#0a192f' }}
                >
                  Add Entire Set to Cart
                </button>
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-end mb-4 border-bottom pb-3">
             <div>
               <h3 className="fw-black m-0 mb-1">Browsing: <span className="text-primary">{category}</span></h3>
               <p className="text-muted m-0 small">{products.length} books waiting for you</p>
             </div>
             {loading && <div className="spinner-grow text-primary" style={{ width: '1.5rem', height: '1.5rem' }}></div>}
          </div>

       
          <div className="row g-4">
            {products.length > 0 ? (
              products.map((book) => (
                <div key={book.id} className="col-12 col-sm-6 col-lg-4 animate__animated animate__fadeIn">
                  <ProductCard 
                    product={book} 
                    onAdd={() => handleAuthAction(() => addToCart(book))} 
                  />
                </div>
              ))
            ) : (
              <div className="text-center py-5 w-100">
                <div className="p-5 bg-light rounded-5 border-dashed">
                  <i className="bi bi-journal-x text-muted display-1 opacity-25"></i>
                  <h4 className="text-muted mt-3 fw-bold">Selection not found</h4>
                  <p className="text-muted">Try adjusting your filters or search terms.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}