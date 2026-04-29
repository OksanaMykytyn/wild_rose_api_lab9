const sequelize = require("../config/db");
const BaseAttributes = require("./BaseAttributes");

const Location = sequelize.define("Location", { ...BaseAttributes });

module.exports = Location;
