import React, { useState, useEffect } from 'react';
import { useAuth } from '../../services/auth';
import { getRooms, getGuestRequests } from '../../services/database';
import Sidebar from '../../components/admin/Sidebar';
import StatsCard from '../../components/admin/StatsCard';

const AdminDashboard = () => {
  const [reservations, setReservations] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reservationsData, roomsData, requestsData] = await Promise.all([
          getRooms(),
          getGuestRequests({ status: 'pending' })
        ]);
        
        setReservations(reservationsData);
        setRooms(roomsData);
        setRequests(requestsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Calcular estadísticas
  const occupiedRooms = rooms.filter(room => room.status === 'occupied').length;
  const totalRooms = rooms.length;
  const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;
  
  const confirmedReservations = reservations.filter(r => r.status === 'confirmed').length;
  const pendingRequests = requests.length;

  return (
    <div className="admin-dashboard">
      <Sidebar />
      
      <div className="admin-content">
        <div className="admin-header">
          <h1>Dashboard</h1>
          <p>Bienvenido, {currentUser?.email}</p>
        </div>
        
        {loading ? (
          <div className="loading">Cargando datos...</div>
        ) : (
          <>
            <div className="stats-grid">
              <StatsCard
                title="Ocupación"
                value={`${occupancyRate}%`}
                subtitle={`${occupiedRooms} de ${totalRooms} habitaciones`}
                icon="bed"
                color="primary"
              />
              
              <StatsCard
                title="Reservas Confirmadas"
                value={confirmedReservations}
                subtitle="Reservas activas"
                icon="calendar"
                color="success"
              />
              
              <StatsCard
                title="Solicitudes Pendientes"
                value={pendingRequests}
                subtitle="Por atender"
                icon="request"
                color="warning"
              />
              
              <StatsCard
                title="Ingresos del Mes"
                value="$2,889"
                subtitle="USD confirmados"
                icon="dollar"
                color="info"
              />
            </div>
            
            <div className="dashboard-content">
              <div className="chart-section">
                <h2>Ocupación últimos 7 días</h2>
                {/* Aquí iría el gráfico de Chart.js */}
                <div className="chart-placeholder">
                  Gráfico de ocupación (integrar Chart.js)
                </div>
              </div>
              
              <div className="recent-section">
                <h2>Reservas Recientes</h2>
                <div className="recent-list">
                  {reservations.slice(0, 5).map(reservation => (
                    <div key={reservation.id} className="recent-item">
                      <div className="recent-info">
                        <h4>{reservation.guestName}</h4>
                        <p>Habitación {reservation.roomNumber} - {reservation.checkIn} a {reservation.checkOut}</p>
                      </div>
                      <div className={`status-badge ${reservation.status}`}>
                        {reservation.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;