import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaUser, FaShoppingBag, FaSignOutAlt, FaBookOpen, FaHeart } from "react-icons/fa";

export default function ClientNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top py-3">
      <div className="container">
        {/* Brand Identity */}
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          <FaBookOpen size={24} />
          <span style={{ letterSpacing: '1px' }}>BookNest</span>
        </Link>
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#clientNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="clientNavbar">
          {/* Main Navigation Links */}
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link px-3 fw-medium" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3 fw-medium" to="/shop">Shop</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3 fw-medium" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3 fw-medium" to="/contact">Contact</Link>
            </li>
          </ul>

    
          <div className="d-flex align-items-center gap-3">
            <Link to="/wishlist" className="text-white position-relative text-decoration-none">
              <FaHeart size={20} />
            </Link>
            
            <Link to="/orders" className="text-white position-relative text-decoration-none">
              <FaShoppingBag size={20} />
            </Link>

            <div className="dropdown">
              <button 
                className="btn btn-outline-light rounded-pill px-3 d-flex align-items-center gap-2 dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
              >
                <FaUser size={14} />
                <span className="small">{user?.name || "Account"}</span>
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2 p-2 rounded-3">
                <li>
                  <Link className="dropdown-item rounded-2" to="/profile">My Profile</Link>
                </li>
                <li>
                  <Link className="dropdown-item rounded-2" to="/orders">Order History</Link>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button onClick={handleLogout} className="dropdown-item text-danger rounded-2 d-flex align-items-center gap-2">
                    <FaSignOutAlt size={14} /> Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}