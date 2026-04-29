const AppError = require("../../shared/errors/AppError");

class TimelineService {
  constructor(timelineRepository) {
    this.timelineRepository = timelineRepository;
  }

  async getGlobalTimeline(filters = {}) {
    this.validateFilters(filters);

    const scenes = await this.timelineRepository.findTimelineScenes(filters);

    return {
      filters: {
        locationId: filters.locationId || null,
        characterId: filters.characterId || null,
      },
      scenesCount: scenes.length,
      timeline: scenes.map((scene, index) =>
        this.formatTimelineItem(scene, index),
      ),
    };
  }

  validateFilters(filters) {
    if (filters.locationId && !this.isValidUuid(filters.locationId)) {
      throw new AppError("Некоректний формат locationId.", 400);
    }

    if (filters.characterId && !this.isValidUuid(filters.characterId)) {
      throw new AppError("Некоректний формат characterId.", 400);
    }
  }

  isValidUuid(value) {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    return uuidRegex.test(value);
  }

  formatTimelineItem(scene, index) {
    const plainScene = scene.toJSON ? scene.toJSON() : scene;

    return {
      order: index + 1,
      id: plainScene.id,
      name: plainScene.name,
      sceneUrl: `/api/scenes/${plainScene.id}`,
      date: plainScene.date,
      time: plainScene.time,
      status: plainScene.status,
      weather: plainScene.weather,
      preview: this.createPreview(plainScene.description),
      location: plainScene.Location
        ? {
            id: plainScene.Location.id,
            name: plainScene.Location.name,
          }
        : null,
      characters: (plainScene.Characters || []).map((character) => ({
        id: character.id,
        name: character.name,
        role: character.SceneCharacter?.role || null,
      })),
    };
  }

  createPreview(description) {
    if (!description) {
      return null;
    }

    const maxLength = 120;

    if (description.length <= maxLength) {
      return description;
    }

    return `${description.slice(0, maxLength).trim()}...`;
  }
}

module.exports = TimelineService;
