// Import Mongoose ORM
const mongoose = require('mongoose');

// Define Mongoose Schema for Customer entity
const customerSchema = new mongoose.Schema({
  // Name field: String type, mandatory
  name: { type: String, required: [true, 'Name is required'] },
  // Email field: String type, mandatory, unique constraint
  email: { type: String, required: [true, 'Email is required'], unique: true },
  // Optional phone number string
  phone: { type: String },
  // Optional physical address string
  address: { type: String }
});

// Export Mongoose model bound to 'Customer' collection
module.exports = mongoose.model('Customer', customerSchema);