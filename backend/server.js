// Import core Express framework
const express = require('express');
// Import CORS to allow frontend requests across different ports
const cors = require('cors');
// Import dotenv to access environment variables from .env
const dotenv = require('dotenv');
// Import custom MongoDB connection function
const connectDB = require('./config/db');
// Import custom middleware for logging incoming requests
const requestLogger = require('./middleware/logger');
// Import custom middleware for protecting routes
const authGuard = require('./middleware/authGuard');
// Import centralized error handling middleware
const errorHandler = require('./middleware/errorMiddleware');

// Load environment variables into process.env
dotenv.config();
// Establish connection to MongoDB database
connectDB();

// Initialize Express application instance
const app = express();

// Middleware: Automatically parse incoming JSON request bodies
app.use(express.json());
// Middleware: Enable cross-origin resource sharing
app.use(cors());
// Middleware: Apply global request logger to every endpoint
app.use(requestLogger);

// Mount public authentication routes
app.use('/api/v1/auth', require('./routes/authRoutes'));
// Mount public restaurant routes
app.use('/api/v1/restaurants', require('./routes/restaurantRoutes'));
// Mount protected order routes using authGuard middleware
app.use('/api/v1/orders', authGuard, require('./routes/orderRoutes'));

// Global error handler middleware (must be registered last)
app.use(errorHandler);

// Define server port from environment or fallback to 5000
const PORT = process.env.PORT || 5000;
// Start listening for incoming network requests
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));