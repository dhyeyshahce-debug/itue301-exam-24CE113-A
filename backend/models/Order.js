// Import Mongoose ORM
const mongoose = require('mongoose');

// Define Mongoose Schema for Order entity
const orderSchema = new mongoose.Schema({
  // Reference to associated Customer document ID
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  // Reference to associated Restaurant document ID
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  // Array of ordered item objects/strings
  items: { type: Array, required: [true, 'Items are required'] },
  // Numerical cost total with non-negative validation
  totalAmount: { type: Number, min: [0, 'Total amount cannot be negative'], required: true },
  // Order status restricted strictly to valid enum states
  status: {
    type: String,
    enum: ['pending', 'preparing', 'out-for-delivery', 'delivered', 'cancelled'],
    default: 'pending'
  }
}, { timestamps: true }); // Enables automatic createdAt and updatedAt fields

// Export model bound to 'Order' collection
module.exports = mongoose.model('Order', orderSchema);