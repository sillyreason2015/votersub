const jwt = require('jsonwebtoken');
const keys = require('../config/keys');

const generateToken = (user) => {
  const payload = {
    id: user._id || user.id,
    displayName: user.displayName,
    provider: user.oauthProvider,
  };
  return jwt.sign(payload, keys.jwt.secret, {
    expiresIn: keys.jwt.expiresIn,
  });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, keys.jwt.secret);
  } catch (err) {
    return null;
  }
};

module.exports = { generateToken, verifyToken };
