const BaseRepository = require("../../shared/repositories/BaseRepository");
const { Category } = require("../../models");

class CategoryRepository extends BaseRepository {
  constructor() {
    super(Category);
  }

  async findByName(name) {
    return await this.model.findOne({
      where: { name },
    });
  }

  async findAllAlphabetically() {
    return await this.model.findAll({
      order: [["name", "ASC"]],
    });
  }
}

module.exports = CategoryRepository;
