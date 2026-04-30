const jwt = require('jsonwebtoken');

/**
 * Protect routes that require a valid admin JWT.
 * Reads the token from the Authorization header: "Bearer <token>"
 */
function protect(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Not authorized. No token provided.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Not authorized. Token is invalid or expired.' });
  }
}

module.exports = { protect };
