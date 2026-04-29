const { Op } = require("sequelize");
const BaseRepository = require("../../shared/repositories/BaseRepository");
const { Location } = require("../../models");

class LocationRepository extends BaseRepository {
  constructor() {
    super(Location);
  }

  async findByName(name) {
    return await this.model.findOne({
      where: { name },
    });
  }

  async findAllAlphabetically(filters = {}) {
    const where = {};

    if (filters.search) {
      where.name = {
        [Op.iLike]: `%${filters.search}%`,
      };
    }

    return await this.model.findAll({
      where,
      order: [["name", "ASC"]],
    });
  }

  async createLocation(data) {
    return await this.create(data);
  }

  async updateLocation(id, data) {
    return await this.update(id, data);
  }

  async deleteLocation(id) {
    return await this.delete(id);
  }
}

module.exports = LocationRepository;
