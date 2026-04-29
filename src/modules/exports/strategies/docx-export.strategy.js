const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
} = require("docx");

class DocxExportStrategy {
  getContentType() {
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  }

  getExtension() {
    return "docx";
  }

  async generate(exportData) {
    if (exportData.type === "character") {
      return await this.generateCharacterDocx(exportData.data);
    }

    if (exportData.type === "scenes") {
      return await this.generateScenesDocx(exportData.data);
    }

    throw new Error("Unsupported export data type for DOCX export.");
  }

  async generateCharacterDocx(profile) {
    const children = [
      new Paragraph({
        text: profile.projectName,
        heading: HeadingLevel.TITLE,
        alignment: AlignmentType.CENTER,
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: `Дата експорту: ${this.formatDate(profile.exportedAt)}`,
            italics: true,
          }),
        ],
        alignment: AlignmentType.CENTER,
      }),

      new Paragraph({ text: "" }),

      new Paragraph({
        text: `Анкета персонажа: ${profile.name}`,
        heading: HeadingLevel.HEADING_1,
      }),

      new Paragraph({
        children: [
          new TextRun({ text: "Ім’я персонажа: ", bold: true }),
          new TextRun(profile.name),
        ],
      }),

      new Paragraph({
        children: [
          new TextRun({ text: "Опис: ", bold: true }),
          new TextRun(profile.description),
        ],
      }),
    ];

    if (profile.photoUrl) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: "Посилання на фото: ", bold: true }),
            new TextRun(profile.photoUrl),
          ],
        }),
      );
    }

    children.push(
      new Paragraph({ text: "" }),
      new Paragraph({
        text: `Пов’язані сцени (${profile.scenesCount})`,
        heading: HeadingLevel.HEADING_2,
      }),
    );

    if (profile.scenes.length === 0) {
      children.push(
        new Paragraph({
          text: "Персонаж поки не доданий до жодної сцени.",
        }),
      );
    } else {
      profile.scenes.forEach((scene, index) => {
        children.push(
          new Paragraph({
            text: `${index + 1}. ${scene.name}`,
            heading: HeadingLevel.HEADING_3,
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Дата і час: ", bold: true }),
              new TextRun(`${scene.date}, ${scene.time}`),
            ],
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Локація: ", bold: true }),
              new TextRun(scene.location),
            ],
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Погода: ", bold: true }),
              new TextRun(scene.weather),
            ],
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Статус: ", bold: true }),
              new TextRun(scene.status),
            ],
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Роль у сцені: ", bold: true }),
              new TextRun(scene.role),
            ],
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Опис сцени: ", bold: true }),
              new TextRun(scene.description),
            ],
          }),

          new Paragraph({ text: "" }),
        );
      });
    }

    const document = new Document({
      sections: [
        {
          properties: {},
          children,
        },
      ],
    });

    return await Packer.toBuffer(document);
  }

  async generateScenesDocx(data) {
    const children = [
      new Paragraph({
        text: data.projectName,
        heading: HeadingLevel.TITLE,
        alignment: AlignmentType.CENTER,
      }),

      new Paragraph({
        children: [
          new TextRun({
            text: `Дата експорту: ${this.formatDate(data.exportedAt)}`,
            italics: true,
          }),
        ],
        alignment: AlignmentType.CENTER,
      }),

      new Paragraph({ text: "" }),

      new Paragraph({
        text: "Список сцен",
        heading: HeadingLevel.HEADING_1,
      }),

      new Paragraph({
        children: [
          new TextRun({ text: "Фільтр за статусом: ", bold: true }),
          new TextRun(data.filterStatus || "усі сцени"),
        ],
      }),

      new Paragraph({
        children: [
          new TextRun({ text: "Кількість сцен: ", bold: true }),
          new TextRun(String(data.scenesCount)),
        ],
      }),

      new Paragraph({ text: "" }),
    ];

    if (data.scenes.length === 0) {
      children.push(
        new Paragraph({
          text: "Сцени за вибраними параметрами відсутні.",
        }),
      );
    } else {
      data.scenes.forEach((scene) => {
        children.push(
          new Paragraph({
            text: `${scene.order}. ${scene.name}`,
            heading: HeadingLevel.HEADING_2,
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Дата і час: ", bold: true }),
              new TextRun(`${scene.date}, ${scene.time}`),
            ],
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Локація: ", bold: true }),
              new TextRun(scene.location),
            ],
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Погода: ", bold: true }),
              new TextRun(scene.weather),
            ],
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Статус: ", bold: true }),
              new TextRun(scene.status),
            ],
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Учасники: ", bold: true }),
              new TextRun(this.formatCharacters(scene.characters)),
            ],
          }),

          new Paragraph({
            children: [
              new TextRun({ text: "Опис: ", bold: true }),
              new TextRun(scene.description),
            ],
          }),

          new Paragraph({ text: "" }),
        );
      });
    }

    const document = new Document({
      sections: [
        {
          properties: {},
          children,
        },
      ],
    });

    return await Packer.toBuffer(document);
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

module.exports = DocxExportStrategy;
