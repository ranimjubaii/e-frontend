import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail(""); 
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <div className="py-5 bg-white">
      <div className="container">
       
        <div 
          className="row justify-content-center mx-auto p-4 p-md-5 rounded-5 shadow-sm" 
          style={{ 
            backgroundColor: '#f0f8ff', 
            maxWidth: '900px',
            border: '1px solid rgba(67, 97, 238, 0.1)' 
          }}
          data-aos="fade-up"
        >
          <div className="col-md-10 col-lg-8 text-center">
            <div className="mb-4">
              <div 
                className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center shadow-sm mb-3"
                style={{ width: '80px', height: '80px' }}
              >
                <i className="bi bi-envelope-paper-heart text-primary display-5"></i>
              </div>
              <h2 className="fw-black text-dark" style={{ letterSpacing: '-1px' }}>
                Join the <span className="text-primary">BookNest</span> Community
              </h2>
              <p className="text-muted fs-5">Receive weekly book recommendations and exclusive deals.</p>
            </div>

            {subscribed ? (
              <div className="alert alert-success rounded-pill fw-bold border-0 shadow-sm py-3">
                <i className="bi bi-check-circle-fill me-2"></i>
                Welcome to the nest! Check your inbox soon.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4">
         
                <div 
                  className="input-group input-group-lg shadow-lg rounded-pill overflow-hidden border-0 p-1 bg-white"
                >
                  <span className="input-group-text bg-white border-0 ps-4">
                    <i className="bi bi-envelope text-primary opacity-50"></i>
                  </span>
                  <input
                    type="email"
                    required
                    className="form-control border-0 py-3 ps-2 shadow-none"
                    placeholder="yourname@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button 
                    className="btn btn-primary px-5 rounded-pill fw-black shadow-sm" 
                    type="submit"
                    style={{ transition: 'all 0.3s' }}
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            )}

            <p className="small text-muted mt-4 d-flex align-items-center justify-content-center">
              <i className="bi bi-shield-check text-primary me-2 fs-5"></i> 
              <span>We value your privacy. No spam, ever.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}