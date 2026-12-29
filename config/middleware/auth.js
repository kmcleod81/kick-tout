// Allows the request only if the user is logged in.
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    next();
    return;
  }
  res.status(401).json({ message: 'not authenticated' });
};

// Allows the request only if :userId in the route is the logged in user. Use it
// after isAuthenticated.
const isOwner = (req, res, next) => {
  if (Number(req.params.userId) === req.user.id) {
    next();
    return;
  }
  res.status(403).json({ message: 'not allowed' });
};

module.exports = { isAuthenticated, isOwner };
