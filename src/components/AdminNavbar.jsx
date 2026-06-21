import { useNavigate, Link } from "react-router-dom";

export default function AdminNavbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold text-primary" to="/admin-dashboard">
          BookNest <span className="text-white small fw-light">| Admin</span>
        </Link>
        
        
        <div className="ms-auto d-flex align-items-center">
          <span className="text-light me-3 small">Welcome, {user?.name}</span>
          <Link to="/" className="btn btn-outline-info btn-sm me-2 rounded-pill">
            View Website
          </Link>
          <button onClick={handleLogout} className="btn btn-danger btn-sm rounded-pill px-3">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}