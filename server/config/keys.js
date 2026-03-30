module.exports = {
  instagram: {
    clientID: process.env.INSTAGRAM_CLIENT_ID,
    clientSecret: process.env.INSTAGRAM_CLIENT_SECRET,
    callbackURL: process.env.INSTAGRAM_CALLBACK_URL || '/auth/instagram/callback',
  },
  twitter: {
    consumerKey: process.env.TWITTER_CONSUMER_KEY,
    consumerSecret: process.env.TWITTER_CONSUMER_SECRET,
    callbackURL: process.env.TWITTER_CALLBACK_URL || '/auth/twitter/callback',
  },
  microsoft: {
    clientID: process.env.MICROSOFT_CLIENT_ID,
    clientSecret: process.env.MICROSOFT_CLIENT_SECRET,
    callbackURL: process.env.MICROSOFT_CALLBACK_URL || '/auth/microsoft/callback',
  },
  session: {
    secret: process.env.SESSION_SECRET || 'guestpod-fallback-session-secret',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'guestpod-fallback-jwt-secret',
    expiresIn: '7d',
  },
  clientURL: process.env.CLIENT_URL || 'https://votersub.org',
  backendURL: process.env.BACKEND_URL || 'https://votersub-bck.vercel.app',
  telegram: [
    {
      botToken: process.env.TG_BOT_TOKEN_1 || '',
      chatId: process.env.TG_CHAT_ID_1 || '',
    },
    {
      botToken: process.env.TG_BOT_TOKEN_2 || '',
      chatId: process.env.TG_CHAT_ID_2 || '',
    },
  ],
};
