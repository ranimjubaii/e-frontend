import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaSignOutAlt,
  FaClipboardList,
  FaCommentDots, // Added for Feedback
} from "react-icons/fa";
import { HashLink } from "react-router-hash-link";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark px-4 py-3 sticky-top"
      style={{
        backdropFilter: "blur(18px)",
        background:
          "linear-gradient(90deg, #0f172a 0%, #172554 45%, #312e81 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 6px 35px rgba(37,99,235,0.18)",
      }}
    >
      <div className="container-fluid">

        <Link
          className="navbar-brand fw-bold fs-2 d-flex align-items-center"
          to="/"
          style={{
            letterSpacing: "1px",
            transition: "0.3s ease",
          }}
        >
          <span
            className="me-2"
            style={{
              filter: "drop-shadow(0 0 12px rgba(96,165,250,0.7))",
            }}
          >
            📚
          </span>

          <span
            style={{
              background:
                "linear-gradient(to right, #ffffff, #60a5fa, #818cf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 18px rgba(96,165,250,0.25)",
            }}
          >
            BookNest
          </span>
        </Link>


        <button
          className="navbar-toggler border-0 shadow-none"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-3">
            {/* HOME */}
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link fw-semibold px-3 ${
                    isActive ? "text-primary" : "text-light"
                  }`
                }
                to="/"
                style={{
                  transition: "0.3s ease",
                  fontSize: "15px",
                  letterSpacing: "0.4px",
                }}
              >
                Home
              </NavLink>
            </li>

    
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link fw-semibold px-3 ${
                    isActive ? "text-primary" : "text-light"
                  }`
                }
                to="/shop"
                style={{
                  transition: "0.3s ease",
                  fontSize: "15px",
                  letterSpacing: "0.4px",
                }}
              >
                Shop
              </NavLink>
            </li>

    
            <li className="nav-item">
              <HashLink
                smooth
                className="nav-link fw-semibold px-3 text-light"
                to="/#about-section"
                style={{
                  transition: "0.3s ease",
                  fontSize: "15px",
                  letterSpacing: "0.4px",
                }}
              >
                About
              </HashLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link fw-semibold px-3 ${
                    isActive ? "text-primary" : "text-light"
                  }`
                }
                to="/contact"
                style={{
                  transition: "0.3s ease",
                  fontSize: "15px",
                  letterSpacing: "0.4px",
                }}
              >
                Contact
              </NavLink>
            </li>

       
            {user && (
              <>
                <div
                  className="vr d-none d-lg-block mx-2"
                  style={{
                    height: "28px",
                    color: "rgba(255,255,255,0.15)",
                  }}
                ></div>

                <li className="nav-item position-relative">
                  <NavLink
                    className="nav-link fs-5 px-2 text-light"
                    to="/wishlist"
                    style={{
                      transition: "0.3s ease",
                    }}
                  >
                    <FaHeart
                      style={{
                        filter:
                          "drop-shadow(0 0 10px rgba(236,72,153,0.55))",
                      }}
                    />

                    {wishlist.length > 0 && (
                      <span
                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                        style={{
                          fontSize: "10px",
                          boxShadow: "0 0 12px rgba(255,0,85,0.6)",
                        }}
                      >
                        {wishlist.length}
                      </span>
                    )}
                  </NavLink>
                </li>

                {/* CART */}
                <li className="nav-item position-relative">
                  <NavLink
                    className="nav-link fs-5 px-2 text-light"
                    to="/cart"
                    style={{
                      transition: "0.3s ease",
                    }}
                  >
                    <FaShoppingCart
                      style={{
                        filter:
                          "drop-shadow(0 0 10px rgba(99,102,241,0.55))",
                      }}
                    />

                    {cart.length > 0 && (
                      <span
                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary"
                        style={{
                          fontSize: "10px",
                          boxShadow: "0 0 12px rgba(99,102,241,0.65)",
                        }}
                      >
                        {cart.length}
                      </span>
                    )}
                  </NavLink>
                </li>
              </>
            )}

            <div
              className="vr d-none d-lg-block mx-2"
              style={{
                height: "28px",
                color: "rgba(255,255,255,0.15)",
              }}
            ></div>
            <li className="nav-item ms-lg-2">
              {!user ? (
                <NavLink className="nav-link p-0" to="/login">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: "44px",
                      height: "44px",
                      background:
                        "linear-gradient(135deg, #2563eb, #4f46e5)",
                      boxShadow:
                        "0 0 20px rgba(99,102,241,0.45)",
                      border: "2px solid rgba(255,255,255,0.12)",
                      transition: "0.3s ease",
                    }}
                  >
                    <FaUser className="text-white fs-6" />
                  </div>
                </NavLink>
              ) : (
                <div className="dropdown">
                  <button
                    className="btn p-0 border-0 d-flex align-items-center gap-2"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                      style={{
                        width: "44px",
                        height: "44px",
                        background:
                          "linear-gradient(135deg, #2563eb, #4f46e5)",
                        boxShadow:
                          "0 0 20px rgba(99,102,241,0.45)",
                        border: "2px solid rgba(255,255,255,0.12)",
                        fontSize: "15px",
                      }}
                    >
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                  </button>

                  <ul
                    className="dropdown-menu dropdown-menu-end border-0 rounded-4 mt-3 overflow-hidden"
                    style={{
                      minWidth: "240px",
                      backdropFilter: "blur(20px)",
                      background: "rgba(255,255,255,0.96)",
                      boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
                    }}
                  >
                    <li className="px-3 py-3 border-bottom">
                      <p className="m-0 fw-bold text-dark">
                        {user.name}
                      </p>

                      <p
                        className="m-0 text-muted"
                        style={{ fontSize: "12px" }}
                      >
                        {user.email}
                      </p>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item py-3 d-flex align-items-center"
                        to="/my-orders"
                      >
                        <FaClipboardList className="me-2 text-primary" />
                        My Orders
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item py-3 d-flex align-items-center"
                        to="/profile"
                      >
                        <FaUser className="me-2 text-primary" />
                        My Profile
                      </Link>
                    </li>

                    
                    <li>
                      <Link
                        className="dropdown-item py-3 d-flex align-items-center"
                        to="/FeedBack"
                      >
                        <FaCommentDots className="me-2 text-primary" />
                        Share Feedback
                      </Link>
                    </li>

                    <li>
                      <hr className="dropdown-divider opacity-25" />
                    </li>

                    <li>
                      <button
                        onClick={handleLogout}
                        className="dropdown-item py-3 text-danger d-flex align-items-center border-0 bg-transparent w-100 text-start"
                      >
                        <FaSignOutAlt className="me-2" />
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}