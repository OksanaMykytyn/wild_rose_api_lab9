const AppError = require("../../shared/errors/AppError");

class CharacterService {
  constructor(characterRepository) {
    this.characterRepository = characterRepository;
  }

  async createCharacter(data) {
    const preparedData = this.prepareCharacterData(data);

    this.validateCharacterData(preparedData);

    const existingCharacter = await this.characterRepository.findByName(
      preparedData.name,
    );

    if (existingCharacter) {
      throw new AppError("Персонаж з таким ім’ям уже існує.", 409);
    }

    const character =
      await this.characterRepository.createCharacter(preparedData);

    return this.formatCharacterResponse(character);
  }

  async getAllCharacters() {
    const characters = await this.characterRepository.findAll({
      order: [["name", "ASC"]],
    });

    return characters.map((character) =>
      this.formatCharacterResponse(character),
    );
  }

  async getCharacterById(id) {
    if (!id) {
      throw new AppError("ID персонажа є обов’язковим.", 400);
    }

    const character = await this.characterRepository.findByIdWithScenes(id);

    if (!character) {
      throw new AppError("Персонажа не знайдено.", 404);
    }

    return this.formatCharacterProfileResponse(character);
  }

  async getCharacterScenes(id) {
    if (!id) {
      throw new AppError("ID персонажа є обов’язковим.", 400);
    }

    const character = await this.characterRepository.findCharacterScenes(id);

    if (!character) {
      throw new AppError("Персонажа не знайдено.", 404);
    }

    const plainCharacter = character.toJSON();
    const scenes = plainCharacter.Scenes || [];

    return {
      character: {
        id: plainCharacter.id,
        name: plainCharacter.name,
      },
      scenesCount: scenes.length,
      scenes: scenes.map((scene) => ({
        id: scene.id,
        name: scene.name,
        sceneUrl: `/api/scenes/${scene.id}`,
        description: scene.description,
        date: scene.date,
        time: scene.time,
        weather: scene.weather,
        status: scene.status,
        role: scene.SceneCharacter?.role || null,
        location: scene.Location || null,
      })),
    };
  }

  async updateCharacter(id, data) {
    if (!id) {
      throw new AppError("ID персонажа є обов’язковим.", 400);
    }

    const character = await this.characterRepository.findById(id);

    if (!character) {
      throw new AppError("Персонажа не знайдено.", 404);
    }

    const preparedData = this.prepareCharacterData(data, true);

    this.validateCharacterData(preparedData, true);

    if (preparedData.name && preparedData.name !== character.name) {
      const existingCharacter = await this.characterRepository.findByName(
        preparedData.name,
      );

      if (existingCharacter) {
        throw new AppError("Персонаж з таким ім’ям уже існує.", 409);
      }
    }

    const updatedCharacter = await this.characterRepository.updateCharacter(
      id,
      preparedData,
    );

    return this.formatCharacterResponse(updatedCharacter);
  }

  async deleteCharacter(id) {
    if (!id) {
      throw new AppError("ID персонажа є обов’язковим.", 400);
    }

    const character = await this.characterRepository.findById(id);

    if (!character) {
      throw new AppError("Персонажа не знайдено.", 404);
    }

    await this.characterRepository.deleteCharacter(id);

    return {
      id,
      message: "Персонажа успішно видалено.",
    };
  }

  prepareCharacterData(data, isUpdate = false) {
    const preparedData = {};

    if (!isUpdate || data.name !== undefined) {
      preparedData.name = data.name?.trim();
    }

    if (!isUpdate || data.description !== undefined) {
      preparedData.description = data.description?.trim() || null;
    }

    if (!isUpdate || data.photoUrl !== undefined) {
      preparedData.photoUrl = data.photoUrl?.trim() || null;
    }

    return preparedData;
  }

  validateCharacterData(data, isUpdate = false) {
    if (!isUpdate && !data.name) {
      throw new AppError("Ім’я персонажа є обов’язковим.", 400);
    }

    if (data.name !== undefined && !data.name) {
      throw new AppError("Ім’я персонажа не може бути порожнім.", 400);
    }

    if (data.name && data.name.length < 2) {
      throw new AppError(
        "Ім’я персонажа має містити щонайменше 2 символи.",
        400,
      );
    }

    if (data.photoUrl && !this.isValidUrl(data.photoUrl)) {
      throw new AppError("Посилання на фото має бути коректним URL.", 400);
    }
  }

  isValidUrl(value) {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  }

  formatCharacterResponse(character) {
    const plainCharacter = character.toJSON ? character.toJSON() : character;

    return {
      id: plainCharacter.id,
      name: plainCharacter.name,
      description: plainCharacter.description,
      photoUrl: plainCharacter.photoUrl,
      createdAt: plainCharacter.createdAt,
      updatedAt: plainCharacter.updatedAt,
    };
  }

  formatCharacterProfileResponse(character) {
    const plainCharacter = character.toJSON();

    const scenes = plainCharacter.Scenes || [];

    return {
      id: plainCharacter.id,
      name: plainCharacter.name,
      description: plainCharacter.description,
      photoUrl: plainCharacter.photoUrl,
      relatedScenesCount: scenes.length,
      relatedScenes: scenes.map((scene) => ({
        id: scene.id,
        name: scene.name,
        description: scene.description,
        date: scene.date,
        time: scene.time,
        weather: scene.weather,
        status: scene.status,
        role: scene.SceneCharacter?.role || null,
        location: scene.Location || null,
      })),
      createdAt: plainCharacter.createdAt,
      updatedAt: plainCharacter.updatedAt,
    };
  }
}

module.exports = CharacterService;
