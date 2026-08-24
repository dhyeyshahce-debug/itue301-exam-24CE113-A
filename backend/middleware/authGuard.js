// Custom authorization guard middleware
const authGuard = (req, res, next) => {
  // Extract Authorization header value from incoming request
  const authHeader = req.headers.authorization;
  
  // Verify header exists and follows Bearer pattern
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: Missing or invalid token format' });
  }

  // Extract raw token string
  const token = authHeader.split(' ')[1];
  
  // Validate token string against accepted value
  if (token !== 'mock-jwt-token-exam') {
    return res.status(401).json({ message: 'Unauthorized: Invalid token' });
  }

  // Attach mock authenticated user details to request context
  req.user = { id: '65f1234567890abcdef12345', email: 'customer@quickbite.com' };
  // Proceed to protected route controller
  next();
};

// Export guard middleware
module.exports = authGuard;