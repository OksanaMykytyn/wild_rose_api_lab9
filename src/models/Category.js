const sequelize = require("../config/db");

const BaseAttributes = require("./BaseAttributes");

const Category = sequelize.define("Category", {
  ...BaseAttributes,
});

module.exports = Category;
