const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const db = require('../models');

// Telling passport we want to use a Local Strategy. In other words, we
// want login with a username/email and password
passport.use(new LocalStrategy(
  // Our user will sign in using an email, rather than a "username"
  {
    usernameField: 'email',
  },
  // this is the function that passport runs when calling
  // passport.authenticate(), the done() function is built into
  // passport.  If the user is authenticated, done() will attach
  // the user to the request object and then call the next function
  // in the login route: (req, res) => { res.json(req.user) },
  // and passing the request along with the user attached

  ((email, password, done) => {
    // When a user tries to sign in this code runs
    db.User.findOne({
      where: {
        email,
      },
    }).then((dbUser) => {
      // If there's no user with the given email
      if (!dbUser) {
        return done(null, false, {
          message: 'Incorrect email.',
        });
      }
      // If there is a user with the given email, but the password
      // the user gives us is incorrect
      if (!dbUser.validPassword(password)) {
        return done(null, false, {
          message: 'Incorrect password.',
        });
      }
      // If none of the above, call the done function
      // and pass the user
      return done(null, dbUser);
    }).catch(done);
  }),
));

// Only the user's id is kept in the session. The rest is looked up on each
// request, without the password.
passport.serializeUser((user, cb) => {
  cb(null, user.id);
});

passport.deserializeUser((id, cb) => {
  db.User.findByPk(id, { attributes: { exclude: ['password'] } })
    .then((user) => cb(null, user || false))
    .catch(cb);
});

// Exporting our configured passport
module.exports = passport;
