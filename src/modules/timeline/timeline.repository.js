const { Scene, Location, Character } = require("../../models");

class TimelineRepository {
  async findTimelineScenes(filters = {}) {
    const { locationId, characterId } = filters;

    const where = {};

    if (locationId) {
      where.locationId = locationId;
    }

    const characterInclude = {
      model: Character,
      attributes: ["id", "name"],
      through: {
        attributes: ["role"],
      },
      required: false,
    };

    if (characterId) {
      characterInclude.where = { id: characterId };
      characterInclude.required = true;
    }

    return await Scene.findAll({
      where,
      include: [
        {
          model: Location,
          attributes: ["id", "name"],
        },
        characterInclude,
      ],
      order: [
        ["date", "ASC"],
        ["time", "ASC"],
        ["createdAt", "ASC"],
      ],
    });
  }
}

module.exports = TimelineRepository;
