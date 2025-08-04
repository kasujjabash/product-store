import { Navigate } from 'react-router-dom';
import { isLoggedIn } from '../utils/auth';

/**
 * ProtectedRoute Component
 * Wraps components that require authentication
 * Redirects to login page if user is not logged in
 */
function ProtectedRoute({ children }) {
  // Check if user is logged in
  if (!isLoggedIn()) {
    // Redirect to login page if not authenticated
    return <Navigate to="/login" replace />;
  }

  // Render the protected component if authenticated
  return children;
}

export default ProtectedRoute;
