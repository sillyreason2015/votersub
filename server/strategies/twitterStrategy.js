const passport = require('passport');
const TwitterStrategy = require('passport-twitter').Strategy;
const User = require('../models/User');
const keys = require('../config/keys');

passport.use(
  new TwitterStrategy(
    {
      consumerKey: keys.twitter.consumerKey,
      consumerSecret: keys.twitter.consumerSecret,
      callbackURL: keys.twitter.callbackURL,
    },
    async (token, tokenSecret, profile, done) => {
      try {
        let user = await User.findOne({
          oauthProvider: 'twitter',
          oauthId: profile.id,
        });

        if (!user) {
          user = await User.create({
            oauthProvider: 'twitter',
            oauthId: profile.id,
            displayName: profile.displayName || profile.username,
            avatar: profile.photos?.[0]?.value || null,
          });
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);
