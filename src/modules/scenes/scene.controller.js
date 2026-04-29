class SceneController {
  constructor(sceneService) {
    this.sceneService = sceneService;

    this.create = this.create.bind(this);
    this.getAll = this.getAll.bind(this);
    this.addCharacter = this.addCharacter.bind(this);
    this.getCharacters = this.getCharacters.bind(this);
    this.removeCharacter = this.removeCharacter.bind(this);
    this.updateStatus = this.updateStatus.bind(this);
  }

  async create(req, res) {
    const scene = await this.sceneService.createScene(req.body);

    return res.status(201).json({
      success: true,
      message: "Сцену успішно створено.",
      data: scene,
    });
  }

  async getAll(req, res) {
    const scenes = await this.sceneService.getAllScenes(req.query);

    return res.status(200).json({
      success: true,
      count: scenes.length,
      data: scenes,
    });
  }

  async updateStatus(req, res) {
    const scene = await this.sceneService.updateSceneStatus(
      req.params.id,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: "Статус сцени успішно оновлено.",
      data: scene,
    });
  }

  async addCharacter(req, res) {
    const relation = await this.sceneService.addCharacterToScene(
      req.params.sceneId,
      req.body,
    );

    return res.status(201).json({
      success: true,
      message: "Персонажа успішно додано до сцени.",
      data: relation,
    });
  }

  async getCharacters(req, res) {
    const result = await this.sceneService.getSceneCharacters(
      req.params.sceneId,
    );

    return res.status(200).json({
      success: true,
      data: result,
    });
  }

  async removeCharacter(req, res) {
    const result = await this.sceneService.removeCharacterFromScene(
      req.params.sceneId,
      req.params.characterId,
    );

    return res.status(200).json({
      success: true,
      message: result.message,
      data: {
        sceneId: result.sceneId,
        characterId: result.characterId,
      },
    });
  }
}

module.exports = SceneController;
