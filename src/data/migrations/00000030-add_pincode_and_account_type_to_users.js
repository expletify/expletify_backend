'use strict';

module.exports = {
  up: async function (queryInterface, Sequelize) {
    await queryInterface.addColumn('Users', 'pincode', {
      type: Sequelize.STRING(10),
      allowNull: true,
    });
    await queryInterface.addColumn('Users', 'accountType', {
      type: Sequelize.STRING(50),
      allowNull: true,
      defaultValue: 'personal',
    });
  },

  down: async function (queryInterface, Sequelize) {
    await queryInterface.removeColumn('Users', 'pincode');
    await queryInterface.removeColumn('Users', 'accountType');
  },
};
