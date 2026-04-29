const ExportStrategyFactory = require("./factories/export-strategy.factory");

class ExportFacade {
  constructor(characterExportService, scenesExportService) {
    this.characterExportService = characterExportService;
    this.scenesExportService = scenesExportService;
  }

  async exportCharacterProfile(characterId, format) {
    const exportData =
      await this.characterExportService.prepareCharacterExportData(characterId);

    const strategy = ExportStrategyFactory.create(format);
    const buffer = await strategy.generate(exportData);

    return {
      buffer,
      contentType: strategy.getContentType(),
      fileName: this.createFileName(
        `wild_rose_character_${exportData.data.name}`,
        strategy.getExtension(),
      ),
    };
  }

  async exportScenesList(options = {}) {
    const exportData =
      await this.scenesExportService.prepareScenesExportDataForStrategy(
        options,
      );

    const strategy = ExportStrategyFactory.create(options.format);
    const buffer = await strategy.generate(exportData);

    return {
      buffer,
      contentType: strategy.getContentType(),
      fileName: this.createFileName(
        `wild_rose_scenes_${exportData.data.filterStatus || "all"}`,
        strategy.getExtension(),
      ),
    };
  }

  createFileName(baseName, extension) {
    const safeName = baseName
      .replace(/[^\p{L}\p{N}]+/gu, "_")
      .replace(/^_+|_+$/g, "")
      .toLowerCase();

    return `${safeName}.${extension}`;
  }
}

module.exports = ExportFacade;
