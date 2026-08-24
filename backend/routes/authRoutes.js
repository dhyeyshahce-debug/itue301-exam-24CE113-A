// Import Express Router
const express = require('express');
const router = express.Router();

// Public POST route handling login requests
router.post('/login', (req, res) => {
  // Destructure payload properties from body
  const { email, password } = req.body;
  
  // Ensure both email and password are provided
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  // Return success payload containing mock customer object and JWT token
  res.status(200).json({
    customer: { id: '65f1234567890abcdef12345', name: 'John Doe', email },
    token: 'mock-jwt-token-exam'
  });
});

// Export router instance
module.exports = router;