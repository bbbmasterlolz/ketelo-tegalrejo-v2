import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// TODO: Replace with your actual Firebase config from Firebase Console
// Go to: Firebase Console > Project Settings > General > Your apps > Firebase SDK snippet
const firebaseConfig = {
  apiKey: "AIzaSyDnXgtHlDKALElYkcKRicpmOdnSLACL1p0",
  authDomain: "ketelo-tegalrejo-gedangsari.firebaseapp.com",
  projectId: "ketelo-tegalrejo-gedangsari",
  storageBucket: "ketelo-tegalrejo-gedangsari.firebasestorage.app",
  messagingSenderId: "638709678799",
  appId: "1:638709678799:web:90aa146cbf0f8e82536dba",
  measurementId: "G-0EK64R51YD"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
