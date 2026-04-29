"use strict";

const { randomUUID } = require("crypto");

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    await queryInterface.bulkInsert("characters", [
      {
        id: randomUUID(),
        name: "Еліана Роуз",
        description:
          "Молода письменниця та головна героїня, яка досліджує таємниці старого маєтку.",
        photo_url: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Маркус Вейл",
        description:
          "Мовчазний хранитель архіву, який знає більше, ніж говорить.",
        photo_url: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Селена Мор",
        description:
          "Подруга Еліани, уважна до деталей і схильна помічати приховані зв’язки між подіями.",
        photo_url: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Оріон Блек",
        description: "Загадковий мандрівник, поява якого змінює хід історії.",
        photo_url: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Аделіна Кроу",
        description:
          "Власниця старої бібліотеки, яка зберігає знання про минуле міста.",
        photo_url: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Теодор Грей",
        description:
          "Колишній дослідник, який намагається приховати помилки минулого.",
        photo_url: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Лівія Найт",
        description: "Художниця, яка бачить у снах образи майбутніх подій.",
        photo_url: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Натаніель Фокс",
        description:
          "Журналіст, який шукає правду про зникнення мешканців міста.",
        photo_url: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Міра Еш",
        description:
          "Дівчина з таємничим минулим, яка володіє важливою частиною легенди.",
        photo_url: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Віктор Рейн",
        description:
          "Антагоніст, який прагне використати стародавні знання для власної вигоди.",
        photo_url: null,
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("characters", {
      name: [
        "Еліана Роуз",
        "Маркус Вейл",
        "Селена Мор",
        "Оріон Блек",
        "Аделіна Кроу",
        "Теодор Грей",
        "Лівія Найт",
        "Натаніель Фокс",
        "Міра Еш",
        "Віктор Рейн",
      ],
    });
  },
};
