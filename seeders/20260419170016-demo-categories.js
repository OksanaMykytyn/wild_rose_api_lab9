"use strict";
const { v4: uuidv4 } = require("uuid");

// Фіксовані ID, щоб ми могли використати їх у сідері термінів
const cat1 = "11111111-1111-1111-1111-111111111111";
const cat2 = "22222222-2222-2222-2222-222222222222";
const cat3 = "33333333-3333-3333-3333-333333333333";

module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert("categories", [
      {
        id: cat1,
        name: "Географія",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: cat2,
        name: "Магія",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: cat3,
        name: "Політика",
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete("categories", null, {});
  },
};
