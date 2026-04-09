import { Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function ProtectedRoute({ roles, children }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/team4/login" replace />;
  if (roles && !roles.includes(currentUser.role)) return <Navigate to={`/team4/${currentUser.role}`} replace />;
  return children;
}
