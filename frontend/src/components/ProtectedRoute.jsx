// Import React context utilities and React Router Navigate component
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// ProtectedRoute component wrapping authenticated views
const ProtectedRoute = ({ children }) => {
  // Extract token from AuthContext
  const { token } = useContext(AuthContext);

  // Redirect unauthenticated users back to home page immediately
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Render protected child components if authenticated
  return children;
};

// Export wrapper component
export default ProtectedRoute;