export default function CategoryCard({ name }) {

  const iconMap = {
    'fiction': 'bi-journal-bookmark-fill',
    'business': 'bi-graph-up-arrow',
    'self development': 'bi-stars',
    'productivity': 'bi-cpu-fill',
    'science': 'bi-microscope',
    'history': 'bi-bank',
    'biography': 'bi-person-badge-fill',
    'romance': 'bi-heart-fill',
    'mystery': 'bi-incognito'
  };
  const selectedIcon = iconMap[name.toLowerCase()] || 'bi-collection-fill';

  return (
    <div 
      className="p-2 rounded-5 h-100 shadow-sm" 
      style={{ backgroundColor: '#f0f8ff', border: '1px solid rgba(67, 97, 238, 0.1)' }}
    >
      <div 
        className="card h-100 border-0 shadow-sm rounded-5 text-center p-4 transition-all bg-white bg-opacity-90" 
        style={{ backdropFilter: 'blur(10px)', cursor: 'pointer' }}
      >
        <div 
          className="bg-primary bg-opacity-10 text-primary rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center shadow-sm" 
          style={{ width: '65px', height: '65px' }}
        >
          <i className={`bi ${selectedIcon} fs-2`}></i>
        </div>

        <h6 className="fw-black text-dark mb-1" style={{ letterSpacing: '-0.5px' }}>
          {name}
        </h6>

        <div className="d-flex align-items-center justify-content-center text-primary fw-bold mt-2" style={{ fontSize: '0.75rem' }}>
          <span className="text-uppercase tracking-wider">Discover</span>
          <i className="bi bi-arrow-right-short ms-1"></i>
        </div>

      </div>
    </div>
  );
}