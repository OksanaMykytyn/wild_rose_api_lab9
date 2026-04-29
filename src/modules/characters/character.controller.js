class CharacterController {
  constructor(characterService) {
    this.characterService = characterService;

    this.create = this.create.bind(this);
    this.getAll = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
    this.getScenes = this.getScenes.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
  }

  async create(req, res) {
    const character = await this.characterService.createCharacter(req.body);

    return res.status(201).json({
      success: true,
      message: "Анкету персонажа успішно створено.",
      data: character,
    });
  }

  async getAll(req, res) {
    const characters = await this.characterService.getAllCharacters();

    return res.status(200).json({
      success: true,
      count: characters.length,
      data: characters,
    });
  }

  async getById(req, res) {
    const character = await this.characterService.getCharacterById(
      req.params.id,
    );

    return res.status(200).json({
      success: true,
      data: character,
    });
  }

  async getScenes(req, res) {
    const result = await this.characterService.getCharacterScenes(
      req.params.id,
    );

    return res.status(200).json({
      success: true,
      data: result,
    });
  }

  async update(req, res) {
    const character = await this.characterService.updateCharacter(
      req.params.id,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: "Анкету персонажа успішно оновлено.",
      data: character,
    });
  }

  async delete(req, res) {
    const result = await this.characterService.deleteCharacter(req.params.id);

    return res.status(200).json({
      success: true,
      message: result.message,
      data: {
        id: result.id,
      },
    });
  }
}

module.exports = CharacterController;
