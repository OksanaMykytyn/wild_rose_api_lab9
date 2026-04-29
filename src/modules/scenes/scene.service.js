const AppError = require("../../shared/errors/AppError");

class SceneService {
  constructor(sceneRepository, characterRepository, locationService) {
    this.sceneRepository = sceneRepository;
    this.characterRepository = characterRepository;
    this.locationService = locationService;
  }

  async createScene(data) {
    const preparedData = this.prepareSceneData(data);

    this.validateSceneData(preparedData);

    if (data.locationName && data.locationId) {
      throw new AppError(
        "Передайте або locationId, або locationName, але не обидва поля одночасно.",
        400,
      );
    }

    if (data.locationName) {
      const location = await this.locationService.findOrCreateLocationByName(
        data.locationName,
      );

      preparedData.locationId = location.id;
    }

    const existingScene = await this.sceneRepository.findByName(
      preparedData.name,
    );

    if (existingScene) {
      throw new AppError("Сцена з такою назвою вже існує.", 409);
    }

    const scene = await this.sceneRepository.createScene(preparedData);

    return this.formatSceneResponse(scene);
  }

  async getAllScenes(filters = {}) {
    if (filters.status) {
      this.validateStatus(filters.status);
    }

    const scenes = await this.sceneRepository.findAllWithLocation(filters);

    return scenes.map((scene) => this.formatSceneResponse(scene));
  }

  async addCharacterToScene(sceneId, data) {
    const { characterId, role } = data;

    if (!sceneId) {
      throw new AppError("ID сцени є обов’язковим.", 400);
    }

    if (!characterId) {
      throw new AppError("ID персонажа є обов’язковим.", 400);
    }

    const allowedRoles = ["головна", "другорядна"];

    if (role && !allowedRoles.includes(role)) {
      throw new AppError(
        "Роль персонажа має бути 'головна' або 'другорядна'.",
        400,
      );
    }

    const scene = await this.sceneRepository.findById(sceneId);

    if (!scene) {
      throw new AppError("Сцену не знайдено.", 404);
    }

    const character = await this.characterRepository.findById(characterId);

    if (!character) {
      throw new AppError("Персонажа не знайдено.", 404);
    }

    const existingRelation = await this.sceneRepository.findSceneCharacter(
      sceneId,
      characterId,
    );

    if (existingRelation) {
      throw new AppError("Цей персонаж уже доданий до сцени.", 409);
    }

    const relation = await this.sceneRepository.addCharacterToScene(
      sceneId,
      characterId,
      role || "другорядна",
    );

    return {
      id: relation.id,
      sceneId: relation.sceneId,
      characterId: relation.characterId,
      role: relation.role,
    };
  }

  async getSceneCharacters(sceneId) {
    const scene = await this.sceneRepository.getSceneCharacters(sceneId);

    if (!scene) {
      throw new AppError("Сцену не знайдено.", 404);
    }

    const plainScene = scene.toJSON();

    return {
      scene: {
        id: plainScene.id,
        name: plainScene.name,
      },
      charactersCount: plainScene.Characters.length,
      characters: plainScene.Characters.map((character) => ({
        id: character.id,
        name: character.name,
        description: character.description,
        photoUrl: character.photoUrl,
        role: character.SceneCharacter.role,
      })),
    };
  }

  async removeCharacterFromScene(sceneId, characterId) {
    if (!sceneId) {
      throw new AppError("ID сцени є обов’язковим.", 400);
    }

    if (!characterId) {
      throw new AppError("ID персонажа є обов’язковим.", 400);
    }

    const scene = await this.sceneRepository.findById(sceneId);

    if (!scene) {
      throw new AppError("Сцену не знайдено.", 404);
    }

    const character = await this.characterRepository.findById(characterId);

    if (!character) {
      throw new AppError("Персонажа не знайдено.", 404);
    }

    const existingRelation = await this.sceneRepository.findSceneCharacter(
      sceneId,
      characterId,
    );

    if (!existingRelation) {
      throw new AppError("Цей персонаж не доданий до сцени.", 404);
    }

    await this.sceneRepository.removeCharacterFromScene(sceneId, characterId);

    return {
      sceneId,
      characterId,
      message: "Персонажа успішно видалено зі сцени.",
    };
  }

  prepareSceneData(data) {
    return {
      name: data.name?.trim(),
      description: data.description?.trim() || null,
      date: data.date || null,
      time: data.time || null,
      weather: data.weather?.trim() || null,
      locationId: data.locationId || null,
      status: data.status || "чернетка",
    };
  }

  getAllowedStatuses() {
    return [
      "чернетка",
      "готово",
      "у процесі написання",
      "у процесі редагування",
    ];
  }

  getStatusMeta(status) {
    const statusMap = {
      чернетка: {
        label: "Чернетка",
        color: "gray",
        description: "Сцена створена, але ще не опрацьована повністю.",
      },
      "у процесі написання": {
        label: "У процесі написання",
        color: "blue",
        description: "Сцена активно пишеться.",
      },
      "у процесі редагування": {
        label: "У процесі редагування",
        color: "orange",
        description: "Сцена написана, але потребує редагування.",
      },
      готово: {
        label: "Готово",
        color: "green",
        description: "Сцена завершена.",
      },
    };

    return statusMap[status] || null;
  }

  validateStatus(status) {
    const allowedStatuses = this.getAllowedStatuses();

    if (!status) {
      throw new AppError("Статус сцени є обов’язковим.", 400);
    }

    if (!allowedStatuses.includes(status)) {
      throw new AppError("Передано некоректний статус сцени.", 400);
    }
  }

  async updateSceneStatus(id, data) {
    if (!id) {
      throw new AppError("ID сцени є обов’язковим.", 400);
    }

    const { status } = data;

    this.validateStatus(status);

    const updatedScene = await this.sceneRepository.updateSceneStatus(
      id,
      status,
    );

    if (!updatedScene) {
      throw new AppError("Сцену не знайдено.", 404);
    }

    return this.formatSceneResponse(updatedScene);
  }
  validateSceneData(data) {
    if (!data.name) {
      throw new AppError("Назва сцени є обов’язковою.", 400);
    }

    if (data.date && !this.isValidDate(data.date)) {
      throw new AppError("Дата сцени має бути у форматі YYYY-MM-DD.", 400);
    }

    if (data.time && !this.isValidTime(data.time)) {
      throw new AppError(
        "Час сцени має бути у форматі HH:mm або HH:mm:ss.",
        400,
      );
    }

    const allowedStatuses = [
      "чернетка",
      "готово",
      "у процесі написання",
      "у процесі редагування",
    ];

    if (data.status && !allowedStatuses.includes(data.status)) {
      throw new AppError("Передано некоректний статус сцени.", 400);
    }
  }

  isValidDate(date) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (!dateRegex.test(date)) {
      return false;
    }

    const parsedDate = new Date(date);

    return !Number.isNaN(parsedDate.getTime());
  }

  isValidTime(time) {
    const timeRegex = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;

    return timeRegex.test(time);
  }

  countWords(text) {
    if (!text) {
      return 0;
    }

    return text.trim().split(/\s+/).filter(Boolean).length;
  }

  formatSceneResponse(scene) {
    const plainScene = scene.toJSON ? scene.toJSON() : scene;

    return {
      id: plainScene.id,
      name: plainScene.name,
      description: plainScene.description,
      date: plainScene.date,
      time: plainScene.time,
      weather: plainScene.weather,
      status: plainScene.status,
      statusMeta: this.getStatusMeta(plainScene.status),
      locationId: plainScene.locationId,
      location: plainScene.Location || null,
      descriptionStats: {
        characters: plainScene.description ? plainScene.description.length : 0,
        words: this.countWords(plainScene.description),
      },
      createdAt: plainScene.createdAt,
      updatedAt: plainScene.updatedAt,
    };
  }
}

module.exports = SceneService;
