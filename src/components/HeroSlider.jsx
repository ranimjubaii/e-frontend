import { Link } from "react-router-dom";

export default function HeroSlider() {
  return (
  
    <div className="bg-dark text-white text-center py-5 position-relative overflow-hidden" style={{ minHeight: "500px" }}>
      
     
      <div className="position-absolute top-0 start-50 translate-middle bg-primary opacity-10 rounded-circle" 
           style={{ width: "600px", height: "600px", filter: "blur(100px)" }}></div>

      <div className="container position-relative py-5" style={{ zIndex: 1 }}>
        <div className="row justify-content-center">
          <div className="col-lg-8" data-aos="zoom-in">
            
          
            <div className="d-inline-flex align-items-center justify-content-center bg-white bg-opacity-10 border border-white border-opacity-25 rounded-5 p-4 mb-4 shadow-lg">
              <span className="display-4">📚</span>
            </div>

            <h1 className="display-1 fw-bolder mb-3 tracking-tighter">
              Book<span className="text-info">Nest</span>
            </h1>

            <p className="lead fs-4 text-white-50 mb-5 mx-auto" style={{ maxWidth: "600px" }}>
              Your sanctuary for stories. We bridge the gap between 
              classic literature and modern masterpieces.
            </p>

            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center align-items-center">
         
              <Link 
                to="/shop" 
                className="btn btn-light btn-lg px-5 py-3 rounded-pill fw-bold shadow-lg text-primary"
              >
                Start Exploring
              </Link>
              
            
              <Link 
                to="/contact" 
                className="btn btn-outline-light btn-lg px-5 py-3 rounded-pill fw-bold opacity-75"
              >
                Get in Touch
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}