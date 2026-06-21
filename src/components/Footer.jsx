import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="text-white mt-5" style={{ background: "linear-gradient(to bottom, #020c1b, #010811)", borderTop: "1px solid rgba(0, 212, 255, 0.2)" }}>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h3 className="fw-black mb-3">
              Book<span style={{ color: "#00d4ff" }}>Nest</span>
            </h3>
            <p className="text-white-50 mb-4">
              Your ultimate sanctuary for literary discovery. We curate stories that inspire, educate, and transform.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-white-50 fs-5 transition-all hover-primary"><FaInstagram /></a>
              <a href="#" className="text-white-50 fs-5 transition-all hover-primary"><FaFacebook /></a>
              <a href="#" className="text-white-50 fs-5 transition-all hover-primary"><FaTwitter /></a>
            </div>
          </div>

         
          <div className="col-lg-2 col-md-6">
            <h6 className="text-uppercase fw-bold mb-4" style={{ color: "#00d4ff", fontSize: '0.8rem' }}>Navigation</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-white-50 text-decoration-none">Home</Link></li>
              <li className="mb-2"><Link to="/shop" className="text-white-50 text-decoration-none">Shop</Link></li>
              <li className="mb-2"><Link to="/contact" className="text-white-50 text-decoration-none">Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="text-uppercase fw-bold mb-4" style={{ color: "#00d4ff", fontSize: '0.8rem' }}>Get in Touch</h6>
            <p className="text-white-50 small mb-2"><FaMapMarkerAlt className="me-2" /> Beirut, Lebanon</p>
            <p className="text-white-50 small mb-0"><FaEnvelope className="me-2" /> support@booknest.com</p>
          </div>
           </div>
        <div className="text-center mt-5 pt-4 border-top border-white border-opacity-10">
          <p className="text-white-50 small mb-0">
            © 2026 <span className="fw-bold text-white">BookNest</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}