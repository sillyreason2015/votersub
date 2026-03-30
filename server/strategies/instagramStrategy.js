const passport = require('passport');
const InstagramStrategy = require('passport-instagram').Strategy;
const User = require('../models/User');
const keys = require('../config/keys');

passport.use(
  new InstagramStrategy(
    {
      clientID: keys.instagram.clientID,
      clientSecret: keys.instagram.clientSecret,
      callbackURL: keys.instagram.callbackURL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({
          oauthProvider: 'instagram',
          oauthId: profile.id,
        });

        if (!user) {
          user = await User.create({
            oauthProvider: 'instagram',
            oauthId: profile.id,
            displayName: profile.displayName || profile.username,
            avatar: profile._json?.data?.profile_picture || null,
          });
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);
