import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios"; 
import HeroSlider from "../components/HeroSlider";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import Newsletter from "../components/Newsletter";
import AboutSection from "../components/AboutSection";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeIndex, setActiveIndex] = useState(0);
  const itemsPerPage = 3;

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const fetchHomeData = async () => {
      try {
        const [prodRes, catRes, testRes] = await Promise.allSettled([
          API.get("/products"), 
          API.get("/categories"),
          API.get("/testimonials") 
        ]);

        if (prodRes.status === "fulfilled") {
          const allProducts = prodRes.value.data;
          setFeatured(allProducts.slice(0, 4));
          const best = allProducts.filter((b) => b.isBestSeller === 1 || b.isBestSeller === true || b.price > 18);
          setBestSellers(best.slice(0, 4));
        }

        if (catRes.status === "fulfilled") {
          setCategories(catRes.value.data);
        }

      
        if (testRes.status === "fulfilled" && testRes.value.data.length > 0) {
          setReviews(testRes.value.data);
        } else {
        
          setReviews([
            { id: 1, name: "Ahmad", feedback: "Amazing collection! The checkout process was very smooth." },
            { id: 2, name: "Melani", feedback: "Found all my university textbooks here at a great price." },
            { id: 3, name: "Ranim", feedback: "The clean UI makes it so easy to browse categories." }
          ]);
        }

        setLoading(false);
      } catch (err) {
        console.error("Home Page Fetch Error:", err);
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const totalPages = Math.ceil(reviews.length / itemsPerPage);
  const currentTestimonials = reviews.slice(
    activeIndex * itemsPerPage,
    (activeIndex + 1) * itemsPerPage
  );

 
  const cardContainerStyle = {
    backgroundColor: "#f0f8ff", 
    borderRadius: "20px",
    padding: "15px",
    boxShadow: "0 10px 30px rgba(240, 248, 255, 0.8)", 
    transition: "transform 0.3s ease"
  };

  if (loading) {
    return (
      <div className="container vh-100 d-flex flex-column align-items-center justify-content-center">
        <div className="spinner-grow text-primary mb-3" style={{width: '3rem', height: '3rem'}} role="status"></div>
        <h4 className="fw-bold text-secondary">Dusting off the shelves...</h4>
      </div>
    );
  }

  return (
    <div className="bg-light-glow overflow-hidden">
      <HeroSlider />
      
      
<div className="container py-5 mt-4" data-aos="fade-up">
  <div className="text-center mb-5">
      <h6 className="text-primary fw-bold text-uppercase ls-wide mb-2">Library</h6>
      <h2 className="fw-black display-6 mb-3">Browse by Genre</h2>
      <div className="mx-auto neon-line"></div>
  </div>

  <div className="row g-4 justify-content-center">
   
    {categories.slice(0, 3).map((cat) => (
      <div key={cat.id} className="col-12 col-md-6 col-lg-3">
        <div className="hover-lift-sm h-100">
          <CategoryCard name={cat.name} />
        </div>
      </div>
    ))}

    
    <div className="col-12 col-md-6 col-lg-3">
      <Link to="/shop" className="text-decoration-none h-100">
        <div 
          className="p-2 rounded-5 h-100 shadow-sm border-0" 
          style={{ backgroundColor: '#f0f8ff', border: '1px solid rgba(67, 97, 238, 0.1)' }}
        >
          <div 
            className="card h-100 border-0 shadow-sm rounded-5 text-center p-4 transition-all bg-white bg-opacity-75 d-flex flex-column align-items-center justify-content-center" 
            style={{ backdropFilter: 'blur(10px)', border: '2px dashed #4361ee33' }}
          >
            <div 
              className="bg-primary text-white rounded-circle mb-3 d-flex align-items-center justify-content-center shadow" 
              style={{ width: '50px', height: '50px' }}
            >
              <i className="bi bi-arrow-right fs-4"></i>
            </div>
            <h6 className="fw-bold text-primary mb-0">See More</h6>
            <small className="text-muted mt-1">Explore All Genres</small>
          </div>
        </div>
      </Link>
    </div>
  </div>
</div>
   
      <div className="container py-5" data-aos="fade-right">
        <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
                <h2 className="fw-black mb-0">Curated Collections</h2>
                <p className="text-muted mb-0">Expertly picked for your next journey</p>
            </div>
            <Link to="/shop" className="btn btn-outline-primary rounded-pill px-4 fw-bold transition-all">Explore All</Link>
        </div>
        <div className="row g-4">
          {featured.map((book) => (
            <div key={book.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div style={cardContainerStyle} className="hover-lift h-100">
                <ProductCard product={book} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <AboutSection /> 

      
      <div className="container my-5 py-5" data-aos="fade-up">
        <div 
          className="position-relative overflow-hidden rounded-5 shadow-lg p-5" 
          style={{ 
            minHeight: '450px',
            background: 'linear-gradient(135deg, #0a192f 0%, #1e3a8a 100%)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          <div style={{
            position: 'absolute', top: '-10%', right: '-5%', width: '500px', height: '500px',
            background: 'radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%)',
            filter: 'blur(90px)', zIndex: 1
          }}></div>

          <div className="row align-items-center position-relative z-2 h-100">
            <div className="col-lg-7 text-center text-lg-start">
              <div 
                className="d-inline-block px-4 py-2 rounded-pill fw-bold mb-4 shadow-sm"
                style={{ 
                  background: '#ffffff', 
                  color: '#0a192f',
                  fontSize: '0.8rem',
                  letterSpacing: '1.5px'
                }}
              >
                <i className="bi bi-bookmark-star-fill me-2"></i> EXCLUSIVE WEEKEND DEAL
              </div>
              
              <h2 className="display-3 fw-black mb-3 text-white lh-1" style={{ letterSpacing: '-1.5px' }}>
                Discover Your <br/>
                <span style={{ color: '#00d4ff', textShadow: '0 0 20px rgba(0, 212, 255, 0.5)' }}>
                  Next Adventure
                </span>
              </h2>
              
              <p className="lead mb-5 text-white fw-medium" style={{ maxWidth: '520px', fontSize: '1.25rem', lineHeight: '1.6' }}>
                Turn the page to a new world. Grab your favorites today and enjoy 
                <span className="text-info fw-bold mx-2" style={{ textDecoration: 'underline' }}>50% OFF</span> 
                storewide!
              </p>        

              <Link 
                to="/shop" 
                className="btn btn-lg px-5 py-3 rounded-pill fw-black shadow-lg border-0"
                style={{ 
                  backgroundColor: '#00d4ff', 
                  color: '#0a192f', 
                  transition: 'all 0.3s ease-in-out'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px) scale(1.03)';
                  e.currentTarget.style.backgroundColor = '#ffffff';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.backgroundColor = '#00d4ff';
                }}
              >
                Explore the Collection
              </Link>
            </div>

            <div className="col-lg-5 d-none d-lg-block text-center">
              <div 
                className="d-inline-flex align-items-center justify-content-center rounded-circle"
                style={{ 
                  width: '240px', height: '240px', 
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  animation: 'float-slow 6s ease-in-out infinite'
                }}
              >
                <i className="bi bi-book display-1 text-white shadow-glow"></i>
                
                <style>{`
                  @keyframes float-slow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-30px); }
                  }
                  .shadow-glow {
                    filter: drop-shadow(0 0 25px rgba(0, 212, 255, 0.6));
                  }
                `}</style>
              </div>
            </div>
          </div>
        </div>
      </div>

    
      <div className="container py-5" data-aos="fade-up">
        <div className="text-center mb-5">
            <h2 className="fw-black display-6">Trending Now</h2>
            <p className="text-muted">Most loved by the BookNest community</p>
        </div>
        <div className="row g-4">
          {bestSellers.map((book) => (
            <div key={book.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <div style={cardContainerStyle} className="hover-lift h-100">
                <ProductCard product={book} />
              </div>
            </div>
          ))}
        </div>
      </div>

    
      {reviews.length > 0 && (
        <div 
          className="w-100 py-5" 
          style={{ 
            backgroundColor: '#f0f7ff', 
            borderTop: '1px solid rgba(67, 97, 238, 0.1)',
            borderBottom: '1px solid rgba(67, 97, 238, 0.1)'
          }} 
          data-aos="fade-up"
        >
          <div className="container py-5">
            <div className="text-center mb-5">
              <span 
                className="badge rounded-pill mb-3 px-3 py-2 shadow-sm" 
                style={{ backgroundColor: '#ffffff', color: '#4361ee', border: '1px solid #e0efff' }}
              >
                READER STORIES
              </span>
              <h2 className="display-4 fw-black text-dark" style={{ letterSpacing: '-1px' }}>
                Voices of the <span className="text-primary">Nest</span>
              </h2>
              <p className="text-muted fw-medium">Join thousands of readers in Beirut and beyond.</p>
            </div>

            <div className="row g-4 justify-content-center">
              {currentTestimonials.map((t) => (
                <div key={t.id} className="col-12 col-md-6 col-lg-4">
                  <div 
                    className="card h-100 p-4 border-0 shadow-lg rounded-5 bg-white" 
                    style={{ transition: 'all 0.3s ease' }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <div className="text-warning mb-3">
                      {[...Array(5)].map((_, i) => <i key={i} className="bi bi-star-fill me-1"></i>)}
                    </div>
                    
                    <p className="text-dark opacity-75 fw-medium fs-5 mb-4" style={{ fontStyle: 'italic' }}>
                      "{t.feedback}" 
                    </p>

                    <div className="d-flex align-items-center mt-auto pt-3 border-top">
                      <div 
                        className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold me-3 shadow-sm" 
                        style={{ 
                          width: '55px', 
                          height: '55px', 
                          background: 'linear-gradient(135deg, #4361ee 0%, #00d4ff 100%)', 
                          fontSize: '1.2rem'
                        }}
                      >
                        {t.name?.charAt(0)}
                      </div>
                      <div>
                        <h6 className="fw-bold mb-0 text-dark">{t.name}</h6>
                        <div className="d-flex align-items-center">
                          <i className="bi bi-patch-check-fill text-primary me-1" style={{ fontSize: '0.8rem' }}></i>
                          <small className="text-primary fw-bold" style={{ fontSize: '0.75rem' }}>Verified Reader</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-center mt-5">
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className="border-0 mx-1 shadow-sm"
                  style={{
                    width: activeIndex === index ? '40px' : '12px',
                    height: '12px',
                    borderRadius: '6px',
                    backgroundColor: activeIndex === index ? '#00d4ff' : '#cbd5e0',
                    boxShadow: activeIndex === index ? '0 0 15px rgba(0, 212, 255, 0.6)' : 'none',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <Newsletter />
    </div>
  );
}