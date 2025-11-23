import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

// Operaciones CRUD para reservas
export const addReservation = async (reservationData) => {
  try {
    const docRef = await addDoc(collection(db, 'reservations'), {
      ...reservationData,
      createdAt: Timestamp.now(),
      status: 'pending'
    });
    return docRef.id;
  } catch (error) {
    throw new Error('Error creating reservation: ' + error.message);
  }
};

export const getReservation = async (id) => {
  try {
    const docRef = doc(db, 'reservations', id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      throw new Error('Reserva no encontrada');
    }
  } catch (error) {
    throw new Error('Error fetching reservation: ' + error.message);
  }
};

export const updateReservation = async (id, updates) => {
  try {
    const reservationRef = doc(db, 'reservations', id);
    await updateDoc(reservationRef, updates);
  } catch (error) {
    throw new Error('Error updating reservation: ' + error.message);
  }
};

export const deleteReservation = async (id) => {
  try {
    await deleteDoc(doc(db, 'reservations', id));
  } catch (error) {
    throw new Error('Error deleting reservation: ' + error.message);
  }
};

// Operaciones para habitaciones
export const getRooms = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'rooms'));
    const rooms = [];
    
    querySnapshot.forEach((doc) => {
      rooms.push({ id: doc.id, ...doc.data() });
    });
    
    return rooms;
  } catch (error) {
    throw new Error('Error fetching rooms: ' + error.message);
  }
};

export const getAvailableRooms = async (checkIn, checkOut, roomType = '') => {
  try {
    // Primero obtener todas las reservas que se superponen con las fechas
    const reservationsQuery = query(
      collection(db, 'reservations'),
      where('status', 'in', ['pending', 'confirmed']),
      where('checkIn', '<=', checkOut),
      where('checkOut', '>=', checkIn)
    );
    
    const reservationsSnapshot = await getDocs(reservationsQuery);
    const occupiedRoomNumbers = new Set();
    
    reservationsSnapshot.forEach(doc => {
      occupiedRoomNumbers.add(doc.data().roomNumber);
    });
    
    // Luego obtener todas las habitaciones
    let roomsQuery = collection(db, 'rooms');
    if (roomType) {
      roomsQuery = query(roomsQuery, where('type', '==', roomType));
    }
    
    const roomsSnapshot = await getDocs(roomsQuery);
    const availableRooms = [];
    
    roomsSnapshot.forEach(doc => {
      const room = { id: doc.id, ...doc.data() };
      if (!occupiedRoomNumbers.has(room.number)) {
        availableRooms.push(room);
      }
    });
    
    return availableRooms;
  } catch (error) {
    throw new Error('Error fetching available rooms: ' + error.message);
  }
};

export const updateRoomStatus = async (id, status) => {
  try {
    const roomRef = doc(db, 'rooms', id);
    await updateDoc(roomRef, { status });
  } catch (error) {
    throw new Error('Error updating room status: ' + error.message);
  }
};

// Operaciones para solicitudes de huéspedes
export const addGuestRequest = async (requestData) => {
  try {
    const docRef = await addDoc(collection(db, 'guestRequests'), {
      ...requestData,
      createdAt: Timestamp.now(),
      status: 'pending'
    });
    return docRef.id;
  } catch (error) {
    throw new Error('Error creating guest request: ' + error.message);
  }
};

export const getGuestRequests = async (filters = {}) => {
  try {
    let q = collection(db, 'guestRequests');
    
    if (filters.status) {
      q = query(q, where('status', '==', filters.status));
    }
    
    q = query(q, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    const requests = [];
    
    querySnapshot.forEach((doc) => {
      requests.push({ id: doc.id, ...doc.data() });
    });
    
    return requests;
  } catch (error) {
    throw new Error('Error fetching guest requests: ' + error.message);
  }
};

export const updateGuestRequest = async (id, updates) => {
  try {
    const requestRef = doc(db, 'guestRequests', id);
    await updateDoc(requestRef, updates);
  } catch (error) {
    throw new Error('Error updating guest request: ' + error.message);
  }
};

// Operaciones para pagos
export const addPayment = async (paymentData) => {
  try {
    const docRef = await addDoc(collection(db, 'payments'), {
      ...paymentData,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    throw new Error('Error creating payment: ' + error.message);
  }
};

export const getPayments = async (filters = {}) => {
  try {
    let q = collection(db, 'payments');
    
    if (filters.reservationId) {
      q = query(q, where('reservationId', '==', filters.reservationId));
    }
    
    q = query(q, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    const payments = [];
    
    querySnapshot.forEach((doc) => {
      payments.push({ id: doc.id, ...doc.data() });
    });
    
    return payments;
  } catch (error) {
    throw new Error('Error fetching payments: ' + error.message);
  }
};