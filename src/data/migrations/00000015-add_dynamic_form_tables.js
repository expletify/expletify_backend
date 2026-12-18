'use strict';

var Sequelize = require('sequelize');

module.exports = {
    up: async function (queryInterface, Sequelize) {
        await queryInterface.createTable('domains', {
            id: { primaryKey: true, type: Sequelize.UUID },
            name: { unique: true, allowNull: false, type: Sequelize.STRING },
            description: { allowNull: true, type: Sequelize.STRING },
            is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
            createdAt: { allowNull: false, type: Sequelize.DATE },
            updatedAt: { allowNull: false, type: Sequelize.DATE }
        });

        await queryInterface.createTable('document_types', {
            id: { primaryKey: true, type: Sequelize.UUID },
            key: { unique: true, allowNull: false, type: Sequelize.STRING },
            name: { allowNull: false, type: Sequelize.STRING },
            model_name: { allowNull: false, type: Sequelize.STRING },
            description: { allowNull: true, type: Sequelize.STRING },
            system_instruction: { allowNull: true, type: Sequelize.TEXT },
            createdAt: { allowNull: false, type: Sequelize.DATE },
            updatedAt: { allowNull: false, type: Sequelize.DATE }
        });

        await queryInterface.createTable('forms', {
            id: { primaryKey: true, type: Sequelize.UUID },
            domain_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: { model: 'domains', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            name: { allowNull: false, type: Sequelize.STRING },
            description: { allowNull: true, type: Sequelize.STRING },
            is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
            createdAt: { allowNull: false, type: Sequelize.DATE },
            updatedAt: { allowNull: false, type: Sequelize.DATE }
        });

        await queryInterface.createTable('form_pages', {
            id: { primaryKey: true, type: Sequelize.UUID },
            form_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: { model: 'forms', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            page_number: { allowNull: false, type: Sequelize.INTEGER },
            title: { allowNull: true, type: Sequelize.STRING },
            createdAt: { allowNull: false, type: Sequelize.DATE },
            updatedAt: { allowNull: false, type: Sequelize.DATE }
        });

        await queryInterface.createTable('document_fields', {
            id: { primaryKey: true, type: Sequelize.UUID },
            document_type_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: { model: 'document_types', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            field_key: { allowNull: false, type: Sequelize.STRING },
            description: { allowNull: true, type: Sequelize.STRING },
            data_type: { type: Sequelize.STRING, defaultValue: 'STRING' },
            is_required: { type: Sequelize.BOOLEAN, defaultValue: false },
            createdAt: { allowNull: false, type: Sequelize.DATE },
            updatedAt: { allowNull: false, type: Sequelize.DATE }
        });

        await queryInterface.createTable('form_fields', {
            id: { primaryKey: true, type: Sequelize.UUID },
            form_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: { model: 'forms', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            form_page_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: { model: 'form_pages', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            label: { allowNull: false, type: Sequelize.STRING },
            ui_selector_id: { allowNull: false, type: Sequelize.STRING },
            field_type: { type: Sequelize.STRING, defaultValue: 'text' },
            mapped_document_field_id: {
                type: Sequelize.UUID,
                allowNull: true,
                references: { model: 'document_fields', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },
            createdAt: { allowNull: false, type: Sequelize.DATE },
            updatedAt: { allowNull: false, type: Sequelize.DATE }
        });

        await queryInterface.createTable('form_required_documents', {
            id: { primaryKey: true, type: Sequelize.UUID },
            form_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: { model: 'forms', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            document_type_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: { model: 'document_types', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'NO ACTION'
            },
            is_mandatory: { type: Sequelize.BOOLEAN, defaultValue: true },
            createdAt: { allowNull: false, type: Sequelize.DATE },
            updatedAt: { allowNull: false, type: Sequelize.DATE }
        });
    },

    down: async function (queryInterface, Sequelize) {
        await queryInterface.dropTable('form_required_documents');
        await queryInterface.dropTable('form_fields');
        await queryInterface.dropTable('document_fields');
        await queryInterface.dropTable('form_pages');
        await queryInterface.dropTable('forms');
        await queryInterface.dropTable('document_types');
        await queryInterface.dropTable('domains');
    }
};
