'use strict';

module.exports = {
    up: async function (queryInterface, Sequelize) {
        const columns = [
            'blood_group',
            'mother_tongue',
            'disability',
            'disability_type',
            'email_id',
            'birth_place',
            'grn',
            'admission_type',
            'first_admitted_into',
            'current_standard',
            'fees_structure',
            'student_id',
            'board_registration_no',
            'current_division',
            'current_roll_number',
            'apar_id',
            'pen_number'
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
            'blood_group',
            'mother_tongue',
            'disability',
            'disability_type',
            'email_id',
            'birth_place',
            'grn',
            'admission_type',
            'first_admitted_into',
            'current_standard',
            'fees_structure',
            'student_id',
            'board_registration_no',
            'current_division',
            'current_roll_number',
            'apar_id',
            'pen_number'
        ];

        const tableDescription = await queryInterface.describeTable('student_admissions');

        for (const col of columns) {
            if (tableDescription[col]) {
                await queryInterface.removeColumn('student_admissions', col);
            }
        }
    }
};
