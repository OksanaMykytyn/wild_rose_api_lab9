const container = require("./shared/container");

const SceneRepository = require("./modules/scenes/scene.repository");
const SceneService = require("./modules/scenes/scene.service");
const SceneController = require("./modules/scenes/scene.controller");

const CharacterRepository = require("./modules/characters/character.repository");
const CharacterService = require("./modules/characters/character.service");
const CharacterController = require("./modules/characters/character.controller");

const TimelineRepository = require("./modules/timeline/timeline.repository");
const TimelineService = require("./modules/timeline/timeline.service");
const TimelineController = require("./modules/timeline/timeline.controller");

const TermRepository = require("./modules/glossary/term.repository");
const CategoryRepository = require("./modules/glossary/category.repository");
const GlossaryService = require("./modules/glossary/glossary.service");
const GlossaryController = require("./modules/glossary/glossary.controller");

const LocationRepository = require("./modules/locations/location.repository");
const LocationService = require("./modules/locations/location.service");
const LocationController = require("./modules/locations/location.controller");

const CharacterExportService = require("./modules/exports/character-export.service");
const CharacterExportController = require("./modules/exports/character-export.controller");

const ScenesExportService = require("./modules/exports/scenes-export.service");
const ScenesExportController = require("./modules/exports/scenes-export.controller");

const ExportFacade = require("./modules/exports/export.facade");

function bootstrap() {
  const sceneRepository = new SceneRepository();
  const characterRepository = new CharacterRepository();

  const locationRepository = new LocationRepository();
  const locationService = new LocationService(locationRepository);
  const locationController = new LocationController(locationService);

  const sceneService = new SceneService(
    sceneRepository,
    characterRepository,
    locationService,
  );
  const sceneController = new SceneController(sceneService);

  const characterService = new CharacterService(characterRepository);
  const characterController = new CharacterController(characterService);

  const timelineRepository = new TimelineRepository();
  const timelineService = new TimelineService(timelineRepository);
  const timelineController = new TimelineController(timelineService);

  const termRepository = new TermRepository();
  const categoryRepository = new CategoryRepository();

  const glossaryService = new GlossaryService(
    termRepository,
    categoryRepository,
  );
  const glossaryController = new GlossaryController(glossaryService);

  const characterExportService = new CharacterExportService(
    characterRepository,
  );
  const scenesExportService = new ScenesExportService(sceneRepository);

  const exportFacade = new ExportFacade(
    characterExportService,
    scenesExportService,
  );

  const characterExportController = new CharacterExportController(exportFacade);
  const scenesExportController = new ScenesExportController(exportFacade);

  container.register("characterExportService", characterExportService);
  container.register("scenesExportService", scenesExportService);
  container.register("exportFacade", exportFacade);
  container.register("characterExportController", characterExportController);
  container.register("scenesExportController", scenesExportController);

  container.register("sceneRepository", sceneRepository);
  container.register("characterRepository", characterRepository);
  container.register("locationRepository", locationRepository);
  container.register("timelineRepository", timelineRepository);
  container.register("termRepository", termRepository);
  container.register("categoryRepository", categoryRepository);

  container.register("locationService", locationService);
  container.register("locationController", locationController);

  container.register("sceneService", sceneService);
  container.register("sceneController", sceneController);

  container.register("characterService", characterService);
  container.register("characterController", characterController);

  container.register("timelineService", timelineService);
  container.register("timelineController", timelineController);

  container.register("glossaryService", glossaryService);
  container.register("glossaryController", glossaryController);
}

module.exports = bootstrap;
