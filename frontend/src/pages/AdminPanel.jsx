// Import React library
import React from 'react';

// AdminPanel component designed to be lazy-loaded using React.lazy + Suspense
const AdminPanel = () => {
  return (
    // Container layout for admin controls
    <div className="max-w-4xl mx-auto py-12 px-4">
      {/* Dark card container with rounded corners and elevated shadow */}
      <div className="bg-indigo-900 text-white p-8 rounded-2xl shadow-lg">
        {/* Badge indicating code-splitting / lazy loading status */}
        <span className="bg-indigo-700 text-indigo-200 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
          Lazy Loaded Admin Module
        </span>
        
        {/* Panel Heading */}
        <h2 className="text-3xl font-extrabold mt-4 mb-2">Admin Control Dashboard</h2>
        
        {/* Panel Description */}
        <p className="text-indigo-200">
          Platform oversight hub: monitor system restaurants, review live customer orders, and manage platform permissions.
        </p>
      </div>
    </div>
  );
};

// Default export required for dynamic React.lazy() import
export default AdminPanel;