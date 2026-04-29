const AppError = require("../../../shared/errors/AppError");

const DocxExportStrategy = require("../strategies/docx-export.strategy");
const PdfExportStrategy = require("../strategies/pdf-export.strategy");

class ExportStrategyFactory {
  static create(format) {
    const normalizedFormat = String(format || "docx").toLowerCase();

    if (normalizedFormat === "docx") {
      return new DocxExportStrategy();
    }

    if (normalizedFormat === "pdf") {
      return new PdfExportStrategy();
    }

    throw new AppError("Формат експорту має бути 'docx' або 'pdf'.", 400);
  }
}

module.exports = ExportStrategyFactory;
