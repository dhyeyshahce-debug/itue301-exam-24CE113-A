import React from 'react';

// Reusable component rendering restaurant properties received via props
const RestaurantCard = ({ name, cuisine, rating, isOpen }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-2">
          {/* Display restaurant name */}
          <h3 className="text-xl font-bold text-slate-800">{name}</h3>
          {/* Dynamically adjust status badge color based on isOpen prop */}
          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
            isOpen ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-rose-100 text-rose-800 border border-rose-200'
          }`}>
            {isOpen ? 'Open Now' : 'Closed'}
          </span>
        </div>
        {/* Display cuisine detail */}
        <p className="text-slate-600 text-sm mb-4">Cuisine: <span className="font-semibold text-slate-700">{cuisine}</span></p>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-2">
        {/* Display rating score */}
        <span className="bg-amber-50 text-amber-700 text-sm font-bold px-2.5 py-1 rounded border border-amber-200 flex items-center gap-1">
          ⭐ {rating}
        </span>
        <button 
          disabled={!isOpen}
          className={`text-sm px-4 py-1.5 rounded-lg font-medium transition-all ${
            isOpen ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-sm' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {isOpen ? 'Order Now' : 'Unavailable'}
        </button>
      </div>
    </div>
  );
};

// Export card component
export default RestaurantCard;