const fs = require("fs");
const PDFDocument = require("pdfkit");

class PdfExportStrategy {
  getContentType() {
    return "application/pdf";
  }

  getExtension() {
    return "pdf";
  }

  async generate(exportData) {
    if (exportData.type === "character") {
      return await this.generateCharacterPdf(exportData.data);
    }

    if (exportData.type === "scenes") {
      return await this.generateScenesPdf(exportData.data);
    }

    throw new Error("Unsupported export data type for PDF export.");
  }

  async generateCharacterPdf(profile) {
    return await new Promise((resolve, reject) => {
      const chunks = [];
      const doc = this.createPdfDocument();

      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", reject);

      doc.fontSize(20).text(profile.projectName, { align: "center" });
      doc.moveDown(0.5);

      doc
        .fontSize(10)
        .text(`Дата експорту: ${this.formatDate(profile.exportedAt)}`, {
          align: "center",
        });

      doc.moveDown(2);

      doc.fontSize(18).text(`Анкета персонажа: ${profile.name}`);
      doc.moveDown();

      doc.fontSize(12).text(`Ім’я персонажа: ${profile.name}`);
      doc.moveDown(0.5);
      doc.text(`Опис: ${profile.description}`);

      if (profile.photoUrl) {
        doc.moveDown(0.5);
        doc.text(`Посилання на фото: ${profile.photoUrl}`);
      }

      doc.moveDown();

      doc.fontSize(15).text(`Пов’язані сцени (${profile.scenesCount})`, {
        underline: true,
      });

      doc.moveDown();

      if (profile.scenes.length === 0) {
        doc.fontSize(12).text("Персонаж поки не доданий до жодної сцени.");
      } else {
        profile.scenes.forEach((scene, index) => {
          doc.fontSize(13).text(`${index + 1}. ${scene.name}`);
          doc.fontSize(11).text(`Дата і час: ${scene.date}, ${scene.time}`);
          doc.text(`Локація: ${scene.location}`);
          doc.text(`Погода: ${scene.weather}`);
          doc.text(`Статус: ${scene.status}`);
          doc.text(`Роль у сцені: ${scene.role}`);
          doc.text(`Опис сцени: ${scene.description}`);
          doc.moveDown();
        });
      }

      doc.end();
    });
  }

  async generateScenesPdf(data) {
    return await new Promise((resolve, reject) => {
      const chunks = [];
      const doc = this.createPdfDocument();

      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", reject);

      doc.fontSize(20).text(data.projectName, { align: "center" });
      doc.moveDown(0.5);

      doc
        .fontSize(10)
        .text(`Дата експорту: ${this.formatDate(data.exportedAt)}`, {
          align: "center",
        });

      doc.moveDown(2);

      doc.fontSize(18).text("Список сцен");
      doc.moveDown();

      doc
        .fontSize(12)
        .text(`Фільтр за статусом: ${data.filterStatus || "усі сцени"}`);

      doc.text(`Кількість сцен: ${data.scenesCount}`);
      doc.moveDown();

      if (data.scenes.length === 0) {
        doc.text("Сцени за вибраними параметрами відсутні.");
      } else {
        data.scenes.forEach((scene) => {
          doc.fontSize(14).text(`${scene.order}. ${scene.name}`);
          doc.fontSize(11).text(`Дата і час: ${scene.date}, ${scene.time}`);
          doc.text(`Локація: ${scene.location}`);
          doc.text(`Погода: ${scene.weather}`);
          doc.text(`Статус: ${scene.status}`);
          doc.text(`Учасники: ${this.formatCharacters(scene.characters)}`);
          doc.text(`Опис: ${scene.description}`);
          doc.moveDown();
        });
      }

      doc.end();
    });
  }

  createPdfDocument() {
    const doc = new PDFDocument({
      margin: 50,
      size: "A4",
    });

    const fontPath = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf";

    if (fs.existsSync(fontPath)) {
      doc.font(fontPath);
    }

    return doc;
  }

  formatCharacters(characters) {
    if (!characters || characters.length === 0) {
      return "Учасники не вказані";
    }

    return characters
      .map((character) => `${character.name} (${character.role})`)
      .join(", ");
  }

  formatDate(date) {
    return new Intl.DateTimeFormat("uk-UA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  }
}

module.exports = PdfExportStrategy;
