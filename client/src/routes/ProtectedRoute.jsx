import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  // Wait for the saved token to be checked, otherwise a refresh would flash the login page
  if (loading) {
    return (
      <main className="auth-page">
        <p className="page-subtitle">Loading…</p>
      </main>
    );
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
