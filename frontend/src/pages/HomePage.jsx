// Import React library for JSX rendering
import React from 'react';
// Import Link component from react-router-dom for SPA navigation without full reload
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    // Main container styled with dark gradient background, full screen height, and centered content
    <main className="min-h-[85vh] bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white flex items-center justify-center px-4">
      <div className="max-w-3xl text-center space-y-6">
        {/* Promotional pill badge */}
        <span className="px-4 py-1.5 bg-orange-500/20 text-orange-400 rounded-full text-sm font-semibold border border-orange-500/30">
          Fast & Reliable Food Delivery
        </span>
        
        {/* Main headline text */}
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Satisfy Your Cravings in <span className="text-orange-500">Minutes.</span>
        </h1>
        
        {/* Subtitle description */}
        <p className="text-lg text-slate-300 max-w-xl mx-auto">
          Explore local kitchens, order your favorite meals online, and track orders seamlessly across the platform.
        </p>
        
        {/* Action button container */}
        <div className="flex justify-center gap-4 pt-4">
          {/* React Router Link navigating to /restaurants without page refresh */}
          <Link 
            to="/restaurants" 
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition-all"
          >
            Explore Restaurants
          </Link>
        </div>
      </div>
    </main>
  );
};

// Export HomePage component for routing
export default HomePage;