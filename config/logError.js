// Database errors can carry the submitted values, including passwords, so only
// the message is logged.
module.exports = (err) => console.error(`${err.name}: ${err.message}`);
