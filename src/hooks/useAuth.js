import { useState, useEffect } from 'react';
import { initializeApp, deleteApp } from 'firebase/app';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

// Firebase config needed for secondary app instance
const firebaseConfig = {
  apiKey: "AIzaSyDnXgtHlDKALElYkcKRicpmOdnSLACL1p0",
  authDomain: "ketelo-tegalrejo-gedangsari.firebaseapp.com",
  projectId: "ketelo-tegalrejo-gedangsari",
  storageBucket: "ketelo-tegalrejo-gedangsari.firebasestorage.app",
  messagingSenderId: "638709678799",
  appId: "1:638709678799:web:90aa146cbf0f8e82536dba",
  measurementId: "G-0EK64R51YD"
};

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    return signOut(auth);
  };

  /**
   * Register a new admin account using a secondary Firebase app instance.
   * This prevents the current admin from being signed out when
   * createUserWithEmailAndPassword is called (which normally signs in
   * the newly created user on the primary auth instance).
   */
  const registerAdmin = async (email, password) => {
    const secondaryApp = initializeApp(firebaseConfig, 'SecondaryApp');
    const secondaryAuth = getAuth(secondaryApp);
    try {
      const userCredential = await createUserWithEmailAndPassword(secondaryAuth, email, password);
      await signOut(secondaryAuth);
      await deleteApp(secondaryApp);
      return userCredential.user;
    } catch (error) {
      // Clean up secondary app even on error
      try { await deleteApp(secondaryApp); } catch (_) { /* ignore */ }
      throw error;
    }
  };

  return { user, loading, login, logout, registerAdmin };
}
