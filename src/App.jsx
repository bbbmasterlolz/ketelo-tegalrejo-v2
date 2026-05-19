import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useFirestoreData } from './hooks/useFirestoreData';
import { useAuth } from './hooks/useAuth';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Statistics from './components/Statistics';
import Officials from './components/Officials';
import Gallery from './components/Gallery';
import Activities from './components/Activities';
import Potensi from './components/Potensi';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-screen__content">
        <div className="loading-screen__spinner" />
        <p>Memuat data...</p>
      </div>
    </div>
  );
}

function PublicSite() {
  const { profile, pengurus, galeri, agenda, potensi, loading } = useFirestoreData();

  return (
    <div className="app">
      {loading && <LoadingScreen />}
      <Navbar />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Statistics profile={profile} />
        <Officials pengurus={pengurus} />
        <Gallery galeri={galeri} />
        <Activities agenda={agenda} />
        <Potensi potensi={potensi} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicSite />} />
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/admin" element={
        <ProtectedRoute>
          <AdminDashboard />
        </ProtectedRoute>
      } />
    </Routes>
  );
}

export default App;
