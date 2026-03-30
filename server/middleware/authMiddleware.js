const { verifyToken } = require('../utils/token');
const User = require('../models/User');

const isAuthenticated = async (req, res, next) => {
  // Check session first (Passport)
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }

  // Fall back to JWT Bearer token
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (payload) {
      try {
        const user = await User.findById(payload.id);
        if (user) {
          req.user = user;
          return next();
        }
      } catch (err) {
        // fall through to 401
      }
    }
  }

  return res.status(401).json({ error: 'Not authenticated' });
};

module.exports = { isAuthenticated };
