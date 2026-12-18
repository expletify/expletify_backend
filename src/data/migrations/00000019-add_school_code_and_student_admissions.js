'use strict';

module.exports = {
    up: async function (queryInterface, Sequelize) {
        // 1. Add school_code to school_master (idempotent — may already exist from a previous failed run)
        const schoolMasterCols = await queryInterface.describeTable('school_master');
        if (!schoolMasterCols.school_code) {
            await queryInterface.addColumn('school_master', 'school_code', {
                type: Sequelize.STRING,
                allowNull: true,
            });
        }

        // 2. Add school_code index (unique per school) — ignore if already exists
        try {
            await queryInterface.addIndex('school_master', ['school_code'], {
                name: 'school_master_school_code_idx',
                unique: false,
            });
        } catch (e) {
            // index already exists — continue
        }

        // 3. Create student_admissions table
        // NOTE: Sequelize stores UUIDs as CHAR(36) in MySQL.
        //       school_master.id was created that way, so school_id must also
        //       be CHAR(36) for the FK constraint to be accepted by MySQL.
        await queryInterface.createTable('student_admissions', {
            id: {
                primaryKey: true,
                type: Sequelize.CHAR(36),
                defaultValue: Sequelize.UUIDV4,
            },
            school_id: {
                type: Sequelize.CHAR(36),   // must match school_master.id exactly
                allowNull: false,
                references: { model: 'school_master', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            },
            numeric_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            alphanumeric_id: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            full_name: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            gender: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            aadhaar_number: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            dob: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            permanent_address: {
                type: Sequelize.TEXT,
                allowNull: false,
            },
            pincode: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            mothers_name: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            local_address: {
                type: Sequelize.TEXT,
                allowNull: false,
            },
            mobile_number_self: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            mobile_number_guardian: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            religion: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            caste: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            category: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            grade_admission_desired: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            declaration_accepted: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false,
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

        // 4. Composite unique index: school_id + numeric_id (ensure uniqueness per school)
        await queryInterface.addIndex('student_admissions', ['school_id', 'numeric_id'], {
            name: 'student_admissions_school_numeric_unique',
            unique: true,
        });
    },

    down: async function (queryInterface, Sequelize) {
        await queryInterface.dropTable('student_admissions');
        await queryInterface.removeColumn('school_master', 'school_code');
    }
};
