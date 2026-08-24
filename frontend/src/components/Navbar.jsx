// Import React and useContext hook to consume AuthContext state
import React, { useContext } from 'react';
// Import Link component for client-side navigation links
import { Link } from 'react-router-dom';
// Import AuthContext object
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  // Extract global context states (customer, token) and action functions (login, logout)
  const { customer, token, login, logout } = useContext(AuthContext);

  return (
    // Navigation bar header container with dark slate theme
    <header className="bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Brand logo link targeting Home */}
        <Link to="/" className="text-2xl font-black text-indigo-400 tracking-wider">
          Quick<span className="text-orange-500">Bite</span>
        </Link>
        
        {/* Navigation routes */}
        <nav className="flex items-center gap-6 font-medium text-slate-300">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <Link to="/restaurants" className="hover:text-white transition-colors">Restaurants</Link>
          <Link to="/order" className="hover:text-white transition-colors">Order</Link>
          <Link to="/admin" className="hover:text-white transition-colors">Admin Panel</Link>
        </nav>
        
        {/* Conditional authentication controls */}
        <div>
          {token ? (
            // Render user details and logout button if token exists in global context
            <div className="flex items-center gap-3">
              <span className="text-sm bg-slate-800 px-3 py-1 rounded-full text-indigo-300 border border-slate-700">
                👤 {customer?.name}
              </span>
              <button 
                onClick={logout} 
                className="bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            // Render mock login trigger button if user is unauthenticated
            <button 
              onClick={() => login({ name: 'John Doe', email: 'john@example.com' }, 'mock-jwt-token-exam')} 
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-semibold shadow-md transition-all cursor-pointer"
            >
              Mock Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

// Export Navbar component
export default Navbar;