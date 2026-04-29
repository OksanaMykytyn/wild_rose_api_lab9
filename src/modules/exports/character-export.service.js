const AppError = require("../../shared/errors/AppError");

class CharacterExportService {
  constructor(characterRepository) {
    this.characterRepository = characterRepository;
  }

  async prepareCharacterExportData(characterId) {
    if (!characterId) {
      throw new AppError("ID персонажа є обов’язковим.", 400);
    }

    const character =
      await this.characterRepository.findByIdWithScenes(characterId);

    if (!character) {
      throw new AppError("Персонажа не знайдено.", 404);
    }

    return {
      type: "character",
      data: this.prepareCharacterProfile(character),
    };
  }

  prepareCharacterProfile(character) {
    const plainCharacter = character.toJSON ? character.toJSON() : character;
    const scenes = plainCharacter.Scenes || [];

    return {
      id: plainCharacter.id,
      name: plainCharacter.name,
      description: plainCharacter.description || "Опис відсутній.",
      photoUrl: plainCharacter.photoUrl || null,
      projectName: "Wild Rose",
      exportedAt: new Date(),
      scenesCount: scenes.length,
      scenes: scenes.map((scene) => ({
        id: scene.id,
        name: scene.name,
        description: scene.description || "Опис сцени відсутній.",
        date: scene.date || "Дата не вказана",
        time: scene.time || "Час не вказано",
        weather: scene.weather || "Погода не вказана",
        status: scene.status || "Статус не вказано",
        role: scene.SceneCharacter?.role || "Роль не вказана",
        location: scene.Location?.name || "Локація не вказана",
      })),
    };
  }
}

module.exports = CharacterExportService;
