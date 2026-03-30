const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const passport = require('./config/passport');
const keys = require('./config/keys');

const authRoutes = require('./routes/auth');
const pollRoutes = require('./routes/poll');
const voteRoutes = require('./routes/vote');
const adminRoutes = require('./routes/admin');

const app = express();



// Trust only the first proxy hop (prevents IP spoofing via X-Forwarded-For)
app.set('trust proxy', 1);

// Connect to MongoDB
connectDB();

// ─── CORS MUST be FIRST — before helmet/rateLimit so preflight OPTIONS works ───
const allowedOrigins = [keys.clientURL, keys.backendURL, 'https://votersubclient.vercel.app', 'https://votersub-bck.vercel.app', 'https://votersub.org','https://www.votersub.org','http://localhost:3000', 'http://localhost:3001'];
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-key'],
  })
);

// Explicitly handle all OPTIONS preflight requests
app.options('*', cors());

// Security headers
app.use(helmet());

// Global rate limiter — 100 requests per 15 min per IP
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests, please try again later.' },
  })
);

// Stricter rate limiter for auth endpoints — 10 per 15 min
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts, please try again later.' },
});
app.use(express.json({ limit: '10kb' }));
app.use(
  session({
    secret: keys.session.secret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    },
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/auth', authLimiter, authRoutes);
app.use('/api/polls', pollRoutes);
app.use('/api/votes', voteRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 5000;
const log = require('./utils/logger');

// Only listen when not running as a Vercel serverless function
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    log.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
