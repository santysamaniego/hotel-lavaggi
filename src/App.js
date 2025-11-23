import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './services/auth.js'; // ✅ Ya tiene ./
// Páginas públicas
import Home from './pages/public/Home.js'; // ✅ Agregar ./
import Availability from './pages/public/Availability.js'; // ✅ Agregar ./
import ReservationForm from './pages/public/ReservationForm.js'; // ✅ Agregar ./
import Confirmation from './pages/public/Confirmation.js'; // ✅ Agregar ./
// Páginas de administración
import AdminLogin from './pages/admin/Login.js'; // ✅ Agregar ./
import AdminDashboard from './pages/admin/Dashboard.js'; // ✅ Agregar ./
import AdminReservations from './pages/admin/Reservations.js'; // ✅ Agregar ./
import './styles/App.css'; // ✅ Agregar ./
import './styles/Public.css'; // ✅ Agregar ./
import './styles/Admin.css'; // ✅ Agregar ./

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <main>
            <Routes>
              {/* Rutas públicas */}
              <Route path="/" element={<Home />} />
              <Route path="/disponibilidad" element={<Availability />} />
              <Route path="/reserva" element={<ReservationForm />} />
              <Route path="/confirmacion" element={<Confirmation />} />
              
              {/* Rutas de administración */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/reservations" element={<AdminReservations />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;