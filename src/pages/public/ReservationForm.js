import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { addReservation } from '../../services/database';

const ReservationForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { room, checkIn: initialCheckIn, checkOut: initialCheckOut, guests: initialGuests } = location.state || {};
  
  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    phone: '',
    document: '',
    country: 'Argentina',
    specialRequests: '',
    bedType: 'Matrimonial',
    preferredFloor: '',
    includeWiFi: false,
    includeBreakfast: false,
    includeRoomService: false,
    paymentMethod: 'MercadoPago',
    acceptTerms: false,
    receivePromotions: false
  });
  
  const [checkIn, setCheckIn] = useState(initialCheckIn ? new Date(initialCheckIn) : null);
  const [checkOut, setCheckOut] = useState(initialCheckOut ? new Date(initialCheckOut) : null);
  const [guests, setGuests] = useState(initialGuests || 1);
  const [nights, setNights] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [basePrice, setBasePrice] = useState(0);
  const [additionalServices, setAdditionalServices] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!room) {
      navigate('/disponibilidad');
      return;
    }

    if (checkIn && checkOut) {
      const diffTime = checkOut - checkIn;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setNights(diffDays);
      
      // Calcular precio base
      const base = diffDays * room.price;
      setBasePrice(base);
      
      // Calcular servicios adicionales
      let services = 0;
      if (formData.includeWiFi) services += 10 * diffDays;
      if (formData.includeBreakfast) services += 15 * diffDays * guests;
      if (formData.includeRoomService) services += 20 * diffDays;
      
      setAdditionalServices(services);
      setTotalPrice(base + services);
    }
  }, [room, checkIn, checkOut, guests, formData.includeWiFi, formData.includeBreakfast, formData.includeRoomService]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.guestName.trim()) newErrors.guestName = 'Nombre completo es requerido';
    if (!formData.email.trim()) newErrors.email = 'Email es requerido';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email no válido';
    if (!formData.phone.trim()) newErrors.phone = 'Teléfono es requerido';
    if (!formData.document.trim()) newErrors.document = 'Documento es requerido';
    if (!checkIn) newErrors.checkIn = 'Fecha de check-in es requerida';
    if (!checkOut) newErrors.checkOut = 'Fecha de check-out es requerida';
    if (checkIn && checkOut && checkIn >= checkOut) newErrors.checkOut = 'Check-out debe ser después del check-in';
    if (!formData.acceptTerms) newErrors.acceptTerms = 'Debes aceptar los términos y condiciones';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Limpiar error del campo cuando se modifica
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      const reservationData = {
        ...formData,
        roomNumber: room.number,
        roomType: room.type,
        checkIn: checkIn.toISOString().split('T')[0],
        checkOut: checkOut.toISOString().split('T')[0],
        guests,
        nights,
        basePrice,
        additionalServices,
        totalPrice,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      
      const reservationId = await addReservation(reservationData);
      navigate('/confirmacion', { 
        state: { 
          reservationId, 
          ...reservationData,
          confirmationNumber: `HL-${new Date().getTime().toString().slice(-6)}`
        } 
      });
    } catch (error) {
      console.error('Error creating reservation:', error);
      alert('Error al crear la reserva. Por favor, intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = () => {
    const draftData = {
      ...formData,
      room,
      checkIn: checkIn ? checkIn.toISOString().split('T')[0] : '',
      checkOut: checkOut ? checkOut.toISOString().split('T')[0] : '',
      guests
    };
    
    localStorage.setItem('reservationDraft', JSON.stringify(draftData));
    alert('Reserva guardada como borrador. Puedes continuar más tarde.');
  };

  const loadDraft = () => {
    const draft = localStorage.getItem('reservationDraft');
    if (draft) {
      const draftData = JSON.parse(draft);
      setFormData(prev => ({
        ...prev,
        guestName: draftData.guestName || '',
        email: draftData.email || '',
        phone: draftData.phone || '',
        document: draftData.document || '',
        country: draftData.country || 'Argentina',
        specialRequests: draftData.specialRequests || '',
        bedType: draftData.bedType || 'Matrimonial',
        preferredFloor: draftData.preferredFloor || '',
        includeWiFi: draftData.includeWiFi || false,
        includeBreakfast: draftData.includeBreakfast || false,
        includeRoomService: draftData.includeRoomService || false,
        paymentMethod: draftData.paymentMethod || 'MercadoPago',
        acceptTerms: draftData.acceptTerms || false,
        receivePromotions: draftData.receivePromotions || false
      }));
      
      if (draftData.checkIn) setCheckIn(new Date(draftData.checkIn));
      if (draftData.checkOut) setCheckOut(new Date(draftData.checkOut));
      if (draftData.guests) setGuests(draftData.guests);
    }
  };

  if (!room) {
    return (
      <div className="container">
        <div className="error-message">
          <h2>No se encontraron datos de reserva</h2>
          <p>Por favor, comienza desde la página de búsqueda de disponibilidad.</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/disponibilidad')}
          >
            Buscar disponibilidad
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="reservation-form-page">
      <div className="container">
        <h1>Completar Reserva</h1>
        
        <div className="reservation-summary">
          <h3>Resumen de tu selección:</h3>
          <p><strong>Habitación:</strong> {room.number} - {room.type}</p>
          <p><strong>Precio por noche:</strong> ${room.price}</p>
          {checkIn && <p><strong>Check-in:</strong> {checkIn.toLocaleDateString()}</p>}
          {checkOut && <p><strong>Check-out:</strong> {checkOut.toLocaleDateString()}</p>}
          {nights > 0 && <p><strong>Noches:</strong> {nights}</p>}
          <p><strong>Huéspedes:</strong> {guests}</p>
        </div>

        <button 
          className="btn btn-secondary btn-sm"
          onClick={loadDraft}
          style={{ marginBottom: '20px' }}
        >
          Cargar borrador guardado
        </button>
        
        <form onSubmit={handleSubmit} className="reservation-form">
          {/* Sección 1: Datos del Huésped */}
          <section className="form-section">
            <h2>Datos del Huésped</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Nombre completo *</label>
                <input
                  type="text"
                  name="guestName"
                  value={formData.guestName}
                  onChange={handleInputChange}
                  className={errors.guestName ? 'error' : ''}
                />
                {errors.guestName && <span className="error-text">{errors.guestName}</span>}
              </div>
              
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Teléfono *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
              
              <div className="form-group">
                <label>Documento/DNI *</label>
                <input
                  type="text"
                  name="document"
                  value={formData.document}
                  onChange={handleInputChange}
                  className={errors.document ? 'error' : ''}
                />
                {errors.document && <span className="error-text">{errors.document}</span>}
              </div>
            </div>
            
            <div className="form-group">
              <label>País</label>
              <select
                name="country"
                value={formData.country}
                onChange={handleInputChange}
              >
                <option value="Argentina">Argentina</option>
                <option value="Uruguay">Uruguay</option>
                <option value="Brasil">Brasil</option>
                <option value="Chile">Chile</option>
                <option value="Paraguay">Paraguay</option>
                <option value="Bolivia">Bolivia</option>
                <option value="Otro">Otro</option>
              </select>
            </div>
          </section>
          
          {/* Sección 2: Fechas y Huéspedes */}
          <section className="form-section">
            <h2>Fechas y Huéspedes</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Check-in *</label>
                <DatePicker
                  selected={checkIn}
                  onChange={setCheckIn}
                  selectsStart
                  startDate={checkIn}
                  endDate={checkOut}
                  minDate={new Date()}
                  placeholderText="Selecciona fecha"
                  className={errors.checkIn ? 'error' : ''}
                />
                {errors.checkIn && <span className="error-text">{errors.checkIn}</span>}
              </div>
              
              <div className="form-group">
                <label>Check-out *</label>
                <DatePicker
                  selected={checkOut}
                  onChange={setCheckOut}
                  selectsEnd
                  startDate={checkIn}
                  endDate={checkOut}
                  minDate={checkIn || new Date()}
                  placeholderText="Selecciona fecha"
                  className={errors.checkOut ? 'error' : ''}
                />
                {errors.checkOut && <span className="error-text">{errors.checkOut}</span>}
              </div>
            </div>
            
            <div className="form-group">
              <label>Número de huéspedes *</label>
              <select 
                value={guests} 
                onChange={(e) => setGuests(parseInt(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'huésped' : 'huéspedes'}
                  </option>
                ))}
              </select>
            </div>
          </section>
          
          {/* Sección 3: Preferencias Especiales */}
          <section className="form-section">
            <h2>Preferencias Especiales</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Tipo de cama</label>
                <select
                  name="bedType"
                  value={formData.bedType}
                  onChange={handleInputChange}
                >
                  <option value="Matrimonial">Matrimonial</option>
                  <option value="Individuales">Individuales (2 camas)</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Piso preferido (opcional)</label>
                <input
                  type="number"
                  name="preferredFloor"
                  value={formData.preferredFloor}
                  onChange={handleInputChange}
                  min="1"
                  max="7"
                  placeholder="1-7"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Observaciones especiales</label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleInputChange}
                rows="3"
                placeholder="Alergias, necesidades especiales, celebración especial, etc."
              />
            </div>
            
            <div className="checkbox-group">
              <h4>Servicios Adicionales</h4>
              
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="includeWiFi"
                  checked={formData.includeWiFi}
                  onChange={handleInputChange}
                />
                <span className="checkmark"></span>
                WiFi premium (+$10 por noche)
              </label>
              
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="includeBreakfast"
                  checked={formData.includeBreakfast}
                  onChange={handleInputChange}
                />
                <span className="checkmark"></span>
                Desayuno buffet (+$15 por persona por noche)
              </label>
              
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="includeRoomService"
                  checked={formData.includeRoomService}
                  onChange={handleInputChange}
                />
                <span className="checkmark"></span>
                Room service básico (+$20 por noche)
              </label>
            </div>
          </section>
          
          {/* Sección 4: Método de Pago */}
          <section className="form-section">
            <h2>Método de Pago</h2>
            
            <div className="payment-methods">
              <label className="radio-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="MercadoPago"
                  checked={formData.paymentMethod === 'MercadoPago'}
                  onChange={handleInputChange}
                />
                <span className="radiomark"></span>
                Mercado Pago
              </label>
              
              <label className="radio-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Transferencia"
                  checked={formData.paymentMethod === 'Transferencia'}
                  onChange={handleInputChange}
                />
                <span className="radiomark"></span>
                Transferencia Bancaria
              </label>
              
              <label className="radio-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Efectivo"
                  checked={formData.paymentMethod === 'Efectivo'}
                  onChange={handleInputChange}
                />
                <span className="radiomark"></span>
                Efectivo
              </label>
              
              <label className="radio-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="ContraReembolso"
                  checked={formData.paymentMethod === 'ContraReembolso'}
                  onChange={handleInputChange}
                />
                <span className="radiomark"></span>
                Contra-reembolso
              </label>
            </div>
          </section>
          
          {/* Sección 5: Resumen de Precios */}
          <section className="form-section">
            <h2>Resumen de Precios</h2>
            
            <div className="price-summary">
              <div className="price-row">
                <span>Alojamiento ({nights} noches × ${room.price})</span>
                <span>${basePrice}</span>
              </div>
              
              {additionalServices > 0 && (
                <div className="price-row">
                  <span>Servicios adicionales</span>
                  <span>+${additionalServices}</span>
                </div>
              )}
              
              <div className="price-row total">
                <span>Total</span>
                <span>${totalPrice}</span>
              </div>
            </div>
          </section>
          
          {/* Sección 6: Términos y Condiciones */}
          <section className="form-section">
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleInputChange}
                  className={errors.acceptTerms ? 'error' : ''}
                />
                <span className="checkmark"></span>
                Acepto los términos y condiciones *
              </label>
              {errors.acceptTerms && <span className="error-text">{errors.acceptTerms}</span>}
              
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="receivePromotions"
                  checked={formData.receivePromotions}
                  onChange={handleInputChange}
                />
                <span className="checkmark"></span>
                Deseo recibir promociones y ofertas especiales
              </label>
            </div>
            
            <div className="terms-info">
              <p>
                * Al hacer clic en "Confirmar reserva", aceptas nuestras{' '}
                <a href="/terminos" target="_blank" rel="noopener noreferrer">
                  condiciones de reserva
                </a>
                {' '}y nuestra{' '}
                <a href="/privacidad" target="_blank" rel="noopener noreferrer">
                  política de privacidad
                </a>.
              </p>
            </div>
          </section>
          
          {/* Botones de acción */}
          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => navigate('/disponibilidad')}
            >
              Cancelar
            </button>
            
            <button 
              type="button" 
              className="btn btn-warning"
              onClick={handleSaveDraft}
            >
              Guardar como borrador
            </button>
            
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Procesando...' : `Confirmar reserva - $${totalPrice}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReservationForm;