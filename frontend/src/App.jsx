import React, { useState, useEffect, createContext, useContext, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.css';

// --- AUTH CONTEXT ---
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({ customer: { name: 'John Doe' }, token: 'mock-jwt-token' });
  const login = () => setAuth({ customer: { name: 'John Doe' }, token: 'mock-jwt-token' });
  const logout = () => setAuth({ customer: null, token: null });
  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

// --- PROTECTED ROUTE Wrapper ---
const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/" replace />;
};

// --- NAVIGATION BAR ---
const Navbar = () => {
  const { customer, token, login, logout } = useAuth();
  return (
    <header className="site-header">
      <div className="nav-container">
        <Link to="/" className="brand-logo">QuickBite</Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/restaurants">Restaurants</Link>
          <Link to="/order">Order</Link>
          <Link to="/admin">Admin Panel</Link>
        </nav>
        <div className="auth-actions">
          {token ? (
            <>
              <span className="user-badge">👤 {customer?.name}</span>
              <button onClick={logout} className="btn-logout">Logout</button>
            </>
          ) : (
            <button onClick={login} className="btn-login">Login</button>
          )}
        </div>
      </div>
    </header>
  );
};

// --- PAGES ---
const HomePage = () => (
  <div className="hero-section">
    <div className="hero-content">
      <span className="hero-badge">Fast &amp; Reliable Food Delivery</span>
      <h1>Satisfy Your Cravings in Minutes</h1>
      <p>Explore local kitchens, order your favorite meals online, and track orders seamlessly across the platform.</p>
      <Link to="/restaurants" className="btn-primary">Explore Restaurants</Link>
    </div>
  </div>
);

const RestaurantCard = ({ name, cuisine, rating, isOpen }) => (
  <div className="restaurant-card">
    <div className="card-header">
      <h3>{name}</h3>
      <span className={`status-tag ${isOpen ? 'open' : 'closed'}`}>
        {isOpen ? 'Open Now' : 'Closed'}
      </span>
    </div>
    <p className="cuisine-text">Cuisine: {cuisine}</p>
    <div className="rating">⭐ {rating} / 5</div>
  </div>
);

const RestaurantsPage = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/v1/restaurants')
      .then((res) => res.json())
      .then((data) => {
        setRestaurants(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load restaurants');
        setLoading(false);
      });
  }, []);

  const filtered = restaurants.filter(
    (r) =>
      r.name?.toLowerCase().includes(search.toLowerCase()) ||
      r.cuisine?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <h2>Partner Restaurants</h2>
      <p className="subtitle">Browse live available menus</p>
      <input
        type="text"
        className="search-input"
        placeholder="Filter by name or cuisine..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading && <div className="loading-spinner">Loading restaurants...</div>}
      {error && <div className="error-box">{error}</div>}
      {!loading && !error && (
        <div className="cards-grid">
          {filtered.length > 0 ? (
            filtered.map((r, i) => <RestaurantCard key={r._id || i} {...r} />)
          ) : (
            <p>No restaurants found.</p>
          )}
        </div>
      )}
    </div>
  );
};

const OrderPage = () => {
  const [form, setForm] = useState({ restaurant: 'Burger Hub', item: '', quantity: 1, address: '' });
  const [summary, setSummary] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSummary(form);
  };

  return (
    <div className="page-container">
      <h2>Create New Order</h2>
      <form className="order-form" onSubmit={handleSubmit}>
        <label>Select Restaurant</label>
        <select value={form.restaurant} onChange={(e) => setForm({ ...form, restaurant: e.target.value })}>
          <option value="Burger Hub">Burger Hub</option>
          <option value="Pizza Palace">Pizza Palace</option>
          <option value="Sushi World">Sushi World</option>
        </select>

        <label>Item Name</label>
        <input type="text" required value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })} placeholder="e.g. Cheese Burger" />

        <label>Quantity</label>
        <input type="number" min="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />

        <label>Delivery Address</label>
        <textarea required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Enter street address" />

        <button type="submit" className="btn-primary">Confirm Order</button>
      </form>

      {summary && (
        <div className="summary-box">
          <h3>Order Summary Recorded</h3>
          <p><strong>Restaurant:</strong> {summary.restaurant}</p>
          <p><strong>Item:</strong> {summary.item} (x{summary.quantity})</p>
          <p><strong>Delivery Address:</strong> {summary.address}</p>
        </div>
      )}
    </div>
  );
};

const LazyAdminPanel = lazy(() => Promise.resolve({
  default: () => (
    <div className="page-container">
      <h2>Admin Control Dashboard</h2>
      <p className="subtitle">Platform oversight hub: monitor system restaurants and customer orders.</p>
    </div>
  )
}));

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <main className="main-viewport">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/restaurants" element={<RestaurantsPage />} />
            <Route path="/order" element={<ProtectedRoute><OrderPage /></ProtectedRoute>} />
            <Route path="/admin" element={<Suspense fallback={<div>Loading Admin...</div>}><LazyAdminPanel /></Suspense>} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  );
}