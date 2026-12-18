'use strict';

module.exports = {
    up: async function (queryInterface, Sequelize) {
        await queryInterface.addColumn('certificate_fields', 'is_bilingual', {
            type: Sequelize.CHAR(1),
            allowNull: false,
            defaultValue: 'N',
        });
    },

    down: async function (queryInterface, Sequelize) {
        await queryInterface.removeColumn('certificate_fields', 'is_bilingual');
    }
};
