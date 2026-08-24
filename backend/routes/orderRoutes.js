// Import Express Router and Order model
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/v1/orders - Protected route to save new order
router.post('/', async (req, res, next) => {
  try {
    // Instantiate new document from request payload
    const newOrder = new Order(req.body);
    // Save document to DB (triggers schema validations)
    const savedOrder = await newOrder.save();
    // Return created order object with 201 Created status
    res.status(201).json(savedOrder);
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/orders - Protected route returning orders populated with references
router.get('/', async (req, res, next) => {
  try {
    // Fetch orders and populate referenced customer and restaurant details
    const orders = await Order.find({})
      .populate('customerId', 'name email')
      .populate('restaurantId', 'name cuisine');
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/v1/orders/:id/status - Protected route updating order status
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { status } = req.body;
    // Update document and enforce schema enum validations during update
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
});

// Export router instance
module.exports = router;