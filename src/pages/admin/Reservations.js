import React, { useState, useEffect } from 'react';
import { updateReservation } from '../../services/database';
import Sidebar from '../../components/admin/Sidebar';

const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    search: ''
  });

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    try {
      
    } catch (error) {
      console.error('Error loading reservations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (reservationId, newStatus) => {
    try {
      await updateReservation(reservationId, { status: newStatus });
      // Actualizar la lista local
      setReservations(prev => prev.map(res => 
        res.id === reservationId ? { ...res, status: newStatus } : res
      ));
    } catch (error) {
      console.error('Error updating reservation:', error);
    }
  };

  const filteredReservations = reservations.filter(reservation => {
    const matchesStatus = !filters.status || reservation.status === filters.status;
    const matchesSearch = !filters.search || 
      reservation.guestName.toLowerCase().includes(filters.search.toLowerCase()) ||
      reservation.roomNumber.includes(filters.search);
    
    return matchesStatus && matchesSearch;
  });

  if (loading) {
    return (
      <div className="admin-dashboard">
        <Sidebar />
        <div className="admin-content">
          <div className="loading">Cargando reservas...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <Sidebar />
      
      <div className="admin-content">
        <div className="admin-header">
          <h1>Gestión de Reservas</h1>
          <p>Administra todas las reservas del hotel</p>
        </div>
        
        {/* Filtros */}
        <div className="filters">
          <div className="filter-group">
            <label>Filtrar por estado:</label>
            <select 
              value={filters.status} 
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">Todos</option>
              <option value="pending">Pendiente</option>
              <option value="confirmed">Confirmada</option>
              <option value="cancelled">Cancelada</option>
              <option value="completed">Completada</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>Buscar:</label>
            <input
              type="text"
              placeholder="Nombre o habitación..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>
        </div>
        
        {/* Tabla de reservas */}
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Reserva #</th>
                <th>Cliente</th>
                <th>Habitación</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Estado</th>
                <th>Pago</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredReservations.map(reservation => (
                <tr key={reservation.id}>
                  <td>#{reservation.id.slice(-4)}</td>
                  <td>{reservation.guestName}</td>
                  <td>{reservation.roomNumber} ({reservation.roomType})</td>
                  <td>{new Date(reservation.checkIn).toLocaleDateString()}</td>
                  <td>{new Date(reservation.checkOut).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${reservation.status}`}>
                      {reservation.status}
                    </span>
                  </td>
                  <td>{reservation.paymentMethod}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn btn-sm btn-info"
                        onClick={() => {/* Ver detalles */}}
                      >
                        Ver
                      </button>
                      
                      <button 
                        className="btn btn-sm btn-warning"
                        onClick={() => {/* Editar */}}
                      >
                        Editar
                      </button>
                      
                      {reservation.status !== 'cancelled' && (
                        <button 
                          className="btn btn-sm btn-danger"
                          onClick={() => handleStatusChange(reservation.id, 'cancelled')}
                        >
                          Cancelar
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredReservations.length === 0 && (
            <div className="empty-state">
              <p>No se encontraron reservas</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminReservations;