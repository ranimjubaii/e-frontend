import { useState, useEffect } from "react";
import API from "../../api/axios";

export default function ManageBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingBook, setEditingBook] = useState(null);
  const [editFormData, setEditFormData] = useState({
    description: "",
    price: "",
    old_price: "",
    stock: ""
  });

  const deepBlue = "#003366";

  useEffect(() => { fetchBooks(); }, []);

  const fetchBooks = async () => {
    try {
      const res = await API.get("/products");
      setBooks(res.data);
    } catch (err) {
      console.error("Failed to fetch books", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (book) => {
    setEditingBook(book);
    setEditFormData({
      description: book.description || "",
      price: book.price || 0,
      old_price: book.old_price || 0,
      stock: book.stock || 0
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({ ...editFormData, [name]: value });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/products/${editingBook.id}`, editFormData);
      setEditingBook(null);
      fetchBooks();
    } catch (err) {
      alert("Update failed!");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this book permanently?")) {
      try {
        await API.delete(`/products/${id}`);
        setBooks(books.filter((b) => b.id !== id));
      } catch (err) {
        alert("Delete failed!");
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
            <h5 className="fw-bold m-0" style={{ color: deepBlue }}>Catalog Overview</h5>
            <p className="text-muted small mb-0">Browse and manage active book listings</p>
          </div>
          <button onClick={fetchBooks} className="btn btn-white btn-sm rounded-pill px-3 border shadow-sm text-primary fw-bold">
            <i className="bi bi-arrow-repeat me-1"></i> Update
          </button>
        </div>

        {/* MOBILE CARDS */}
        <div className="d-md-none p-3">
          {books.map((book) => (
            <div key={book.id} className="card border-0 shadow-sm rounded-3 mb-3 p-3 bg-white">
              <div className="d-flex align-items-center gap-3">
                <img
                  src={`https://e-backend-cydl.onrender.com/uploads/${book.image}`}
                  alt={book.name}
                  className="rounded-2 border shadow-sm"
                  style={{ width: '45px', height: '65px', objectFit: 'cover' }}
                />
                <div className="flex-grow-1">
                  <div className="fw-bold" style={{ color: deepBlue, fontSize: '0.9rem' }}>{book.name}</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>By: {book.Author || "Unknown"}</div>
                  <div className="fw-bold text-primary">${book.price}</div>
                </div>
                <div className="d-flex flex-column gap-2">
                  <span className={`badge rounded-pill px-2 py-1 fw-bold ${book.stock < 1 ? 'bg-danger' : book.stock < 10 ? 'bg-warning text-dark' : 'bg-success-subtle text-success'}`} style={{ fontSize: '0.6rem' }}>
                    {book.stock <= 0 ? 'SOLD OUT' : `${book.stock}`}
                  </span>
                  <button className="btn btn-outline-primary btn-sm border-0 rounded-circle p-1" onClick={() => handleEditClick(book)}>
                    <i className="bi bi-pencil-fill"></i>
                  </button>
                  <button className="btn btn-outline-danger btn-sm border-0 rounded-circle p-1" onClick={() => handleDelete(book.id)}>
                    <i className="bi bi-trash3-fill"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP TABLE */}
        <div className="d-none d-md-block table-responsive px-2">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr style={{ fontSize: '0.75rem', borderBottom: '2px solid #f8fafc' }}>
                <th className="ps-4 py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>Cover</th>
                <th className="py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>Book Details</th>
                <th className="py-3 text-uppercase fw-bold" style={{ color: `${deepBlue}99` }}>Pricing</th>
                <th className="py-3 text-uppercase fw-bold text-center" style={{ color: `${deepBlue}99` }}>Availability</th>
                <th className="py-3 text-uppercase fw-bold text-end pe-4" style={{ color: `${deepBlue}99` }}>Manage</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td className="ps-4">
                    <img src={`https://e-backend-cydl.onrender.com/uploads/${book.image}`} alt={book.name} className="shadow-sm border rounded-2" style={{ width: "45px", height: "65px", objectFit: "cover" }} />
                  </td>
                  <td>
                    <div className="fw-bold" style={{ fontSize: '0.95rem', color: deepBlue }}>{book.name}</div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>By: {book.Author || "Unknown Author"}</div>
                  </td>
                  <td>
                    <div className="fw-bold text-primary">${book.price}</div>
                    {book.old_price > book.price && <div className="text-muted text-decoration-line-through" style={{ fontSize: '0.7rem' }}>${book.old_price}</div>}
                  </td>
                  <td className="text-center">
                    <span className={`badge rounded-pill px-3 py-2 fw-bold ${book.stock < 1 ? 'bg-danger text-white' : book.stock < 10 ? 'bg-warning text-dark' : 'bg-success-subtle text-success'}`} style={{ fontSize: '0.65rem' }}>
                      {book.stock <= 0 ? 'SOLD OUT' : `${book.stock} UNITS`}
                    </span>
                  </td>
                  <td className="text-end pe-4">
                    <div className="d-flex justify-content-end gap-2">
                      <button className="btn btn-outline-primary btn-sm border-0 rounded-circle p-2 shadow-sm" onClick={() => handleEditClick(book)}><i className="bi bi-pencil-fill"></i></button>
                      <button className="btn btn-outline-danger btn-sm border-0 rounded-circle p-2 shadow-sm" onClick={() => handleDelete(book.id)}><i className="bi bi-trash3-fill"></i></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card-footer bg-white border-0 py-3 text-center">
          <small className="fw-bold opacity-75" style={{ color: deepBlue, fontSize: '0.7rem' }}>BookNest Inventory System</small>
        </div>
      </div>

      {editingBook && (
        <div className="modal d-block animate__animated animate__fadeIn" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <form onSubmit={handleUpdateSubmit}>
                <div className="modal-header border-0 p-4 pb-0">
                  <h5 className="fw-bold" style={{ color: deepBlue }}>Update Catalog Item</h5>
                  <button type="button" className="btn-close" onClick={() => setEditingBook(null)}></button>
                </div>
                <div className="modal-body p-4">
                  <p className="small text-muted mb-3">Editing: <span className="fw-bold">{editingBook.name}</span></p>
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted">STOCK QUANTITY</label>
                    <input type="number" name="stock" className="form-control rounded-3" value={editFormData.stock} onChange={handleInputChange} required />
                  </div>
                  <div className="row mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-bold text-muted">SALE PRICE ($)</label>
                      <input type="number" name="price" className="form-control rounded-3" value={editFormData.price} onChange={handleInputChange} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-bold text-muted">OLD PRICE ($)</label>
                      <input type="number" name="old_price" className="form-control rounded-3" value={editFormData.old_price} onChange={handleInputChange} />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted">DESCRIPTION</label>
                    <textarea name="description" className="form-control rounded-3" rows="3" value={editFormData.description} onChange={handleInputChange}></textarea>
                  </div>
                </div>
                <div className="modal-footer border-0 p-4 pt-0">
                  <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => setEditingBook(null)}>Cancel</button>
                  <button type="submit" className="btn text-white rounded-pill px-4 shadow-sm" style={{ backgroundColor: deepBlue }}>Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}