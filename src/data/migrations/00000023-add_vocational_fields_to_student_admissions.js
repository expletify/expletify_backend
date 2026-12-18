'use strict';

module.exports = {
    up: async function (queryInterface, Sequelize) {
        const columns = [
            'last_attended_school',
            'last_school_grade'
        ];

        const tableDescription = await queryInterface.describeTable('student_admissions');

        for (const col of columns) {
            if (!tableDescription[col]) {
                await queryInterface.addColumn('student_admissions', col, {
                    type: Sequelize.STRING,
                    allowNull: true,
                });
            }
        }
    },

    down: async function (queryInterface, Sequelize) {
        const columns = [
            'last_attended_school',
            'last_school_grade'
        ];

        const tableDescription = await queryInterface.describeTable('student_admissions');
        
        for (const col of columns) {
            if (tableDescription[col]) {
                await queryInterface.removeColumn('student_admissions', col);
            }
        }
    }
};
