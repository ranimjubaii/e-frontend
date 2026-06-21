import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        // Hits the backend route: router.get("/my-orders", ...)
        const response = await API.get("/orders/my-orders");
        setOrders(response.data);
      } catch (err) {
        console.error("Fetch error:", err);
        if (err.response?.status === 401) navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [navigate]);

  if (loading) return (
    <div className="text-center my-5 p-5">
      <div className="spinner-border text-primary"></div>
    </div>
  );

  return (
    <div className="container my-5 min-vh-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">My Orders</h3>
        <button className="btn btn-outline-primary rounded-pill btn-sm" onClick={() => navigate("/shop")}>
          Continue Shopping
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="text-center p-5 bg-light rounded-5 border border-dashed">
          <div className="mb-3">
             <i className="bi bi-cart-x fs-1 text-muted"></i>
          </div>
          <h4>No orders found</h4>
          <p className="text-muted">Looks like you haven't discovered your next favorite book yet!</p>
          <button className="btn btn-primary rounded-pill px-4 mt-2" onClick={() => navigate("/shop")}>
            Browse Books
          </button>
        </div>
      ) : (
        <div className="row g-3">
          {orders.map((order) => (
            <div key={order.id} className="card border-0 shadow-sm rounded-4 p-4 mb-2">
              <div className="d-flex justify-content-between align-items-center flex-wrap">
                <div>
                  <span className="badge bg-primary mb-2">Order #{order.id}</span>
                  <h6 className="fw-bold text-dark mt-1">
                    {order.books ? order.books : "Items not listed"}
                  </h6>
                  <p className="small text-muted mb-0">
                    Placed on: {new Date(order.created_at).toLocaleDateString()}
                  </p>
                  <p className="small text-muted">
                    Ship to: {order.shipping_address}
                  </p>
                </div>
                <div className="text-end">
                  <h4 className="fw-bold text-primary mb-1">${Number(order.total_price).toFixed(2)}</h4>
                  <span className={`badge rounded-pill ${
                    order.status === 'pending' ? 'bg-warning text-dark' : 'bg-success'
                  }`}>
                    {order.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}