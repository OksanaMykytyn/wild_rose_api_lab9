const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const BaseAttributes = require("./BaseAttributes");

const Scene = sequelize.define("Scene", {
  ...BaseAttributes,
  description: { type: DataTypes.TEXT, allowNull: true },
  date: { type: DataTypes.DATEONLY, allowNull: true },
  time: { type: DataTypes.TIME, allowNull: true },
  weather: { type: DataTypes.STRING, allowNull: true },
  status: {
    type: DataTypes.ENUM(
      "чернетка",
      "готово",
      "у процесі написання",
      "у процесі редагування",
    ),
    defaultValue: "чернетка",
  },
});

module.exports = Scene;
