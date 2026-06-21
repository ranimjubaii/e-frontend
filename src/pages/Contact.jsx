import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();

    // 1. Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      alert("Please fill in all fields before sending your message!");
      return;
    }
    const recipient = "ranimjubaii53@gmail.com";
    const subject = encodeURIComponent(`New Message from ${formData.name} - BookNest`);
    
  
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `User Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`
    );
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="container my-5 py-5 min-vh-100 position-relative">
      
      
      <div className="text-center mb-5 pb-3">
        <div className="d-inline-block px-3 py-1 rounded-pill mb-3 fw-bold shadow-sm bg-primary bg-opacity-10 text-primary" style={{ fontSize: '0.8rem' }}>
          CONTACT US
        </div>
        <h1 className="display-4 fw-black">Let's Start a <span className="text-primary">Conversation</span></h1>
        <p className="lead text-muted mx-auto" style={{ maxWidth: '600px' }}>
          Questions about a book or your order? We're here to help.
        </p>
      </div>

      <div className="row g-5 align-items-center">
        {/* Form Column */}
        <div className="col-lg-7">
          <form 
            onSubmit={handleSendMessage} 
            className="card border-0 shadow-lg rounded-5 p-4 p-md-5 bg-white overflow-hidden"
          >
            <div className="mb-4">
              <label className="form-label small fw-bold text-uppercase">Full Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0 rounded-start-4 px-3">
                  <i className="bi bi-person text-primary"></i>
                </span>
                <input 
                  type="text" name="name" value={formData.name} onChange={handleChange}
                  className="form-control rounded-end-4 border-0 bg-light py-3 shadow-none" 
                  placeholder="Your Name" 
                  required
                />
              </div>
            </div>
            
            <div className="mb-4">
              <label className="form-label small fw-bold text-uppercase">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0 rounded-start-4 px-3">
                  <i className="bi bi-envelope text-primary"></i>
                </span>
                <input 
                  type="email" name="email" value={formData.email} onChange={handleChange}
                  className="form-control rounded-end-4 border-0 bg-light py-3 shadow-none" 
                  placeholder="Email Address" 
                  required
                />
              </div>
            </div>
            
            <div className="mb-5">
              <label className="form-label small fw-bold text-uppercase">Your Message</label>
              <textarea 
                name="message" value={formData.message} onChange={handleChange}
                className="form-control rounded-4 border-0 bg-light p-3 shadow-none" 
                rows="5" placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-primary hover-lift text-uppercase"
            >
              Finish in My Email App <i className="bi bi-send ms-2"></i>
            </button>
          </form>
        </div>

    
        <div className="col-lg-5">
          <div className="ps-lg-5">
            <h4 className="fw-black mb-4">Quick Assistance</h4>
            
            <div className="d-flex align-items-center mb-4 p-3 rounded-4">
              <div className="bg-primary text-white rounded-circle p-3 me-3 shadow-sm d-flex align-items-center justify-content-center" style={{ width: '55px', height: '55px' }}>
                <i className="bi bi-truck fs-4"></i>
              </div>
              <div>
                <h6 className="fw-bold mb-1 text-dark">Fast Delivery</h6>
                <p className="text-muted small mb-0">Local delivery within Sidon and Lebanon.</p>
              </div>
            </div>

            <div className="mt-5 p-4 rounded-5 bg-dark text-white shadow-lg">
              <h6 className="fw-bold text-info mb-3 text-uppercase">Visit Our Shop</h6>
              <div className="d-flex align-items-start mb-2">
                <i className="bi bi-geo-alt-fill me-2 text-info"></i>
                <p className="small mb-0 opacity-75">Sidon, Lebanon</p>
              </div>
              <div className="d-flex align-items-start">
                <i className="bi bi-clock-fill me-2 text-info"></i>
                <p className="small opacity-75">Mon-Sat: 9:00 AM - 8:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}