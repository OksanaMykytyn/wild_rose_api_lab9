const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const BaseAttributes = require("./BaseAttributes");

const Document = sequelize.define("Document", {
  ...BaseAttributes,
  name: { type: DataTypes.STRING, allowNull: false, unique: false },
  fileUrl: { type: DataTypes.STRING, allowNull: false },
});

module.exports = Document;
