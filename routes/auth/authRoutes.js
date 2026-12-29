const router = require('express').Router();
const db = require('../../models');
const passport = require('../../config/passport');
const logError = require('../../config/logError');

// The user details that are safe to send to the browser.
const publicUser = ({ id, email, firstName, lastName }) => ({
  id,
  email,
  firstName,
  lastName,
});

// Using the passport.authenticate middleware with our local strategy.
// passport.authenticate() is a middle ware provided by passport
// and is configured
router.post('/login', passport.authenticate('local'), (req, res) => {
  res.json(publicUser(req.user));
});

// Route for signing up a user, along with their blank profile. The password is
// automatically hashed by our Sequelize User Model.
router.post('/signup', (req, res) => {
  const { firstName, lastName, email, password } = req.body || {};
  if (typeof password !== 'string' || password === '') {
    res.status(400).json({ message: 'Please enter a password' });
    return;
  }
  db.sequelize
    .transaction(async (transaction) => {
      const user = await db.User.create(
        { firstName, lastName, email, password },
        { transaction }
      );
      await db.Profile.create(
        {
          bio: '',
          profileImg: '../assets/images/profile-img.png',
          location: '',
          UserId: user.id,
        },
        { transaction }
      );
      return user;
    })
    .then((user) => {
      res.json(publicUser(user));
    })
    .catch((err) => {
      if (err.name === 'SequelizeUniqueConstraintError') {
        res.status(409).json({ message: 'That email is already in use' });
      } else if (err.name === 'SequelizeValidationError') {
        res.status(400).json({ message: 'Please enter valid details' });
      } else {
        logError(err);
        res.status(500).json({ message: 'an error occurred' });
      }
    });
});

// Route for logging user out
router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) {
      next(err);
      return;
    }
    res.json('logout successful');
  });
});

// Route for getting some data about our user to be used client side
router.get('/user_data', (req, res) => {
  if (!req.user) {
    // The user is not logged in, send back an empty object
    res.json({});
  } else {
    res.json(publicUser(req.user));
  }
});

module.exports = router;
