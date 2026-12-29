require("dotenv").config({ quiet: true });
const express = require("express");
const session = require("express-session");
const path = require("path");
const logger = require("morgan");
const passport = require("passport");
const db = require("./models");
const routes = require("./routes");
const logError = require("./config/logError");
const SessionStore = require("./config/sessionStore");

const app = express();
const PORT = process.env.PORT || 8080;

if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET is missing. See .env.example.");
}

// Serve the built React app. On Vercel, its own servers do this instead.
app.use(express.static(path.join(__dirname, "public")));

// Express boilerplate middleware
// =============================================
app.use(logger("dev"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Database
// =============================================
const sessionStore = new SessionStore(db.Session);
let databaseReady;

// Creates any missing tables the first time it is called. If that fails, the
// next call tries again.
const prepareDatabase = () => {
  if (!databaseReady) {
    databaseReady = db.sequelize
      .sync()
      .then(() => sessionStore.clearExpired())
      .catch((err) => {
        databaseReady = undefined;
        throw err;
      });
  }
  return databaseReady;
};

app.use("/api", (req, res, next) => {
  prepareDatabase().then(() => next(), next);
});

// Express session middleware
// =============================================
const ONE_WEEK = 7 * 24 * 60 * 60 * 1000;
const isProduction = process.env.NODE_ENV === "production";
if (isProduction) {
  // The host handles HTTPS and passes requests on, so trust what it reports.
  // Without this, secure cookies are never sent.
  app.set("trust proxy", 1);
}
app.use(
  "/api",
  session({
    store: sessionStore,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: isProduction,
      maxAge: ONE_WEEK,
    },
  })
);
app.use("/api", passport.initialize(), passport.session());

// Routing
// =============================================
app.use("/api", routes);

// Everything that is not an api request is sent to index.html
// for client side routing.
app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Keep error details in the server log instead of sending them to the browser.
// Express only treats this as an error handler if it has all four arguments.
app.use((err, req, res, next) => {
  logError(err);
  res.status(err.status || 500).json({ message: "an error occurred" });
});

// "npm start" runs this file directly. On Vercel, api/index.js uses the
// exported app instead.
if (require.main === module) {
  prepareDatabase()
    .then(() => {
      app.listen(PORT, () => console.log(`App listening on port ${PORT}`));
    })
    .catch((err) => {
      logError(err);
      process.exit(1);
    });
}

module.exports = app;
