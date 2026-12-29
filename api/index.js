// Vercel runs this file for every /api request. It is the same Express app
// that "npm start" runs. The React app is served separately (see vercel.json).
module.exports = require("../server");
