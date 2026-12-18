'use strict';

module.exports = {
    up: async function (queryInterface, Sequelize) {
        // 1. Create certificate_templates table
        await queryInterface.createTable('certificate_templates', {
            id: {
                primaryKey: true,
                type: Sequelize.CHAR(36),
                defaultValue: Sequelize.UUIDV4,
            },
            school_id: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                references: { model: 'school_master', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            },
            template_type: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            template_name: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            html_content: {
                type: Sequelize.TEXT('long'),
                allowNull: false,
            },
            page_size: {
                type: Sequelize.STRING,
                allowNull: false,
                defaultValue: 'A4'
            },
            margin: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            is_active: {
                type: Sequelize.BOOLEAN,
                defaultValue: true,
                allowNull: false,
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

        // 2. Create certificate_fields table
        await queryInterface.createTable('certificate_fields', {
            id: {
                primaryKey: true,
                type: Sequelize.CHAR(36),
                defaultValue: Sequelize.UUIDV4,
            },
            template_id: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                references: { model: 'certificate_templates', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            },
            field_key: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            field_label: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            field_type: {
                type: Sequelize.ENUM('text', 'number', 'date', 'select', 'photo', 'textarea'),
                allowNull: false,
                defaultValue: 'text'
            },
            is_required: {
                type: Sequelize.BOOLEAN,
                defaultValue: false,
                allowNull: false,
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
        await queryInterface.addIndex('certificate_templates', ['school_id', 'is_active']);
        await queryInterface.addIndex('certificate_fields', ['template_id']);
    },

    down: async function (queryInterface, Sequelize) {
        await queryInterface.dropTable('certificate_fields');
        await queryInterface.dropTable('certificate_templates');
    }
};
