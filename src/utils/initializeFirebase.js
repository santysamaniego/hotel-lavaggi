import { db } from '../services/firebase.js';
import { collection, addDoc } from 'firebase/firestore';

export const initializeFirebaseData = async () => {
  try {
    // Verificar si ya existen datos
    const roomsSnapshot = await collection(db, 'rooms').get();
    
    if (roomsSnapshot.empty) {
      // Crear habitaciones
      const rooms = [
        // Pisos 1-3: Standard
        { number: '101', floor: 1, type: 'Standard', price: 350, status: 'available' },
        { number: '102', floor: 1, type: 'Standard', price: 350, status: 'available' },
        { number: '201', floor: 2, type: 'Standard', price: 350, status: 'available' },
        { number: '202', floor: 2, type: 'Standard', price: 350, status: 'available' },
        { number: '301', floor: 3, type: 'Standard', price: 350, status: 'available' },
        { number: '302', floor: 3, type: 'Standard', price: 350, status: 'available' },
        
        // Pisos 4-5: Superior
        { number: '401', floor: 4, type: 'Superior', price: 450, status: 'available' },
        { number: '402', floor: 4, type: 'Superior', price: 450, status: 'available' },
        { number: '501', floor: 5, type: 'Superior', price: 450, status: 'available' },
        { number: '502', floor: 5, type: 'Superior', price: 450, status: 'available' },
        
        // Piso 6: Deluxe
        { number: '601', floor: 6, type: 'Deluxe', price: 600, status: 'available' },
        { number: '602', floor: 6, type: 'Deluxe', price: 600, status: 'available' },
        { number: '603', floor: 6, type: 'Deluxe', price: 600, status: 'available' },
        { number: '604', floor: 6, type: 'Deluxe', price: 600, status: 'available' },
        
        // Piso 7: Suite
        { number: '701', floor: 7, type: 'Suite', price: 950, status: 'available' },
        { number: '702', floor: 7, type: 'Suite', price: 950, status: 'available' },
        { number: '703', floor: 7, type: 'Suite', price: 950, status: 'available' }
      ];

      for (const room of rooms) {
        await addDoc(collection(db, 'rooms'), room);
      }

      // Crear usuario admin por defecto (en Authentication de Firebase)
      console.log('Datos iniciales creados exitosamente');
    }
  } catch (error) {
    console.error('Error inicializando datos:', error);
  }
};