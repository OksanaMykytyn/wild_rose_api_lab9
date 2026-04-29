const BaseRepository = require("../../shared/repositories/BaseRepository");
const { Character, Scene, Location } = require("../../models");

class CharacterRepository extends BaseRepository {
  constructor() {
    super(Character);
  }

  async findByName(name) {
    return await this.model.findOne({
      where: { name },
    });
  }

  async findByIdWithScenes(id) {
    return await this.model.findByPk(id, {
      include: [
        {
          model: Scene,
          attributes: [
            "id",
            "name",
            "description",
            "date",
            "time",
            "weather",
            "status",
          ],
          through: {
            attributes: ["role"],
          },
          include: [
            {
              model: Location,
              attributes: ["id", "name"],
            },
          ],
        },
      ],
      order: [[Scene, "date", "ASC"]],
    });
  }

  async findCharacterScenes(id) {
    return await this.model.findByPk(id, {
      attributes: ["id", "name"],
      include: [
        {
          model: Scene,
          attributes: [
            "id",
            "name",
            "description",
            "date",
            "time",
            "weather",
            "status",
          ],
          through: {
            attributes: ["role"],
          },
          include: [
            {
              model: Location,
              attributes: ["id", "name"],
            },
          ],
        },
      ],
      order: [
        [Scene, "date", "ASC"],
        [Scene, "time", "ASC"],
        [Scene, "createdAt", "ASC"],
      ],
    });
  }

  async createCharacter(data) {
    return await this.create(data);
  }

  async updateCharacter(id, data) {
    return await this.update(id, data);
  }

  async deleteCharacter(id) {
    return await this.delete(id);
  }
}

module.exports = CharacterRepository;
