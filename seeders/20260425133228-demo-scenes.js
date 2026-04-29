"use strict";

const { randomUUID } = require("crypto");

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    await queryInterface.bulkInsert("scenes", [
      {
        id: randomUUID(),
        name: "Прибуття до старого маєтку",
        description:
          "Еліана вперше бачить покинутий маєток і помічає дику троянду біля воріт.",
        date: "2026-04-01",
        time: "09:30:00",
        weather: "туманно",
        status: "чернетка",
        location_id: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Знайдена записка в бібліотеці",
        description:
          "У старій книзі Еліана знаходить записку з незнайомим символом.",
        date: "2026-04-01",
        time: "14:15:00",
        weather: "дощ",
        status: "у процесі написання",
        location_id: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Розмова з Маркусом",
        description:
          "Маркус натякає, що маєток пов’язаний із давньою родинною таємницею.",
        date: "2026-04-02",
        time: "11:00:00",
        weather: "хмарно",
        status: "чернетка",
        location_id: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Нічний сон Лівії",
        description:
          "Лівія бачить у сні коридор, якого не існує на плані маєтку.",
        date: "2026-04-03",
        time: "02:20:00",
        weather: "нічна гроза",
        status: "у процесі редагування",
        location_id: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Пошук прихованих дверей",
        description:
          "Герої досліджують західне крило маєтку та знаходять сліди прихованого проходу.",
        date: "2026-04-03",
        time: "18:45:00",
        weather: "похмуро",
        status: "чернетка",
        location_id: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Зустріч з Оріоном",
        description:
          "Оріон з’являється біля воріт маєтку й попереджає Еліану про небезпеку.",
        date: "2026-04-04",
        time: "16:00:00",
        weather: "вітер",
        status: "у процесі написання",
        location_id: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Таємниця старого архіву",
        description:
          "У міському архіві знаходиться документ, який підтверджує існування забутої родини.",
        date: "2026-04-05",
        time: "10:10:00",
        weather: "сонячно",
        status: "готово",
        location_id: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Конфлікт із Віктором",
        description:
          "Віктор намагається переконати Еліану віддати йому знайдену записку.",
        date: "2026-04-06",
        time: "19:25:00",
        weather: "дощ",
        status: "у процесі редагування",
        location_id: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Відкриття підземного проходу",
        description:
          "Герої знаходять підземний хід, який веде до закинутої каплиці.",
        date: "2026-04-07",
        time: "21:00:00",
        weather: "холодно",
        status: "чернетка",
        location_id: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        name: "Клятва біля дикої троянди",
        description:
          "Еліана вирішує продовжити розслідування, незважаючи на небезпеку.",
        date: "2026-04-08",
        time: "08:40:00",
        weather: "ранковий туман",
        status: "готово",
        location_id: null,
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("scenes", {
      name: [
        "Прибуття до старого маєтку",
        "Знайдена записка в бібліотеці",
        "Розмова з Маркусом",
        "Нічний сон Лівії",
        "Пошук прихованих дверей",
        "Зустріч з Оріоном",
        "Таємниця старого архіву",
        "Конфлікт із Віктором",
        "Відкриття підземного проходу",
        "Клятва біля дикої троянди",
      ],
    });
  },
};
