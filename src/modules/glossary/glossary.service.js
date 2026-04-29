const AppError = require("../../shared/errors/AppError");

class GlossaryService {
  constructor(termRepository, categoryRepository) {
    this.termRepository = termRepository;
    this.categoryRepository = categoryRepository;
  }

  async createTerm(data) {
    const preparedData = this.prepareTermData(data);

    this.validateTermData(preparedData);

    const category = await this.categoryRepository.findById(
      preparedData.categoryId,
    );

    if (!category) {
      throw new AppError("Категорію для терміну не знайдено.", 404);
    }

    const existingTerm = await this.termRepository.findByName(
      preparedData.name,
    );

    if (existingTerm) {
      throw new AppError("Термін з такою назвою вже існує.", 409);
    }

    const term = await this.termRepository.createTerm(preparedData);

    return await this.getTermById(term.id);
  }

  async getAllTerms(filters = {}) {
    this.validateFilters(filters);

    const terms = await this.termRepository.findAllWithCategory({
      search: filters.search?.trim() || null,
      categoryId: filters.categoryId || null,
    });

    return {
      search: filters.search || null,
      categoryId: filters.categoryId || null,
      termsCount: terms.length,
      terms: terms.map((term) => this.formatTermResponse(term)),
    };
  }

  async getTermById(id) {
    if (!id) {
      throw new AppError("ID терміну є обов’язковим.", 400);
    }

    const term = await this.termRepository.findByIdWithCategory(id);

    if (!term) {
      throw new AppError("Термін не знайдено.", 404);
    }

    return this.formatTermResponse(term);
  }

  async updateTerm(id, data) {
    if (!id) {
      throw new AppError("ID терміну є обов’язковим.", 400);
    }

    const term = await this.termRepository.findById(id);

    if (!term) {
      throw new AppError("Термін не знайдено.", 404);
    }

    const preparedData = this.prepareTermData(data, true);

    this.validateTermData(preparedData, true);

    if (preparedData.categoryId) {
      const category = await this.categoryRepository.findById(
        preparedData.categoryId,
      );

      if (!category) {
        throw new AppError("Категорію для терміну не знайдено.", 404);
      }
    }

    if (preparedData.name && preparedData.name !== term.name) {
      const existingTerm = await this.termRepository.findByName(
        preparedData.name,
      );

      if (existingTerm) {
        throw new AppError("Термін з такою назвою вже існує.", 409);
      }
    }

    await this.termRepository.updateTerm(id, preparedData);

    return await this.getTermById(id);
  }

  async deleteTerm(id) {
    if (!id) {
      throw new AppError("ID терміну є обов’язковим.", 400);
    }

    const term = await this.termRepository.findById(id);

    if (!term) {
      throw new AppError("Термін не знайдено.", 404);
    }

    await this.termRepository.deleteTerm(id);

    return {
      id,
      message: "Термін успішно видалено з глосарію.",
    };
  }

  async getAllCategories() {
    const categories = await this.categoryRepository.findAllAlphabetically();

    return {
      categoriesCount: categories.length,
      categories: categories.map((category) => {
        const plainCategory = category.toJSON ? category.toJSON() : category;

        return {
          id: plainCategory.id,
          name: plainCategory.name,
          createdAt: plainCategory.createdAt,
          updatedAt: plainCategory.updatedAt,
        };
      }),
    };
  }

  prepareTermData(data, isUpdate = false) {
    const preparedData = {};

    if (!isUpdate || data.name !== undefined) {
      preparedData.name = data.name?.trim();
    }

    if (!isUpdate || data.alternativeName !== undefined) {
      preparedData.alternativeName = data.alternativeName?.trim() || null;
    }

    if (!isUpdate || data.description !== undefined) {
      preparedData.description = data.description?.trim();
    }

    if (!isUpdate || data.categoryId !== undefined) {
      preparedData.categoryId = data.categoryId || null;
    }

    return preparedData;
  }

  validateTermData(data, isUpdate = false) {
    if (!isUpdate && !data.name) {
      throw new AppError("Назва терміну є обов’язковою.", 400);
    }

    if (data.name !== undefined && !data.name) {
      throw new AppError("Назва терміну не може бути порожньою.", 400);
    }

    if (data.name && data.name.length < 2) {
      throw new AppError(
        "Назва терміну має містити щонайменше 2 символи.",
        400,
      );
    }

    if (!isUpdate && !data.description) {
      throw new AppError("Опис терміну є обов’язковим.", 400);
    }

    if (data.description !== undefined && !data.description) {
      throw new AppError("Опис терміну не може бути порожнім.", 400);
    }

    if (!isUpdate && !data.categoryId) {
      throw new AppError("Категорія терміну є обов’язковою.", 400);
    }
  }

  validateFilters(filters) {
    if (filters.search && filters.search.trim().length < 2) {
      throw new AppError(
        "Пошуковий запит має містити щонайменше 2 символи.",
        400,
      );
    }
  }

  formatTermResponse(term) {
    const plainTerm = term.toJSON ? term.toJSON() : term;

    return {
      id: plainTerm.id,
      name: plainTerm.name,
      alternativeName: plainTerm.alternativeName,
      description: plainTerm.description,
      categoryId: plainTerm.categoryId,
      category: plainTerm.Category
        ? {
            id: plainTerm.Category.id,
            name: plainTerm.Category.name,
          }
        : null,
      createdAt: plainTerm.createdAt,
      updatedAt: plainTerm.updatedAt,
    };
  }
}

module.exports = GlossaryService;
