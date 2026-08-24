// Express middleware function logging request metadata
const requestLogger = (req, res, next) => {
  // Generate ISO format timestamp string
  const timestamp = new Date().toISOString();
  // Print [HTTP_METHOD] PATH [TIMESTAMP] to terminal
  console.log(`[${req.method}] ${req.path} [${timestamp}]`);
  // Pass control to next middleware in execution chain
  next();
};

// Export logger middleware
module.exports = requestLogger;