class GlossaryController {
  constructor(glossaryService) {
    this.glossaryService = glossaryService;

    this.createTerm = this.createTerm.bind(this);
    this.getAllTerms = this.getAllTerms.bind(this);
    this.getTermById = this.getTermById.bind(this);
    this.updateTerm = this.updateTerm.bind(this);
    this.deleteTerm = this.deleteTerm.bind(this);
    this.getAllCategories = this.getAllCategories.bind(this);
  }

  async createTerm(req, res) {
    const term = await this.glossaryService.createTerm(req.body);

    return res.status(201).json({
      success: true,
      message: "Термін успішно додано до глосарію.",
      data: term,
    });
  }

  async getAllTerms(req, res) {
    const result = await this.glossaryService.getAllTerms(req.query);

    return res.status(200).json({
      success: true,
      data: result,
    });
  }

  async getTermById(req, res) {
    const term = await this.glossaryService.getTermById(req.params.id);

    return res.status(200).json({
      success: true,
      data: term,
    });
  }

  async updateTerm(req, res) {
    const term = await this.glossaryService.updateTerm(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: "Термін успішно оновлено.",
      data: term,
    });
  }

  async deleteTerm(req, res) {
    const result = await this.glossaryService.deleteTerm(req.params.id);

    return res.status(200).json({
      success: true,
      message: result.message,
      data: {
        id: result.id,
      },
    });
  }

  async getAllCategories(req, res) {
    const result = await this.glossaryService.getAllCategories();

    return res.status(200).json({
      success: true,
      data: result,
    });
  }
}

module.exports = GlossaryController;
