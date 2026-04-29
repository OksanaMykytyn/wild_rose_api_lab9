const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const BaseAttributes = require("./BaseAttributes");

const Character = sequelize.define("Character", {
  ...BaseAttributes,
  description: { type: DataTypes.TEXT, allowNull: true },
  photoUrl: { type: DataTypes.STRING, allowNull: true },
});

module.exports = Character;
