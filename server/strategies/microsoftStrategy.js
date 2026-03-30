const passport = require('passport');
const MicrosoftStrategy = require('passport-microsoft').Strategy;
const User = require('../models/User');
const keys = require('../config/keys');

passport.use(
  new MicrosoftStrategy(
    {
      clientID: keys.microsoft.clientID,
      clientSecret: keys.microsoft.clientSecret,
      callbackURL: keys.microsoft.callbackURL,
      scope: ['user.read'],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({
          oauthProvider: 'microsoft',
          oauthId: profile.id,
        });

        if (!user) {
          user = await User.create({
            oauthProvider: 'microsoft',
            oauthId: profile.id,
            displayName: profile.displayName,
            email: profile.emails?.[0]?.value || null,
            avatar: null,
          });
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);
