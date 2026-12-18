'use strict';

module.exports = {
    up: async function (queryInterface, Sequelize) {
        await queryInterface.addColumn('form_fields', 'field_options', {
            type: Sequelize.JSON,
            allowNull: true,
            defaultValue: null,
            comment: 'JSON array of option mappings for radio/select fields: [{ extractedValue, targetSelector?, targetValue?, targetText? }]'
        });

        await queryInterface.addColumn('form_fields', 'date_pattern', {
            type: Sequelize.STRING,
            allowNull: true,
            defaultValue: null,
            comment: 'Date format pattern for date fields, e.g. DD-MM-YYYY, YYYY-MM-DD'
        });
    },

    down: async function (queryInterface, Sequelize) {
        await queryInterface.removeColumn('form_fields', 'field_options');
        await queryInterface.removeColumn('form_fields', 'date_pattern');
    }
};
