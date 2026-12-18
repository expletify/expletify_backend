'use strict';

module.exports = {
    up: async function (queryInterface, Sequelize) {
        // 1. Add school_language to school_master
        await queryInterface.addColumn('school_master', 'school_language', {
            type: Sequelize.STRING,
            allowNull: false,
            defaultValue: 'english',
        });

        // 2. Create student_admission_details_lingual table
        await queryInterface.createTable('student_admission_details_lingual', {
            id: {
                primaryKey: true,
                type: Sequelize.CHAR(36),
                defaultValue: Sequelize.UUIDV4,
            },
            student_admission_id: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                references: { model: 'student_admissions', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            },
            full_name_marathi: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            permanent_address_marathi: {
                type: Sequelize.TEXT,
                allowNull: true,
            },
            local_address_marathi: {
                type: Sequelize.TEXT,
                allowNull: true,
            },
            mothers_name_marathi: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            fathers_name_marathi: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            birth_place_marathi: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            caste_marathi: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            religion_marathi: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            mother_tongue_marathi: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            last_attended_school_marathi: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
        });

        // 3. Add index for faster lookups
        await queryInterface.addIndex('student_admission_details_lingual', ['student_admission_id']);
    },

    down: async function (queryInterface, Sequelize) {
        await queryInterface.dropTable('student_admission_details_lingual');
        await queryInterface.removeColumn('school_master', 'school_language');
    }
};
