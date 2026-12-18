'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.addColumn('form_fields', 'manual_field_key', {
            type: Sequelize.STRING,
            allowNull: true,
            defaultValue: null,
            after: 'field_type' // Optional: place it after field_type
        });
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeColumn('form_fields', 'manual_field_key');
    }
};
