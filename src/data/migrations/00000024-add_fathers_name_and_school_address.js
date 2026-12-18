'use strict';

module.exports = {
    up: async function (queryInterface, Sequelize) {
        // Add fathers_name to student_admissions
        const studentAdmissionsDesc = await queryInterface.describeTable('student_admissions');
        if (!studentAdmissionsDesc['fathers_name']) {
            await queryInterface.addColumn('student_admissions', 'fathers_name', {
                type: Sequelize.STRING,
                allowNull: true,
            });
        }

        // Add address to school_master
        const schoolMasterDesc = await queryInterface.describeTable('school_master');
        if (!schoolMasterDesc['address']) {
            await queryInterface.addColumn('school_master', 'address', {
                type: Sequelize.TEXT,
                allowNull: true,
            });
        }
    },

    down: async function (queryInterface, Sequelize) {
        const studentAdmissionsDesc = await queryInterface.describeTable('student_admissions');
        if (studentAdmissionsDesc['fathers_name']) {
            await queryInterface.removeColumn('student_admissions', 'fathers_name');
        }

        const schoolMasterDesc = await queryInterface.describeTable('school_master');
        if (schoolMasterDesc['address']) {
            await queryInterface.removeColumn('school_master', 'address');
        }
    }
};
