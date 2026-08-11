
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ProtectedRoute() {
  const token = useAppSelector((state) => state.auth.token);
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
