// Import React utilities for Context API
import React, { createContext, useState } from 'react';

// Create global AuthContext instance
export const AuthContext = createContext();

// Provider component wrapping application tree
export const AuthProvider = ({ children }) => {
  // State storing authenticated customer object
  const [customer, setCustomer] = useState(null);
  // State storing authorization JWT token string
  const [token, setToken] = useState(null);

  // Method setting auth data upon successful authentication
  const login = (userData, userToken) => {
    setCustomer(userData);
    setToken(userToken);
  };

  // Method clearing global auth states
  const logout = () => {
    setCustomer(null);
    setToken(null);
  };

  return (
    // Expose context parameters to nested consumer components
    <AuthContext.Provider value={{ customer, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};