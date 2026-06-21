import { useState } from "react";
import API from "../api/axios";

export default function SubmitFeedback() {
  const [formData, setFormData] = useState({ name: "", feedback: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/testimonials", formData);
      setStatus("Thank you! Your feedback is now live on the home page.");
      setFormData({ name: "", feedback: "" }); // Clear form
    } catch (err) {
      setStatus("Oops! Something went wrong. Try again.");
    }
  };

  return (
    <div className="container my-5">
      <div className="card shadow-sm p-4 rounded-4 border-0 bg-white">
        <h3 className="fw-bold mb-3">Leave a Review</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input 
              type="text" 
              className="form-control rounded-pill" 
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required 
            />
          </div>
          <div className="mb-3">
            <textarea 
              className="form-control rounded-4" 
              rows="3" 
              placeholder="What do you think of BookNest?"
              value={formData.feedback}
              onChange={(e) => setFormData({...formData, feedback: e.target.value})}
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary rounded-pill px-4">Submit Story</button>
        </form>
        {status && <p className="mt-3 small fw-bold text-primary">{status}</p>}
      </div>
    </div>
  );
}