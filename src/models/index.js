const sequelize = require("../config/db");
const Character = require("./Character");
const Scene = require("./Scene");
const Location = require("./Location");
const SceneCharacter = require("./SceneCharacter");
const Category = require("./Category");
const Term = require("./Term");
const Document = require("./Document");

Location.hasMany(Scene, { foreignKey: "locationId" });
Scene.belongsTo(Location, { foreignKey: "locationId" });

Scene.belongsToMany(Character, {
  through: SceneCharacter,
  foreignKey: "sceneId",
  otherKey: "characterId",
});
Character.belongsToMany(Scene, {
  through: SceneCharacter,
  foreignKey: "characterId",
  otherKey: "sceneId",
});

Category.hasMany(Term, { foreignKey: "categoryId", allowNull: false });
Term.belongsTo(Category, { foreignKey: "categoryId" });

module.exports = {
  sequelize,
  Character,
  Scene,
  Location,
  SceneCharacter,
  Category,
  Term,
  Document,
};
