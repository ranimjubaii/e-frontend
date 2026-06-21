import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await API.post("/auth/login", { email, password });
      const user = res.data.user;
      const token = res.data.token;
      
      if (!user || !user.role) {
        throw new Error("User role not found in server response");
      }

      const userRole = user.role.toLowerCase();
      login(res.data);
      if (userRole === "admin") {      
        navigate("/admin-dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }

    } catch (err) {
      console.error("Login Error Details:", err);
      const errorMsg = err.response?.data?.message || "Invalid credentials!";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card border-0 shadow-lg rounded-5 p-5" style={{ maxWidth: "420px", width: "100%" }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">Welcome Back</h2>
          <p className="text-muted small">Access your BookNest account</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="small fw-bold ms-2">Email Address</label>
            <input 
              type="email" 
              className="form-control rounded-pill py-2 px-3 border-0 shadow-sm" 
              placeholder="admin@booknest.com" 
              required 
              onChange={(e) => setEmail(e.target.value)} 
              value={email}
            />
          </div>

          <div className="mb-4">
            <label className="small fw-bold ms-2">Password</label>
            <input 
              type="password" 
              className="form-control rounded-pill py-2 px-3 border-0 shadow-sm" 
              placeholder="••••••••" 
              required 
              onChange={(e) => setPassword(e.target.value)} 
              value={password}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="btn btn-dark w-100 rounded-pill fw-bold py-2 shadow-sm"
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm me-2"></span>
            ) : null}
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="small text-muted mb-0">
            New here? <Link to="/register" className="text-primary fw-bold text-decoration-none">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}