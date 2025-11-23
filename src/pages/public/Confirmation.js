import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';

const Confirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const reservationData = location.state;
  
  const [confirmationNumber, setConfirmationNumber] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!reservationData) {
      navigate('/');
      return;
    }
    
    // Generar número de confirmación único
    const generateConfirmationNumber = () => {
      const timestamp = new Date().getTime().toString().slice(-6);
      const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
      return `HL-${timestamp}${random}`;
    };
    
    setConfirmationNumber(generateConfirmationNumber());
  }, [reservationData, navigate]);

  const downloadConfirmation = () => {
    setLoading(true);
    
    const doc = new jsPDF();
    
    // Encabezado
    doc.setFontSize(20);
    doc.setTextColor(56, 81, 47); // Verde oscuro
    doc.text('Hotel Lavaggi', 105, 20, { align: 'center' });
    
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('Confirmación de Reserva', 105, 30, { align: 'center' });
    
    // Información de la reserva
    doc.setFontSize(12);
    doc.text(`Número de confirmación: ${confirmationNumber}`, 20, 50);
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 20, 60);
    
    // Datos del huésped
    doc.text('Datos del Huésped:', 20, 80);
    doc.text(`Nombre: ${reservationData.guestName}`, 30, 90);
    doc.text(`Email: ${reservationData.email}`, 30, 100);
    doc.text(`Teléfono: ${reservationData.phone}`, 30, 110);
    doc.text(`Documento: ${reservationData.document}`, 30, 120);
    
    // Detalles de la reserva
    doc.text('Detalles de la Reserva:', 20, 140);
    doc.text(`Habitación: ${reservationData.roomNumber} - ${reservationData.roomType}`, 30, 150);
    doc.text(`Check-in: ${new Date(reservationData.checkIn).toLocaleDateString()}`, 30, 160);
    doc.text(`Check-out: ${new Date(reservationData.checkOut).toLocaleDateString()}`, 30, 170);
    doc.text(`Noches: ${reservationData.nights}`, 30, 180);
    doc.text(`Huéspedes: ${reservationData.guests}`, 30, 190);
    doc.text(`Total: $${reservationData.totalPrice}`, 30, 200);
    
    // Método de pago
    doc.text(`Método de pago: ${reservationData.paymentMethod}`, 20, 220);
    
    // Pie de página
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('Gracias por elegir Hotel Lavaggi. ¡Esperamos verte pronto!', 105, 280, { align: 'center' });
    
    // Guardar PDF
    doc.save(`confirmacion-${confirmationNumber}.pdf`);
    setLoading(false);
  };

  const sendEmailConfirmation = () => {
    setLoading(true);
    // Simular envío de email
    setTimeout(() => {
      alert('Confirmación enviada por email correctamente');
      setLoading(false);
    }, 2000);
  };

  if (!reservationData) {
    return null;
  }

  return (
    <div className="confirmation-page">
      <div className="container">
        <div className="confirmation-card">
          <div className="confirmation-header">
            <h1>¡Reserva Confirmada!</h1>
            <p>Gracias por elegir Hotel Lavaggi</p>
          </div>
          
          <div className="confirmation-details">
            <div className="detail-section">
              <h2>Datos de la Reserva</h2>
              <div className="detail-grid">
                <div className="detail-item">
                  <span>Número de confirmación:</span>
                  <strong>{confirmationNumber}</strong>
                </div>
                <div className="detail-item">
                  <span>Huésped:</span>
                  <span>{reservationData.guestName}</span>
                </div>
                <div className="detail-item">
                  <span>Habitación:</span>
                  <span>{reservationData.roomNumber} - {reservationData.roomType}</span>
                </div>
                <div className="detail-item">
                  <span>Check-in:</span>
                  <span>{new Date(reservationData.checkIn).toLocaleDateString()}</span>
                </div>
                <div className="detail-item">
                  <span>Check-out:</span>
                  <span>{new Date(reservationData.checkOut).toLocaleDateString()}</span>
                </div>
                <div className="detail-item">
                  <span>Noches:</span>
                  <span>{reservationData.nights}</span>
                </div>
                <div className="detail-item">
                  <span>Huéspedes:</span>
                  <span>{reservationData.guests}</span>
                </div>
                <div className="detail-item">
                  <span>Total:</span>
                  <strong>${reservationData.totalPrice}</strong>
                </div>
                <div className="detail-item">
                  <span>Método de pago:</span>
                  <span>{reservationData.paymentMethod}</span>
                </div>
              </div>
            </div>
            
            <div className="detail-section">
              <h2>Próximos pasos</h2>
              <ul>
                <li>Recibirás un email de confirmación con todos los detalles</li>
                <li>Presenta tu documento de identidad al check-in</li>
                <li>Check-in a partir de las 15:00 hs</li>
                <li>Check-out antes de las 11:00 hs</li>
              </ul>
            </div>
          </div>
          
          <div className="confirmation-actions">
            <button 
              className="btn btn-primary"
              onClick={downloadConfirmation}
              disabled={loading}
            >
              {loading ? 'Generando...' : 'Descargar confirmación'}
            </button>
            
            <button 
              className="btn btn-secondary"
              onClick={sendEmailConfirmation}
              disabled={loading}
            >
              {loading ? 'Enviando...' : 'Enviar por email'}
            </button>
            
            <button 
              className="btn btn-success"
              onClick={() => navigate('/')}
            >
              Volver al inicio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;