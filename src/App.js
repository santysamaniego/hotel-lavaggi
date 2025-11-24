import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './services/auth.js';

// Importar componentes comunes
import Header from './components/common/Header/Header.js';
import Footer from './components/common/Footer/Footer.js';

// Páginas públicas
import Home from './pages/public/Home.js';
import Rooms from './pages/public/Rooms.js';
import Services from './pages/public/Services.js';
import Gastronomy from './pages/public/Gastronomy.js';
import Availability from './pages/public/Availability.js';
import ReservationForm from './pages/public/ReservationForm.js';
import Confirmation from './pages/public/Confirmation.js';
import Contact from './pages/public/Contact.js';

// Páginas de administración
import AdminLogin from './pages/admin/Login.js';
import AdminDashboard from './pages/admin/Dashboard.js';
import AdminReservations from './pages/admin/Reservations.js';
import AdminRoomStatus from './pages/admin/RoomStatus.js';
import AdminGuestRequests from './pages/admin/GuestRequests.js';
import AdminPayments from './pages/admin/Payments.js';
import AdminCheckInOut from './pages/admin/CheckInOut.js';
import AdminInvoice from './pages/admin/Invoice.js';
import AdminReports from './pages/admin/Reports.js';

// Importar estilos globales y componentes
import './styles/globals.css';
import './styles/App.css';
import './styles/Public.css';
import './styles/Admin.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Header />
          <main>
            <Routes>
              {/* Rutas públicas */}
              <Route path="/" element={<Home />} />
              <Route path="/habitaciones" element={<Rooms />} />
              <Route path="/servicios" element={<Services />} />
              <Route path="/gastronomia" element={<Gastronomy />} />
              <Route path="/disponibilidad" element={<Availability />} />
              <Route path="/reserva" element={<ReservationForm />} />
              <Route path="/confirmacion" element={<Confirmation />} />
              <Route path="/contacto" element={<Contact />} />
              
              {/* Rutas de administración */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/reservations" element={<AdminReservations />} />
              <Route path="/admin/room-status" element={<AdminRoomStatus />} />
              <Route path="/admin/guest-requests" element={<AdminGuestRequests />} />
              <Route path="/admin/payments" element={<AdminPayments />} />
              <Route path="/admin/checkin-checkout" element={<AdminCheckInOut />} />
              <Route path="/admin/invoice" element={<AdminInvoice />} />
              <Route path="/admin/reports" element={<AdminReports />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;