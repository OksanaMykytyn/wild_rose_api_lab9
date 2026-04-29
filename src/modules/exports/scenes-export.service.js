const AppError = require("../../shared/errors/AppError");

class ScenesExportService {
  constructor(sceneRepository) {
    this.sceneRepository = sceneRepository;
  }

  async prepareScenesExportDataForStrategy(options = {}) {
    const status = options.status || null;

    if (status) {
      this.validateStatus(status);
    }

    const scenes = await this.sceneRepository.findAllForExport({
      status,
    });

    return {
      type: "scenes",
      data: this.prepareScenesExportData(scenes, {
        status,
      }),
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

  validateStatus(status) {
    const allowedStatuses = this.getAllowedStatuses();

    if (!allowedStatuses.includes(status)) {
      throw new AppError("Передано некоректний статус сцени.", 400);
    }
  }

  prepareScenesExportData(scenes, filters = {}) {
    return {
      projectName: "Wild Rose",
      exportedAt: new Date(),
      filterStatus: filters.status || null,
      scenesCount: scenes.length,
      scenes: scenes.map((scene, index) => this.formatScene(scene, index)),
    };
  }

  formatScene(scene, index) {
    const plainScene = scene.toJSON ? scene.toJSON() : scene;

    return {
      order: index + 1,
      id: plainScene.id,
      name: plainScene.name,
      description: plainScene.description || "Опис сцени відсутній.",
      date: plainScene.date || "Дата не вказана",
      time: plainScene.time || "Час не вказано",
      weather: plainScene.weather || "Погода не вказана",
      status: plainScene.status || "Статус не вказано",
      location: plainScene.Location?.name || "Локація не вказана",
      characters: (plainScene.Characters || []).map((character) => ({
        id: character.id,
        name: character.name,
        role: character.SceneCharacter?.role || "Роль не вказана",
      })),
    };
  }
}

module.exports = ScenesExportService;
