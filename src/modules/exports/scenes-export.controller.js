class ScenesExportController {
  constructor(exportFacade) {
    this.exportFacade = exportFacade;

    this.exportScenesList = this.exportScenesList.bind(this);
  }

  async exportScenesList(req, res) {
    const result = await this.exportFacade.exportScenesList({
      format: req.query.format,
      status: req.query.status,
    });

    res.setHeader("Content-Type", result.contentType);
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${encodeURIComponent(result.fileName)}"`,
    );

    return res.send(result.buffer);
  }
}

module.exports = ScenesExportController;
