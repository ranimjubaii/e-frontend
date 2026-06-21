import { useState, useEffect } from "react"; 
import API from "../../api/axios";

export default function AddBook({ onSuccess }) {
  const [categories, setCategories] = useState([]); 
  const [formData, setFormData] = useState({
    name: "",
    Author: "",
    description: "",
    category_id: "", 
    price: "",
    old_price: "",
    stock: "",
    rating: "0",
    image: null,
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await API.get("/categories");
        setCategories(res.data);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    fetchCategories();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    try {
      await API.post("/products", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Book added successfully!");
      if (onSuccess) onSuccess(); 
    } catch (err) {
      console.error(err);
      alert("Error adding book.");
    }
  };

  return (
    <div className="container-fluid p-4 animate__animated animate__fadeIn min-vh-100" style={{ backgroundColor: '#f0f7ff' }}>
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden mx-auto" 
           style={{ 
             maxWidth: '750px',
             boxShadow: '0 15px 35px rgba(30, 58, 138, 0.1)',
             border: '1px solid #dbeafe' 
           }}>
        <div className="card-header py-3 border-0" style={{ backgroundColor: '#eef2ff' }}>
          <h6 className="fw-bold m-0 d-flex align-items-center" style={{ color: '#1e3a8a' }}>
            <i className="bi bi-book-fill me-2 text-primary"></i>
            Book Details
          </h6>
        </div>

        <div className="card-body p-4 p-lg-5 bg-white">
          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              
              <div className="col-md-6">
                <label className="form-label fw-bold small text-uppercase text-primary" style={{ fontSize: '0.7rem' }}>Book Title</label>
                <input type="text" name="name" className="form-control border-2 rounded-3 shadow-sm" 
                  style={{ backgroundColor: '#f8fafc', height: '45px', borderColor: '#e2e8f0' }} 
                  placeholder="Atomic Habits"
                  onChange={handleInputChange} required />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold small text-uppercase text-primary" style={{ fontSize: '0.7rem' }}>Author</label>
                <input type="text" name="Author" className="form-control border-2 rounded-3 shadow-sm" 
                  style={{ backgroundColor: '#f8fafc', height: '45px', borderColor: '#e2e8f0' }} 
                  placeholder="James Clear"
                  onChange={handleInputChange} required />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-bold small text-uppercase text-primary" style={{ fontSize: '0.7rem' }}>Price ($)</label>
                <input type="number" name="price" className="form-control border-2 rounded-3 shadow-sm" 
                  style={{ backgroundColor: '#f8fafc', height: '45px', borderColor: '#e2e8f0' }} 
                  onChange={handleInputChange} required />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-bold small text-uppercase text-primary" style={{ fontSize: '0.7rem' }}>Stock</label>
                <input type="number" name="stock" className="form-control border-2 rounded-3 shadow-sm" 
                  style={{ backgroundColor: '#f8fafc', height: '45px', borderColor: '#e2e8f0' }} 
                  onChange={handleInputChange} required />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-bold small text-uppercase text-primary" style={{ fontSize: '0.7rem' }}>Category</label>
                <select 
                  name="category_id" 
                  className="form-select border-2 rounded-3 shadow-sm" 
                  style={{ backgroundColor: '#f8fafc', height: '45px', borderColor: '#e2e8f0' }}
                  onChange={handleInputChange} 
                  value={formData.category_id}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12">
                <label className="form-label fw-bold small text-uppercase text-primary" style={{ fontSize: '0.7rem' }}>Description</label>
                <textarea name="description" className="form-control border-2 rounded-3 shadow-sm" 
                  style={{ backgroundColor: '#f8fafc', borderColor: '#e2e8f0' }}
                  rows="3" onChange={handleInputChange}></textarea>
              </div>

              <div className="col-12">
                <label className="form-label fw-bold small text-uppercase text-primary" style={{ fontSize: '0.7rem' }}>Cover Image</label>
                <input type="file" className="form-control border-2 rounded-3 shadow-sm pt-2" 
                  style={{ backgroundColor: '#f8fafc', height: '45px', borderColor: '#e2e8f0' }}
                  onChange={handleFileChange} required />
              </div>

              <div className="col-12 mt-4 pt-3 border-top d-flex justify-content-end">
                  <button type="submit" className="btn btn-primary rounded-3 px-5 py-2 fw-bold shadow-sm transition-all"
                    style={{ backgroundColor: '#1e3a8a', border: 'none' }}>
                    Save Book to Store
                  </button>
              </div>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
}