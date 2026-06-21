import { useState } from "react"; 
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom"; 
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { cart, updateQty, removeItem, clearCart } = useCart(); 
  const { user, loading } = useAuth();
  const navigate = useNavigate(); 

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * item.qty, 0);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://placehold.co/80x110?text=No+Image";
    let cleanPath = imagePath.replace(/^\/+/, "");
    if (!cleanPath.startsWith("uploads/")) {
      cleanPath = `uploads/${cleanPath}`;
    }
    return `http://localhost:5000/${cleanPath}`;
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    if (!fullName.trim()) return alert("Please enter your full name!");
    if (!phone.trim()) return alert("Please enter your phone number!");
    if (!address.trim()) return alert("Please enter your shipping address!");

    const token = localStorage.getItem("token");
    if (!user && !token) {
      alert("Please login to place an order.");
      return navigate("/login");
    }

    setIsCheckingOut(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          id: item.id,
          price: item.price,
          qty: item.qty
        })), 
        total: subtotal.toFixed(2),
        payment_method: "Cash on Delivery",
        full_name: fullName,
        phone: phone,
        shipping_address: address 
      };

      const response = await API.post("/orders/checkout", orderData);
      
      if (response.status === 201) {
        alert("Order placed successfully! 🎉");
        clearCart();
        navigate("/my-orders"); 
      }
    } catch (err) {
      console.error("Checkout Error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Checkout failed. Please try again.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (loading) return (
    <div className="container my-5 text-center p-5">
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  );

  return (
    <div className="container my-5 min-vh-100">
      <h2 className="fw-bold mb-5">Your Cart</h2>
      {cart.length === 0 ? (
        <div className="text-center py-5 bg-light rounded-5 border border-dashed">
          <h3>Your cart is empty</h3>
          <Link to="/shop" className="btn btn-primary rounded-pill px-5 mt-3">Browse Books</Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            {cart.map((item) => (
              <div key={item.id} className="card border-0 shadow-sm rounded-4 mb-3">
                <div className="card-body d-flex align-items-center p-3">
                  <img 
                    src={getImageUrl(item.image)} 
                    alt={item.title || item.name} 
                    className="rounded-3 me-3"
                    style={{ width: "80px", height: "110px", objectFit: "cover" }}
                    onError={(e) => { e.target.src = "https://placehold.co/80x110?text=Error"; }}
                  />
                  <div className="flex-grow-1">
                    <h6 className="fw-bold mb-0">{item.title || item.name}</h6>
                    <p className="text-primary fw-bold mb-0">${Number(item.price).toFixed(2)}</p>
                  </div>
                  <div className="d-flex align-items-center">
                    <button className="btn btn-sm btn-light border" onClick={() => updateQty(item.id, "dec")}>-</button>
                    <span className="mx-3 fw-bold">{item.qty}</span>
                    <button className="btn btn-sm btn-light border" onClick={() => updateQty(item.id, "inc")}>+</button>
                    <button className="btn btn-link text-danger ms-3" onClick={() => removeItem(item.id)}>
                      <i className="bi bi-trash text-danger"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-lg-4">
            <div
              className="card border-0 shadow-lg rounded-5 p-4 sticky-top"
              style={{ top: "90px", zIndex: 10 }}
            >

              {/* Order Summary */}
              <h4 className="fw-bold mb-3">Order Summary</h4>
              <div className="mb-3">
                {cart.map((item) => (
                  <div key={item.id} className="d-flex justify-content-between mb-2">
                    <span className="text-secondary">
                      {item.title || item.name} <span className="fw-bold">x{item.qty}</span>
                    </span>
                    <span className="fw-bold">
                      ${(Number(item.price) * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold fs-5">Total</span>
                <h3 className="text-primary fw-bold">${subtotal.toFixed(2)}</h3>
              </div>

              {/* Shipping Information */}
              <h4 className="fw-bold mb-3">Shipping Information</h4>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <input
                type="tel"
                className="form-control mb-3"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <textarea 
                className="form-control mb-4" 
                placeholder="Shipping Address..." 
                value={address} 
                onChange={(e) => setAddress(e.target.value)} 
                rows="3"
              />

              <button 
                className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-sm" 
                onClick={handleCheckout} 
                disabled={isCheckingOut}
              >
                {isCheckingOut ? (
                   <><span className="spinner-border spinner-border-sm me-2"></span>Processing...</>
                ) : "Place Order"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}