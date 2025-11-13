'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {
    // 1️⃣ Add column as nullable first
    await queryInterface.addColumn('cars', 'location_id', {
      type: Sequelize.INTEGER,
      references: { model: 'locations', key: 'id' },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      allowNull: true // nullable first
    });

    // 2️⃣ Populate existing rows (adjust default ID)
    await queryInterface.sequelize.query(
      'UPDATE cars SET location_id = 1 WHERE location_id IS NULL;'
    );

    // 3️⃣ Make column NOT NULL
    await queryInterface.changeColumn('cars', 'location_id', {
      type: Sequelize.INTEGER,
      references: { model: 'locations', key: 'id' },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      allowNull: false
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('cars', 'location_id');
  }
};
