import { useState, useEffect } from "react";
import API from "../../api/axios";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const deepBlue = "#003366";

  const fetchOrders = async () => {
    try {
      setLoading(true);
     
      const res = await API.get("/orders");
      
      setOrders(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Fetch error:", err);
      setOrders([]); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
    
      await API.put(`/orders/${orderId}/status`, { status: newStatus });
      
     
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update status. Please try again.");
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center py-5" style={{ minHeight: '80vh' }}>
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  );

  return (
    <div className="p-4 rounded-4 animate__animated animate__fadeIn" style={{ backgroundColor: '#F0F8FF', minHeight: '80vh' }}>
      
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-header bg-white py-4 px-4 border-0 d-flex justify-content-between align-items-center">
             <div>
                <h5 className="fw-bold m-0" style={{ letterSpacing: '-0.5px', color: deepBlue }}>Order Dispatch</h5>
                <p className="text-muted small mb-0">Update and track customer shipments</p>
             </div>
             <button onClick={fetchOrders} className="btn btn-white btn-sm rounded-pill px-3 border shadow-sm text-primary fw-bold">
               <i className="bi bi-arrow-repeat me-1"></i> Refresh List
             </button>
        </div>

        <div className="table-responsive px-2">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr style={{ fontSize: '0.75rem', borderBottom: '2px solid #f8fafc' }}>
                <th className="ps-4 py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>ID</th>
                <th className="py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>Customer</th>
                <th className="py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>Items</th>
                <th className="py-3 text-uppercase fw-bold text-center" style={{ color: `${deepBlue}99` }}>Status Control</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-5 text-muted small">
                    <i className="bi bi-inbox fs-2 d-block mb-2 opacity-25"></i>
                    No active orders found in the database.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td className="ps-4 fw-bold text-primary">#{order.id}</td>
                    
                    <td>
                      <div className="fw-bold" style={{ fontSize: '0.9rem', color: deepBlue }}>
                        {order.user_name || "Guest User"}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                        {order.shipping_address || "No address provided"}
                      </div>
                    </td>

                    <td>
                      <div className="d-flex flex-column">
                        {order.items && order.items.length > 0 ? (
                          order.items.map((item, idx) => (
                            <span key={idx} className="small text-secondary" style={{ fontSize: '0.8rem' }}>
                              <span className="fw-bold text-primary">{item.quantity}x</span> {item.book_title || item.name}
                            </span>
                          ))
                        ) : (
                          <span className="text-muted small italic">Details unavailable</span>
                        )}
                      </div>
                    </td>

                    <td className="pe-4 text-center">
                      <div className="btn-group btn-group-sm p-1 bg-light rounded-pill border shadow-sm">
                        {['pending', 'shipping', 'completed'].map((s) => (
                          <button
                            key={s}
                            onClick={() => handleStatusChange(order.id, s)}
                            className={`btn rounded-pill border-0 px-3 fw-bold transition-all ${
                              order.status === s 
                                ? (s === 'completed' ? 'bg-success text-white shadow-sm' : s === 'shipping' ? 'bg-info text-white shadow-sm' : 'bg-warning text-dark shadow-sm') 
                                : 'text-muted opacity-50'
                            }`}
                            style={{ fontSize: '0.65rem', textTransform: 'capitalize' }}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        <div className="card-footer bg-white border-0 py-3">
           <div className="d-flex justify-content-between align-items-center opacity-75 px-3">
              <span className="small text-muted">System Active</span>
              <span className="small fw-bold" style={{ color: deepBlue }}>BookNest Logistics</span>
           </div>
        </div>
      </div>
    </div>
  );
}