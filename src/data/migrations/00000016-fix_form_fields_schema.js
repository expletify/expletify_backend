'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        try {
            await queryInterface.addColumn('form_fields', 'form_id', {
                type: Sequelize.UUID,
                allowNull: true, // Initially nullable to avoid issues with existing data, though we expect it to be filled
                references: { model: 'forms', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            });
        } catch (e) {
            console.log('Column form_id might already exist or table missing. Error:', e.message);
        }
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.removeColumn('form_fields', 'form_id');
    }
};
