const passport = require('passport');
const User = require('../models/User');

// Real OAuth strategies are disabled for the prototype.
// Mock auth endpoints in routes/auth.js handle login instead.
// Uncomment the lines below when ready to connect real APIs:
// require('../strategies/instagramStrategy');
// require('../strategies/twitterStrategy');
// require('../strategies/microsoftStrategy');

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;
