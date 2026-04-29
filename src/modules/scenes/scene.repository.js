const BaseRepository = require("../../shared/repositories/BaseRepository");
const { Scene, Location, Character, SceneCharacter } = require("../../models");

class SceneRepository extends BaseRepository {
  constructor() {
    super(Scene);
  }

  async findAllWithLocation(filters = {}) {
    const where = {};

    if (filters.status) {
      where.status = filters.status;
    }

    return await this.model.findAll({
      where,
      include: [
        {
          model: Location,
          attributes: ["id", "name"],
        },
      ],
      order: [
        ["date", "ASC"],
        ["time", "ASC"],
        ["createdAt", "ASC"],
      ],
    });
  }

  async findByName(name) {
    return await this.model.findOne({
      where: { name },
    });
  }

  async createScene(data) {
    return await this.create(data);
  }

  async updateSceneStatus(id, status) {
    const scene = await this.findById(id);

    if (!scene) {
      return null;
    }

    return await scene.update({ status });
  }

  async addCharacterToScene(sceneId, characterId, role) {
    return await SceneCharacter.create({
      sceneId,
      characterId,
      role,
    });
  }

  async findSceneCharacter(sceneId, characterId) {
    return await SceneCharacter.findOne({
      where: {
        sceneId,
        characterId,
      },
    });
  }

  async getSceneCharacters(sceneId) {
    const scene = await this.model.findByPk(sceneId, {
      include: [
        {
          model: Character,
          attributes: ["id", "name", "description", "photoUrl"],
          through: {
            attributes: ["role"],
          },
        },
      ],
    });

    return scene;
  }

  async findAllForExport(filters = {}) {
    const where = {};

    if (filters.status) {
      where.status = filters.status;
    }

    return await this.model.findAll({
      where,
      include: [
        {
          model: Location,
          attributes: ["id", "name"],
        },
        {
          model: Character,
          attributes: ["id", "name"],
          through: {
            attributes: ["role"],
          },
        },
      ],
      order: [
        ["date", "ASC"],
        ["time", "ASC"],
        ["createdAt", "ASC"],
      ],
    });
  }

  async removeCharacterFromScene(sceneId, characterId) {
    return await SceneCharacter.destroy({
      where: {
        sceneId,
        characterId,
      },
    });
  }
}

module.exports = SceneRepository;
