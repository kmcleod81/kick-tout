// Keeps people logged in when the server restarts or runs as several copies
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "Session",
    {
      sid: { type: DataTypes.STRING, primaryKey: true },
      data: { type: DataTypes.TEXT, allowNull: false },
      expires: { type: DataTypes.DATE, allowNull: false },
    },
    { timestamps: false, indexes: [{ fields: ["expires"] }] }
  );
};
