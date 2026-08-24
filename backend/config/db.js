// Import Mongoose library for database operations
const mongoose = require('mongoose');

// Define asynchronous database connection function
const connectDB = async () => {
  try {
    // Attempt connection using URI from process.env
    const conn = await mongoose.connect(process.env.MONGO_URI);
    // Log successful connection host upon success
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Log error message if connection fails
    console.error(`Error: ${error.message}`);
    // Exit application process with failure code 1
    process.exit(1);
  }
};

// Export function for use in server.js
module.exports = connectDB;