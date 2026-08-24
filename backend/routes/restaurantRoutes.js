// Import Express Router and Restaurant model
const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');

// GET /api/v1/restaurants - Public endpoint to retrieve all restaurants
router.get('/', async (req, res, next) => {
  try {
    // Fetch all restaurant documents from MongoDB
    const restaurants = await Restaurant.find({});
    // Return array of restaurants with 200 OK status
    res.status(200).json(restaurants);
  } catch (error) {
    // Pass database errors to global error middleware
    next(error);
  }
});

// Export router instance
module.exports = router;