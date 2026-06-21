import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const [editData, setEditData] = useState({ name: "", phone: "" });

  const [passData, setPassData] = useState({ oldPassword: "", newPassword: "" });

  const deepBlue = "#003366";

  useEffect(() => {
    fetchProfileData();
  }, [navigate]);

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      const response = await API.get("/auth/profile");
      setProfile(response.data);
      setEditData({ name: response.data.name, phone: response.data.phone || "" });
    } catch (err) {
      setError("Could not load profile.");
      if (err.response?.status === 401) navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await API.put("/auth/update-profile", editData);
      alert("Profile updated successfully!");
      fetchProfileData(); // Refresh the data
      // Close modal manually using Bootstrap's data-bs-dismiss
      document.getElementById("closeEditModal").click();
    } catch (err) {
      alert("Update failed.");
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      await API.put("/auth/change-password", passData);
      alert("Password changed successfully!");
      setPassData({ oldPassword: "", newPassword: "" });
      document.getElementById("closePassModal").click();
    } catch (err) {
      alert(err.response?.data?.message || "Change password failed.");
    }
  };

  if (loading) return <div className="container my-5 text-center p-5"><div className="spinner-border text-primary"></div></div>;

  return (
    <div className="container my-5 min-vh-100">
      <div className="row justify-content-center">
        <div className="col-lg-8">
     
          <div className="card border-0 shadow-lg rounded-5 overflow-hidden mb-4 text-center">
            <div style={{ backgroundColor: deepBlue, height: "140px" }}></div>
            <div className="card-body position-relative pt-0">
              <div className="rounded-circle border border-5 border-white shadow mx-auto mb-3 d-flex align-items-center justify-content-center"
                style={{ width: "120px", height: "120px", marginTop: "-60px", backgroundColor: "#f8f9fa", fontSize: "3rem", color: deepBlue, fontWeight: "bold" }}>
                {profile?.name?.charAt(0).toUpperCase()}
              </div>
              <h3 className="fw-bold mb-1">{profile?.name}</h3>
              <p className="text-muted mb-0">{profile?.email}</p>
            </div>
          </div>

          <div className="row g-4">
      
            <div className="col-md-6">
              <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                <h5 className="fw-bold mb-4" style={{ color: deepBlue }}><i className="bi bi-person-check me-2"></i> Account Info</h5>
                <label className="small text-muted">Full Name</label>
                <p className="fw-bold">{profile?.name}</p>
                <label className="small text-muted">Phone</label>
                <p className="fw-bold">{profile?.phone || "Not set"}</p>
                <label className="small text-muted">Member Since</label>
                <p className="fw-bold mb-0">{profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : "2026"}</p>
              </div>
            </div>

       
            <div className="col-md-6 d-flex flex-column gap-3">
              <div className="card border-0 shadow-sm rounded-4 p-4 flex-grow-1 text-center justify-content-center">
                <h5 className="fw-bold mb-4" style={{ color: deepBlue }}>Settings</h5>
                <button className="btn btn-primary rounded-pill py-2 mb-2 w-100 shadow-sm" style={{backgroundColor: deepBlue, border:'none'}} data-bs-toggle="modal" data-bs-target="#editModal">
                  Edit Profile
                </button>
                <button className="btn btn-outline-secondary rounded-pill py-2 w-100" data-bs-toggle="modal" data-bs-target="#passModal">
                  Change Password
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="modal fade" id="editModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 rounded-5 p-3">
            <div className="modal-header border-0">
              <h5 className="fw-bold">Update Information</h5>
              <button type="button" id="closeEditModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleUpdateProfile}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label small fw-bold">Full Name</label>
                  <input type="text" className="form-control rounded-pill px-3" value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} required />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-bold">Phone Number</label>
                  <input type="text" className="form-control rounded-pill px-3" value={editData.phone} onChange={(e) => setEditData({...editData, phone: e.target.value})} />
                </div>
              </div>
              <div className="modal-footer border-0">
                <button type="submit" className="btn btn-primary w-100 rounded-pill py-2 fw-bold" style={{backgroundColor: deepBlue}}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      </div>

    
      <div className="modal fade" id="passModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 rounded-5 p-3">
            <div className="modal-header border-0">
              <h5 className="fw-bold">Change Password</h5>
              <button type="button" id="closePassModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleChangePassword}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label small fw-bold">Old Password</label>
                  <input type="password" placeholder="••••••••" className="form-control rounded-pill px-3" value={passData.oldPassword} onChange={(e) => setPassData({...passData, oldPassword: e.target.value})} required />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-bold">New Password</label>
                  <input type="password" placeholder="••••••••" className="form-control rounded-pill px-3" value={passData.newPassword} onChange={(e) => setPassData({...passData, newPassword: e.target.value})} required />
                </div>
              </div>
              <div className="modal-footer border-0">
                <button type="submit" className="btn btn-dark w-100 rounded-pill py-2 fw-bold">Update Password</button>
              </div>
            </form>
          </div>
        </div>
      </div>

    </div>
  );
}