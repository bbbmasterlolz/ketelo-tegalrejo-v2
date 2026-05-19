import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// TODO: Replace with your actual Firebase config from Firebase Console
// Go to: Firebase Console > Project Settings > General > Your apps > Firebase SDK snippet
const firebaseConfig = {
  apiKey: "AIzaSyC8u0YZ0NRRJxjEYX5RwMdlUwUx1MH3cfA",
  authDomain: "ketelo-tegalrejo.firebaseapp.com",
  projectId: "ketelo-tegalrejo",
  storageBucket: "ketelo-tegalrejo.firebasestorage.app",
  messagingSenderId: "41122558498",
  appId: "1:41122558498:web:5edee8641d447046e3907b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
