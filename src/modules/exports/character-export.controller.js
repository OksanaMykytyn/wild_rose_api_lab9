class CharacterExportController {
  constructor(exportFacade) {
    this.exportFacade = exportFacade;

    this.exportCharacterProfile = this.exportCharacterProfile.bind(this);
  }

  async exportCharacterProfile(req, res) {
    const result = await this.exportFacade.exportCharacterProfile(
      req.params.id,
      req.query.format,
    );

    res.setHeader("Content-Type", result.contentType);
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${encodeURIComponent(result.fileName)}"`,
    );

    return res.send(result.buffer);
  }
}

module.exports = CharacterExportController;
