require("dotenv").config({ quiet: true });

const settings = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  dialect: "mysql",
  // Sequelize normally loads mysql2 by name while running, which Vercel can't
  // see when it decides which packages to include.
  dialectModule: require("mysql2"),
  // Vercel can run several copies of the server, so each keeps few connections
  // and closes them soon after use.
  pool: { max: 5, min: 0, idle: 5000 },
  // Ignore capital letters in searches and emails. MySQL does this by default,
  // but TiDB doesn't. This only affects tables when they are first created.
  define: { charset: "utf8mb4", collate: "utf8mb4_0900_ai_ci" },
};

// Hosted databases need an encrypted connection.
if (process.env.DB_SSL === "true") {
  settings.dialectOptions = {
    ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true },
  };
}

module.exports = settings;
