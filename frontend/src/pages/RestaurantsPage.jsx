// Import React state and effect hooks
import React, { useState, useEffect } from 'react';
import RestaurantCard from '../components/RestaurantCard';

const RestaurantsPage = () => {
  // Local state holding raw restaurant array from backend API
  const [restaurants, setRestaurants] = useState([]);
  // Local state controlling loading indicator display
  const [loading, setLoading] = useState(true);
  // Local state capturing fetch error strings
  const [error, setError] = useState('');
  // Local state capturing search input string
  const [searchQuery, setSearchQuery] = useState('');

  // Execute network request when component mounts
  useEffect(() => {
    fetch('http://localhost:5000/api/v1/restaurants')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch restaurant data');
        return res.json();
      })
      .then((data) => setRestaurants(data)) // Update state with API payload
      .catch((err) => setError(err.message))  // Store error message on failure
      .finally(() => setLoading(false));      // Ensure loading spinner clears in both success/failure cases
  }, []);

  // Filter fetched array on client-side without re-triggering network requests
  const filteredRestaurants = restaurants.filter(
    (r) =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Partner Restaurants</h2>
          <p className="text-slate-600">Browse live available menus</p>
        </div>
        {/* Controlled search input */}
        <input
          type="text"
          placeholder="Filter by name or cuisine..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-80 px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
        />
      </div>

      {/* Render loading state spinner */}
      {loading && (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
        </div>
      )}

      {/* Render error banner */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Render empty array message */}
      {!loading && !error && filteredRestaurants.length === 0 && (
        <p className="text-center py-12 text-slate-500">No matching restaurants found.</p>
      )}

      {/* Render filtered array using reusable RestaurantCard components */}
      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((res) => (
            <RestaurantCard
              key={res._id || res.name}
              name={res.name}
              cuisine={res.cuisine}
              rating={res.rating}
              isOpen={res.isOpen}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantsPage;