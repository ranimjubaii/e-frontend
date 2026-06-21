// components/AboutSection.jsx
export default function AboutSection() {
  const aliceBlue = "#F0F8FF";
  const electricBlue = "#4361ee";
  const deepBlue = "#003366";

  return (
    <div id="about-section" className="container-fluid py-5 overflow-hidden" style={{ backgroundColor: aliceBlue }}>
      <div className="container py-4"> {/* Reduced padding slightly */}
        <div className="row align-items-center g-5">
          
        
          <div className="col-lg-6 position-relative" data-aos="zoom-in-right">
            <div className="position-absolute top-50 start-50 translate-middle rounded-circle bg-white opacity-50" 
                 style={{ width: '400px', height: '400px', filter: 'blur(80px)', zIndex: 0 }}></div>
            
            <div className="position-relative z-1">
              <img 
                src="full.jpg" 
                alt="Library Atmosphere" 
                className="img-fluid rounded-5 shadow-2xl main-about-img"
                style={{ minHeight: '450px', objectFit: 'cover', border: '6px solid white' }}
              />
       
              <div className="position-absolute top-0 start-0 bg-white p-2 px-3 shadow-lg rounded-4 m-4 animate-float border-bottom border-primary border-4 d-none d-md-block">
                <div className="d-flex align-items-center">
                  <div className="bg-primary-subtle text-primary p-2 rounded-3 me-2">
                    <i className="bi bi-people-fill fs-5"></i>
                  </div>
                  <div>
                    <h6 className="fw-black mb-0 text-dark">50k+</h6>
                    <p style={{ fontSize: '0.75rem' }} className="text-muted mb-0">Happy Readers</p>
                  </div>
                </div>
              </div>

          
              <div className="position-absolute bottom-0 end-0 bg-white p-2 px-3 shadow-lg rounded-4 m-4 animate-float-delayed border-top border-warning border-4 d-none d-md-block">
                <div className="d-flex align-items-center">
                  <div className="bg-warning-subtle text-warning p-2 rounded-3 me-2">
                    <i className="bi bi-star-fill fs-5"></i>
                  </div>
                  <div>
                    <h6 className="fw-black mb-0 text-dark">4.9/5</h6>
                    <p style={{ fontSize: '0.75rem' }} className="text-muted mb-0">Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>


          <div className="col-lg-6" data-aos="fade-left">
            <div className="ps-lg-5">
              <div className="d-inline-block bg-white text-primary px-3 py-1 rounded-pill mb-3 border border-primary-subtle shadow-sm" style={{ fontSize: '0.8rem', fontWeight: '800' }}>
                <i className="bi bi-bookmark-heart-fill me-2"></i> Est. 2024
              </div>
              
    
              <h2 className="display-5 fw-black mb-3 lh-sm" style={{ color: deepBlue }}>
                Where Every Page <br />
                <span className="text-gradient">Feels Like Home</span>
              </h2>
              
         
              <p className="text-secondary mb-4 fw-medium" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                BookNest isn't just a shop; it's a sanctuary for stories. We bridge the gap between 
                classic literature and modern masterpieces, curated specifically for your journey.
              </p>
              
              <div className="row g-3"> {/* Smaller gap between cards */}
                <div className="col-sm-6">
                  <div className="p-3 bg-white rounded-5 shadow-sm hover-up border-0 h-100">
                    <div className="bg-primary text-white p-2 px-3 rounded-4 d-inline-block mb-2 shadow-sm">
                      <i className="bi bi-shield-check fs-5"></i>
                    </div>
                    <h6 className="fw-bold mb-1">Curated Selection</h6>
                    <p className="text-muted" style={{ fontSize: '0.85rem' }}>Hand-picked titles by expert librarians.</p>
                  </div>
                </div>
                
                <div className="col-sm-6">
                  <div className="p-3 bg-white rounded-5 shadow-sm hover-up border-0 h-100">
                    <div className="bg-info text-white p-2 px-3 rounded-4 d-inline-block mb-2 shadow-sm">
                      <i className="bi bi-truck fs-5"></i>
                    </div>
                    <h6 className="fw-bold mb-1">Express Delivery</h6>
                    <p className="text-muted" style={{ fontSize: '0.85rem' }}>Eco-friendly shipping within 48 hours.</p>
                  </div>
                </div>
              </div>

          
              <div className="mt-4 p-4 rounded-5 mission-glass border border-white position-relative overflow-hidden">
                <div className="position-relative z-1">
                  <h6 className="text-uppercase fw-black text-primary ls-2 mb-2" style={{ fontSize: '0.7rem' }}>Our Mission</h6>
                  <p className="mb-0 text-dark fw-medium italic lh-base" style={{ fontSize: '1.1rem' }}>
                    "To inspire reading habits and provide quality books worldwide. 
                    We believe that a more well-read world is a better world."
                  </p>
                </div>
                <i className="bi bi-quote position-absolute bottom-0 end-0 text-primary opacity-10 display-3 translate-middle-y me-2"></i>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}