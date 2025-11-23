import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: '/admin/reservations', label: 'Reservas Activas', icon: 'calendar' },
    { path: '/admin/room-status', label: 'Estado de Habitaciones', icon: 'bed' },
    { path: '/admin/guest-requests', label: 'Solicitudes', icon: 'request' },
    { path: '/admin/payments', label: 'Gestión de Pagos', icon: 'dollar' },
    { path: '/admin/checkin-checkout', label: 'Check-in/Check-out', icon: 'checkin' },
    { path: '/admin/invoice', label: 'Facturación', icon: 'invoice' },
    { path: '/admin/reports', label: 'Reportes', icon: 'reports' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>Hotel Lavaggi Admin</h3>
      </div>
      
      <ul className="sidebar-menu">
        {menuItems.map(item => (
          <li 
            key={item.path} 
            className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <Link to={item.path} className="sidebar-link">
              <span className="icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
        
        <li className="sidebar-item">
          <button className="sidebar-link" onClick={() => {/* logout logic */}}>
            <span className="icon">logout</span>
            <span>Cerrar Sesión</span>
          </button>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;