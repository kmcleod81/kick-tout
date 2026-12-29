require("dotenv").config({ quiet: true });
const express = require("express");
const session = require("express-session");
const path = require("path");
const logger = require("morgan");
const passport = require("passport");
const db = require("./models");
const routes = require("./routes");
const logError = require("./config/logError");

const app = express();
const PORT = process.env.PORT || 8080;

if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET is missing. See .env.example.");
}

/// added mysql and dotEnv

// Serve static files from the React app build directory
app.use(express.static(path.join(__dirname, "client/build")));

// Express boilerplate middleware
// =============================================
app.use(logger("dev"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Express session middleware
// =============================================
const isProduction = process.env.NODE_ENV === "production";
if (isProduction) {
  // The host handles HTTPS and passes requests on, so trust what it reports.
  // Without this, secure cookies are never sent.
  app.set("trust proxy", 1);
}
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", secure: isProduction },
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Routing
// =============================================
app.use("/api", routes);

// Everything that is not an api request is sent to index.html
// for client side routing.
app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "client/build", "index.html"));
});

// Keep error details in the server log instead of sending them to the browser.
// Express only treats this as an error handler if it has all four arguments.
app.use((err, req, res, next) => {
  logError(err);
  res.status(err.status || 500).json({ message: "an error occurred" });
});

// Sync sequelize models then start Express app
// =============================================
db.sequelize
  .sync({ force: false })
  .then(() => {
    console.log("\n*************************************");
    console.log(`${process.env.DB_NAME} database connected`);
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`App listening on PORT ${PORT}`);
      console.log("*************************************\n");
    });
  });
