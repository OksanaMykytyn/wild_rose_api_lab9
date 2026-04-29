const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const SceneCharacter = sequelize.define("SceneCharacter", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  role: {
    type: DataTypes.ENUM("головна", "другорядна"),
    allowNull: false,
    defaultValue: "другорядна",
  },
});

module.exports = SceneCharacter;
