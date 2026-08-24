// Import Mongoose ORM
const mongoose = require('mongoose');

// Define Mongoose Schema for Restaurant entity
const restaurantSchema = new mongoose.Schema({
  // Restaurant name: mandatory string
  name: { type: String, required: [true, 'Restaurant name is required'] },
  // Cuisine type: mandatory string
  cuisine: { type: String, required: [true, 'Cuisine is required'] },
  // Rating score: number between 0 and 5
  rating: { type: Number, min: 0, max: 5, default: 4.0 },
  // Operational status: boolean flag defaulting to true
  isOpen: { type: Boolean, default: true }
});

// Export model bound to 'Restaurant' collection
module.exports = mongoose.model('Restaurant', restaurantSchema);