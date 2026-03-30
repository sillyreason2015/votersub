const router = require('express').Router();
const { mockLogin, getCurrentUser, logout } = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/authMiddleware');

// ── Prototype mock login ──────────────────────────────────
// Accepts { username, password } from mock login pages and
// creates / finds a user, returning a JWT.
router.post('/mock/:provider', mockLogin);

// ── Real OAuth routes (disabled for prototype) ────────────
// Uncomment when real API keys are configured:
// const passport = require('passport');
// router.get('/instagram', passport.authenticate('instagram'));
// router.get('/instagram/callback', passport.authenticate('instagram', { failureRedirect: '/' }), oauthCallback);
// router.get('/twitter', passport.authenticate('twitter'));
// router.get('/twitter/callback', passport.authenticate('twitter', { failureRedirect: '/' }), oauthCallback);
// router.get('/microsoft', passport.authenticate('microsoft'));
// router.get('/microsoft/callback', passport.authenticate('microsoft', { failureRedirect: '/' }), oauthCallback);

// Current user + logout
router.get('/current-user', isAuthenticated, getCurrentUser);
router.post('/logout', logout);

module.exports = router;
