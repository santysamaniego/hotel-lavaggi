import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyC5TSWzfZVEWxK80tysrpoxO-PFnju2b0A",
  authDomain: "hotel-lavaggi.firebaseapp.com",
  projectId: "hotel-lavaggi",
  storageBucket: "hotel-lavaggi.firebasestorage.app",
  messagingSenderId: "744214257102",
  appId: "1:744214257102:web:2967dfdda831160d469f9f",
  measurementId: "G-PB16XKGT9N"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;