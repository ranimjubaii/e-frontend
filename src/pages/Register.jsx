import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";

export default function Register() {
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    password: "",
    phone: "",     // ADDED
    address: ""    // ADDED
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/auth/register", formData);
      alert("Account created! Welcome to the Nest.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5 d-flex justify-content-center align-items-center min-vh-100">
      <div className="card border-0 shadow-lg rounded-5 p-4 p-md-5" style={{ maxWidth: "550px", width: "100%" }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold m-0">Join BookNest</h2>
          <p className="text-muted small">Create an account to start your reading journey</p>
        </div>

        <form onSubmit={handleRegister}>
          <div className="row">
            <div className="col-12 mb-3">
              <label className="form-label small fw-bold ps-2">Full Name</label>
              <input 
                className="form-control rounded-pill py-2 px-3 border-0 bg-light" 
                placeholder="John Doe" 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label small fw-bold ps-2">Email Address</label>
              <input 
                className="form-control rounded-pill py-2 px-3 border-0 bg-light" 
                placeholder="name@example.com" 
                type="email"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label small fw-bold ps-2">Phone Number</label>
              <input 
                className="form-control rounded-pill py-2 px-3 border-0 bg-light" 
                placeholder="+961 00 000 000" 
                type="tel"
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>

            <div className="col-12 mb-3">
              <label className="form-label small fw-bold ps-2">Shipping Address</label>
              <textarea 
                className="form-control rounded-4 py-2 px-3 border-0 bg-light" 
                placeholder="Street name, Building, City..." 
                rows="2"
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                required
              ></textarea>
            </div>

            <div className="col-12 mb-4">
              <label className="form-label small fw-bold ps-2">Password</label>
              <input 
                className="form-control rounded-pill py-2 px-3 border-0 bg-light" 
                type="password" 
                placeholder="••••••••" 
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>
          </div>

          <button disabled={loading} className="btn btn-primary w-100 py-2 rounded-pill fw-bold shadow-sm">
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="small text-muted mb-0">
            Already have an account? <Link to="/login" className="text-primary fw-bold text-decoration-none">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}