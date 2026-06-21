import { useState } from "react";
import API from "../../api/axios";

export default function AddCategory({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    image: null,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("name", formData.name);
    data.append("image", formData.image);

    try {
      await API.post("/categories", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Category added successfully!");
      if (onSuccess) onSuccess(); 
    } catch (err) {
      console.error(err);
      alert("Failed to add category. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid p-4 animate__animated animate__fadeIn min-vh-100" style={{ backgroundColor: '#f0f7ff' }}>
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden mx-auto" 
           style={{ 
             maxWidth: '800px',
             boxShadow: '0 15px 35px rgba(30, 58, 138, 0.1)',
             border: '1px solid #dbeafe' 
           }}>
        <div className="card-header py-3 border-0" style={{ backgroundColor: '#eef2ff' }}>
          <h6 className="fw-bold m-0 d-flex align-items-center" style={{ color: '#1e3a8a' }}>
            <i className="bi bi-plus-square-fill me-2"></i>
            New Category
          </h6>
        </div>

        <div className="card-body p-4 bg-white">
          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              <div className="col-12">
                <label className="form-label fw-bold small text-uppercase text-primary" style={{ fontSize: '0.75rem' }}>
                  Category Name
                </label>
                <input
                  type="text"
                  className="form-control border-2 rounded-3 px-3 shadow-sm"
                  style={{ 
                    backgroundColor: '#f8fafc', 
                    height: '50px',
                    borderColor: '#e2e8f0'
                  }}
                  placeholder="e.g. Mystery & Thriller"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label fw-bold small text-uppercase text-primary" style={{ fontSize: '0.75rem' }}>
                  Category Icon
                </label>
                <input
                  type="file"
                  className="form-control border-2 rounded-3 shadow-sm"
                  style={{ 
                    backgroundColor: '#f8fafc', 
                    paddingTop: '10px',
                    height: '50px',
                    borderColor: '#e2e8f0'
                  }}
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
                  required
                />
              </div>
              <div className="col-12 mt-4 pt-3 border-top">
                <div className="d-flex gap-2 justify-content-end">
                  <button
                    type="button"
                    className="btn btn-sm text-secondary fw-bold px-3"
                    onClick={() => onSuccess()}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary rounded-3 px-4 py-2 fw-bold shadow-sm transition-all"
                    disabled={loading}
                    style={{ 
                      backgroundColor: '#1e3a8a', 
                      border: 'none'
                    }}
                  >
                    {loading ? (
                      <span className="spinner-border spinner-border-sm me-2"></span>
                    ) : (
                      "Save Category"
                    )}
                  </button>
                </div>
              </div>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
}