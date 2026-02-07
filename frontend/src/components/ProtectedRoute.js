import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export default function ProtectedRoute({ children }) {
  const { currentUser, firebaseConfigured } = useAuth();

  // If Firebase is not configured, allow access (for development)
  if (!firebaseConfigured) {
    return children;
  }

  // If Firebase is configured but user is not logged in, redirect to login
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}