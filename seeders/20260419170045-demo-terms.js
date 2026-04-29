"use strict";
const { v4: uuidv4 } = require("uuid");

const cat1 = "11111111-1111-1111-1111-111111111111"; // Географія
const cat2 = "22222222-2222-2222-2222-222222222222"; // Магія
const cat3 = "33333333-3333-3333-3333-333333333333"; // Політика

module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert("terms", [
      // Категорія: Географія
      {
        id: uuidv4(),
        name: "Долина Шипів",
        description: "Небезпечна територія на півночі.",
        category_id: cat1,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: "Срібне Озеро",
        description: "Джерело питної води для столиці.",
        category_id: cat1,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: "Туманні Скелі",
        description: "Гори, де ніколи не заходить сонце.",
        category_id: cat1,
        created_at: new Date(),
        updated_at: new Date(),
      },

      // Категорія: Магія
      {
        id: uuidv4(),
        name: "Ефір",
        alternative_name: "Першоматерія",
        description: "Основа всіх заклять.",
        category_id: cat2,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: "Ритуал Пробудження",
        description: "Обряд для ініціації нових магів.",
        category_id: cat2,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: "Чорна Кров",
        alternative_name: "Прокляття",
        description: "Магічна хвороба, що забирає сили.",
        category_id: cat2,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: "Артефакт Сонця",
        description: "Камінь, що випромінює чисте світло.",
        category_id: cat2,
        created_at: new Date(),
        updated_at: new Date(),
      },

      // Категорія: Політика
      {
        id: uuidv4(),
        name: "Рада Семи",
        description: "Вищий орган правління державою.",
        category_id: cat3,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: "Едикт про Мир",
        description: "Закон, що забороняє використання магії у містах.",
        category_id: cat3,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: "Орден Троянди",
        description: "Таємна організація, що захищає королівську родину.",
        category_id: cat3,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete("terms", null, {});
  },
};
