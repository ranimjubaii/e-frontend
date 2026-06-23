import { useState, useEffect } from "react";
import API from "../../api/axios";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const deepBlue = "#003366";

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/auth/all");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await API.delete(`/auth/delete/${id}`);
        setUsers(users.filter((user) => user.id !== id));
      } catch (err) {
        alert("Failed to delete user.");
      }
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  );

  return (
    <div className="p-3 rounded-4 animate__animated animate__fadeIn" style={{ backgroundColor: '#F0F8FF', minHeight: '80vh' }}>
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-header bg-white py-3 px-3 border-0 d-flex justify-content-between align-items-center">
          <div>
            <h5 className="fw-bold m-0" style={{ color: deepBlue }}>User Management</h5>
            <p className="text-muted small mb-0">Manage community roles and account access</p>
          </div>
          <button onClick={fetchUsers} className="btn btn-white btn-sm rounded-pill px-3 border shadow-sm text-primary fw-bold">
            <i className="bi bi-person-check me-1"></i> Sync
          </button>
        </div>

        {/* MOBILE CARDS */}
        <div className="d-md-none p-3">
          {users.map((user) => (
            <div key={user.id} className="card border-0 shadow-sm rounded-3 mb-3 p-3 bg-white">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center me-2 fw-bold text-primary"
                    style={{ width: '38px', height: '38px', fontSize: '0.85rem' }}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="fw-bold" style={{ color: deepBlue, fontSize: '0.9rem' }}>{user.name}</div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>{user.email}</div>
                  </div>
                </div>
                <button className="btn btn-outline-danger btn-sm border-0 rounded-circle p-2" onClick={() => handleDelete(user.id)} disabled={user.role === 'admin'}>
                  <i className="bi bi-trash3-fill"></i>
                </button>
              </div>
              <div className="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
                <span className="text-muted small">{user.phone || "No phone"}</span>
                <span className={`badge rounded-pill px-3 py-1 fw-bold ${user.role === 'admin' ? 'bg-primary text-white' : 'bg-light text-secondary border'}`} style={{ fontSize: '0.65rem' }}>
                  {user.role}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP TABLE */}
        <div className="d-none d-md-block table-responsive px-2">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr style={{ fontSize: '0.75rem', borderBottom: '2px solid #f8fafc' }}>
                <th className="ps-4 py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>ID</th>
                <th className="py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>Name</th>
                <th className="py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>Email Address</th>
                <th className="py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>Phone</th>
                <th className="py-3 text-uppercase fw-bold text-center" style={{ color: `${deepBlue}99` }}>Role</th>
                <th className="py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>Joined</th>
                <th className="py-3 text-uppercase fw-bold text-end pe-4" style={{ color: `${deepBlue}99` }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td className="ps-4 text-muted small">#{user.id}</td>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center me-2 fw-bold text-primary" style={{ width: '32px', height: '32px', fontSize: '0.75rem' }}>
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="fw-bold" style={{ fontSize: '0.9rem', color: deepBlue }}>{user.name}</span>
                    </div>
                  </td>
                  <td className="text-primary small fw-semibold">{user.email}</td>
                  <td className="text-muted small">{user.phone || "N/A"}</td>
                  <td className="text-center">
                    <span className={`badge rounded-pill px-3 py-2 fw-bold ${user.role === 'admin' ? 'bg-primary text-white shadow-sm' : 'bg-light text-secondary border'}`} style={{ fontSize: '0.65rem', textTransform: 'uppercase' }}>
                      {user.role}
                    </span>
                  </td>
                  <td className="small text-muted">{new Date(user.created_at).toLocaleDateString()}</td>
                  <td className="text-end pe-4">
                    <button className="btn btn-outline-danger btn-sm border-0 rounded-circle p-2 shadow-sm" onClick={() => handleDelete(user.id)} disabled={user.role === 'admin'}>
                      <i className="bi bi-trash3-fill"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card-footer bg-white border-0 py-3">
          <div className="d-flex justify-content-between align-items-center opacity-75 px-3">
            <span className="small text-muted">BookNest Security</span>
            <span className="small fw-bold" style={{ color: deepBlue, fontSize: '0.75rem' }}>Active Community</span>
          </div>
        </div>
      </div>
    </div>
  );
}