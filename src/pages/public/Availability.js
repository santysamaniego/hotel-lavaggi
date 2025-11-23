import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const Availability = () => {
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(1);
  const [roomType, setRoomType] = useState('');
  const [availableRooms, setAvailableRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const roomTypes = [
    { id: 'standard', name: 'Standard', price: 350 },
    { id: 'superior', name: 'Superior', price: 450 },
    { id: 'deluxe', name: 'Deluxe', price: 600 },
    { id: 'suite', name: 'Suite Presidencial', price: 950 },
  ];

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulación de búsqueda de disponibilidad
    setTimeout(() => {
      const mockRooms = [
        { id: '101', number: '101', type: 'Standard', price: 350, available: true },
        { id: '302', number: '302', type: 'Superior', price: 450, available: true },
        { id: '602', number: '602', type: 'Deluxe', price: 600, available: true },
        { id: '701', number: '701', type: 'Suite', price: 950, available: true },
      ];
      
      setAvailableRooms(mockRooms);
      setLoading(false);
    }, 1000);
  };

  const handleSelectRoom = (room) => {
    navigate('/reserva', { 
      state: { 
        room,
        checkIn: checkIn?.toISOString().split('T')[0],
        checkOut: checkOut?.toISOString().split('T')[0],
        guests
      }
    });
  };

  return (
    <div className="availability-page">
      <div className="container">
        <h1>Buscar Disponibilidad</h1>
        
        <form onSubmit={handleSearch} className="availability-form">
          <div className="form-row">
            <div className="form-group">
              <label>Check-in</label>
              <DatePicker
                selected={checkIn}
                onChange={setCheckIn}
                selectsStart
                startDate={checkIn}
                endDate={checkOut}
                minDate={new Date()}
                placeholderText="Selecciona fecha"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Check-out</label>
              <DatePicker
                selected={checkOut}
                onChange={setCheckOut}
                selectsEnd
                startDate={checkIn}
                endDate={checkOut}
                minDate={checkIn || new Date()}
                placeholderText="Selecciona fecha"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Huéspedes</label>
              <select 
                value={guests} 
                onChange={(e) => setGuests(parseInt(e.target.value))}
                required
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'huésped' : 'huéspedes'}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label>Tipo de Habitación</label>
              <select 
                value={roomType} 
                onChange={(e) => setRoomType(e.target.value)}
              >
                <option value="">Todos los tipos</option>
                {roomTypes.map(type => (
                  <option key={type.id} value={type.id}>
                    {type.name} (${type.price}/noche)
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Buscando...' : 'Buscar disponibilidad'}
          </button>
        </form>
        
        {availableRooms.length > 0 && (
          <div className="availability-results">
            <h2>Habitaciones Disponibles</h2>
            
            <div className="rooms-list">
              {availableRooms.map(room => (
                <div key={room.id} className="room-available">
                  <div className="room-info">
                    <h3>Habitación {room.number} - {room.type}</h3>
                    <p>${room.price} por noche</p>
                  </div>
                  
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleSelectRoom(room)}
                  >
                    Seleccionar
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Availability;