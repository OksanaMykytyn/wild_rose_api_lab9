const { Op } = require("sequelize");
const BaseRepository = require("../../shared/repositories/BaseRepository");
const { Term, Category } = require("../../models");

class TermRepository extends BaseRepository {
  constructor() {
    super(Term);
  }

  async findByName(name) {
    return await this.model.findOne({
      where: { name },
    });
  }

  async findAllWithCategory(filters = {}) {
    const where = {};

    if (filters.search) {
      where[Op.or] = [
        {
          name: {
            [Op.iLike]: `%${filters.search}%`,
          },
        },
        {
          alternativeName: {
            [Op.iLike]: `%${filters.search}%`,
          },
        },
      ];
    }

    if (filters.categoryId) {
      where.categoryId = filters.categoryId;
    }

    return await this.model.findAll({
      where,
      include: [
        {
          model: Category,
          attributes: ["id", "name"],
        },
      ],
      order: [["name", "ASC"]],
    });
  }

  async findByIdWithCategory(id) {
    return await this.model.findByPk(id, {
      include: [
        {
          model: Category,
          attributes: ["id", "name"],
        },
      ],
    });
  }

  async createTerm(data) {
    return await this.create(data);
  }

  async updateTerm(id, data) {
    return await this.update(id, data);
  }

  async deleteTerm(id) {
    return await this.delete(id);
  }
}

module.exports = TermRepository;
