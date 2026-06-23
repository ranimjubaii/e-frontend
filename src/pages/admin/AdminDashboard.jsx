import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ManageBooks from "./ManageBooks";
import ManageOrders from "./ManageOrders";
import ManageUsers from "./ManageUsers"; 
import AddBook from "./addbook"; 
import AddCategory from "./AddCategory"; 

const data = [
  { day: "Mon", sales: 400 }, { day: "Tue", sales: 700 },
  { day: "Wed", sales: 500 }, { day: "Thu", sales: 900 },
  { day: "Fri", sales: 1200 }, { day: "Sat", sales: 800 },
  { day: "Sun", sales: 1500 },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 768);
  const navigate = useNavigate();

  const colors = {
    primary: "#0d6efd",
    deepBlue: "#003366",
    aliceBlue: "rgba(240, 248, 255, 1)"
  };

  const aliceBlueShadow = {
    boxShadow: `0 15px 35px ${colors.aliceBlue}, 0 5px 15px rgba(13, 110, 253, 0.05)`,
    border: "1px solid rgba(255, 255, 255, 0.8)"
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const sidebarWidth = isSidebarOpen ? "280px" : window.innerWidth < 768 ? "0px" : "80px";

  return (
    <div className="container-fluid p-0 bg-light min-vh-100 d-flex" style={{ backgroundColor: '#fcfdfe' }}>
  
      <div 
        className="bg-dark text-white shadow-lg sticky-top d-flex flex-column transition-all" 
        style={{ 
          width: sidebarWidth,
          minWidth: sidebarWidth,
          height: "100vh", 
          transition: "0.3s ease-in-out",
          zIndex: 1050,
          overflow: "hidden"
        }}
      >
        <div className="p-4 d-flex align-items-center justify-content-between">
          {isSidebarOpen && <h4 className="fw-bold m-0 text-primary">BookNest</h4>}
          <button className="btn btn-sm btn-outline-primary border-0" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <i className={`bi ${isSidebarOpen ? 'bi-text-indent-right' : 'bi-text-indent-left'} fs-4`}></i>
          </button>
        </div>

        <div className="px-3 flex-grow-1">
          <div className="mb-4">
            <button 
              className={`btn w-100 py-2 mb-2 rounded-3 fw-bold d-flex align-items-center ${activeTab === 'add-book' ? 'btn-primary shadow-sm' : 'btn-outline-primary border-0'} ${!isSidebarOpen && 'justify-content-center'}`}
              onClick={() => setActiveTab('add-book')}
            >
              <i className="bi bi-plus-circle fs-5"></i>
              {isSidebarOpen && <span className="ms-3">Add Book</span>}
            </button>
          </div>

          <p className={`small text-muted text-uppercase fw-bold mb-2 ${!isSidebarOpen && 'text-center'}`}>
            {isSidebarOpen ? "Management" : "•••"}
          </p>

          <ul className="nav nav-pills flex-column">
            {[
              { id: 'overview', name: 'Dashboard', icon: 'bi-speedometer2' },
              { id: 'books', name: 'Inventory', icon: 'bi-journal-text' },
              { id: 'orders', name: 'Orders', icon: 'bi-bag-check' },
              { id: 'users', name: 'Customers', icon: 'bi-people' },
              { id: 'add-category', name: 'Categories', icon: 'bi-tags' },
            ].map((item) => (
              <li className="nav-item mb-2" key={item.id}>
                <button 
                  className={`nav-link w-100 border-0 py-3 rounded-3 d-flex align-items-center ${activeTab === item.id ? 'active bg-primary shadow-sm' : 'text-white-50 hover-white'}`}
                  onClick={() => { setActiveTab(item.id); if(window.innerWidth < 768) setIsSidebarOpen(false); }}
                >
                  <i className={`bi ${item.icon} fs-5`}></i>
                  {isSidebarOpen && <span className="ms-3">{item.name}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-3 border-top border-secondary mt-auto">
          <Link to="/" className="btn btn-outline-light w-100 rounded-pill mb-2 border-0 opacity-75">
            <i className="bi bi-shop me-2"></i> {isSidebarOpen && "View Site"}
          </Link>
          <button className="btn btn-danger w-100 rounded-pill shadow-sm" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right me-2"></i> {isSidebarOpen && "Logout"}
          </button>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-grow-1 p-3 p-md-5" style={{ overflowY: "auto", overflowX: "hidden" }}>

        {/* MOBILE TOP BAR */}
        <div className="d-flex d-md-none align-items-center justify-content-between mb-3">
          <button className="btn btn-sm btn-dark rounded-3" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <i className="bi bi-list fs-5"></i>
          </button>
          <span className="fw-bold text-primary">BookNest Admin</span>
          <i className="bi bi-person-circle fs-3 text-primary"></i>
        </div>

        <header className="d-none d-md-flex justify-content-between align-items-start mb-5">
          <div>
            <h1 className="fw-bold m-0" style={{ letterSpacing: '-1px', color: colors.deepBlue }}>
              {activeTab === 'overview' && "Welcome back, Admin"}
              {activeTab === 'books' && "Library Inventory"}
              {activeTab === 'orders' && "Recent Sales"}
              {activeTab === 'users' && "Community"}
              {activeTab === 'add-book' && "New Addition"}
              {activeTab === 'add-category' && "Category Hub"}
            </h1>
            <p className="text-muted mt-1 opacity-75">Manage your BookNest store performance and data.</p>
          </div>
          <div className="bg-white p-1 rounded-circle border" style={aliceBlueShadow}>
              <i className="bi bi-person-circle fs-1 text-primary"></i>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="animate__animated animate__fadeIn">
            <div className="row g-3 mb-4">
              {[
                { label: "Revenue", value: "$4,250", icon: "bi-cash-stack", color: "primary" },
                { label: "Sales", value: "312", icon: "bi-cart-check", color: "success" },
                { label: "Books", value: "84", icon: "bi-book", color: "info" },
                { label: "Growth", value: "+12%", icon: "bi-graph-up-arrow", color: "warning" },
              ].map((stat, i) => (
                <div className="col-6 col-md-3" key={i}>
                  <div className="card border-0 rounded-4 p-3 h-100 bg-white" style={aliceBlueShadow}>
                    <div className="d-flex align-items-center">
                      <div className={`bg-${stat.color} bg-opacity-10 p-2 rounded-4 me-2 text-${stat.color}`}>
                        <i className={`bi ${stat.icon} fs-5`}></i>
                      </div>
                      <div>
                        <small className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.65rem' }}>{stat.label}</small>
                        <h5 className="fw-bold mb-0" style={{ color: colors.deepBlue }}>{stat.value}</h5>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card border-0 rounded-4 p-3 p-md-4 bg-white" style={aliceBlueShadow}>
              <h5 className="fw-bold mb-4" style={{ color: colors.deepBlue }}>Sales Analytics (Weekly)</h5>
              <div style={{ width: '100%', height: 250 }}>
                <ResponsiveContainer>
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.primary} stopOpacity={0.2}/>
                        <stop offset="95%" stopColor={colors.primary} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip contentStyle={{ borderRadius: '15px', border: 'none' }} />
                    <Area type="monotone" dataKey="sales" stroke={colors.primary} strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        <div className={activeTab === 'overview' ? 'd-none' : 'animate__animated animate__fadeIn'}>
          <div className="card border-0 rounded-4 p-0 bg-white" style={aliceBlueShadow}>
            {activeTab === 'books' && <ManageBooks />}
            {activeTab === 'orders' && <ManageOrders />}
            {activeTab === 'users' && <ManageUsers />}
            {activeTab === 'add-book' && <div className="p-3"><AddBook onSuccess={() => setActiveTab('books')} /></div>}
            {activeTab === 'add-category' && <div className="p-3"><AddCategory onSuccess={() => setActiveTab('books')} /></div>}
          </div>
        </div>

      </div>
    </div>
  );
}