const router = require('express').Router();
const authRoutes = require('./auth/authRoutes');
const apiRoutes = require('./api/index');

// Auth routes come first because every other route needs a logged in user.
router.use('/auth', authRoutes);

router.use('/', apiRoutes);

module.exports = router;
