import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const AdminSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(window.innerWidth < 768);
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: 'bi-grid-1x2-fill', path: '/admin-dashboard' },
    { name: 'Inventory', icon: 'bi-book-half', path: '/admin/inventory' },
    { name: 'Add Book', icon: 'bi-plus-circle-fill', path: '/admin/add-book' },
    { name: 'Add Category', icon: 'bi-tags-fill', path: '/admin/add-category' },
    { name: 'Orders', icon: 'bi-cart-check-fill', path: '/admin/orders' },
    { name: 'Users', icon: 'bi-people-fill', path: '/admin/users' },
  ];

  return (
    <div className={`d-flex flex-column flex-shrink-0 p-3 bg-dark text-white vh-100 shadow-lg sticky-top transition-all ${isCollapsed ? 'width-80' : 'width-280'}`} 
         style={{ transition: '0.3s', width: isCollapsed ? '80px' : '260px' }}>
      
      <div className="d-flex align-items-center justify-content-between mb-4 px-2">
        {!isCollapsed && <span className="fs-4 fw-bold text-primary">BookNest <small className="text-white-50 fs-6">Admin</small></span>}
        <button className="btn btn-sm btn-outline-light border-0" onClick={() => setIsCollapsed(!isCollapsed)}>
          <i className={`bi ${isCollapsed ? 'bi-text-indent-left' : 'bi-text-indent-right'} fs-4`}></i>
        </button>
      </div>

      <ul className="nav nav-pills flex-column mb-auto">
        {menuItems.map((item) => (
          <li className="nav-item mb-2" key={item.name}>
            <Link to={item.path} 
              className={`nav-link d-flex align-items-center py-3 rounded-3 text-white ${location.pathname === item.path ? 'bg-primary active shadow' : 'opacity-75 hover-opacity-100'}`}>
              <i className={`bi ${item.icon} me-3 fs-5`}></i>
              {!isCollapsed && <span>{item.name}</span>}
            </Link>
          </li>
        ))}
      </ul>
      
      <hr className="opacity-25" />
      
      <div className="dropdown px-2 pb-3">
        <button className="btn btn-danger w-100 rounded-pill d-flex align-items-center justify-content-center py-2 shadow-sm">
          <i className="bi bi-box-arrow-right me-2"></i>
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;