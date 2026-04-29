const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const BaseAttributes = require("./BaseAttributes");

const Term = sequelize.define("Term", {
  ...BaseAttributes,
  alternativeName: { type: DataTypes.STRING, allowNull: true },
  description: { type: DataTypes.TEXT, allowNull: false },
});

module.exports = Term;
