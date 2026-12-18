/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

var info = {
    revision: 14,
    name: 'add_user_document_scan_table',
    created: new Date().toISOString(),
    comment: '',
};

var migrationCommands = [
    {
        fn: 'createTable',
        params: [
            'UserDocumentScans',
            {
                id: {
                    validate: {
                        isUUID: 4,
                    },
                    primaryKey: true,
                    allowNull: false,
                    type: Sequelize.UUID,
                },
                userId: {
                    onDelete: 'CASCADE',
                    onUpdate: 'CASCADE',
                    references: {
                        model: 'Users',
                        key: 'id',
                    },
                    allowNull: false,
                    type: Sequelize.UUID,
                },
                documentType: {
                    allowNull: false,
                    type: Sequelize.STRING,
                },
                status: {
                    allowNull: false,
                    type: Sequelize.STRING,
                },
                metadata: {
                    allowNull: true,
                    type: Sequelize.JSON,
                },
                isPublic: {
                    allowNull: false,
                    type: Sequelize.BOOLEAN,
                    defaultValue: false,
                },
                createdById: {
                    onDelete: 'NO ACTION',
                    onUpdate: 'CASCADE',
                    references: {
                        model: 'Users',
                        key: 'id',
                    },
                    allowNull: false,
                    type: Sequelize.UUID,
                },
                updatedById: {
                    onDelete: 'NO ACTION',
                    onUpdate: 'CASCADE',
                    references: {
                        model: 'Users',
                        key: 'id',
                    },
                    allowNull: false,
                    type: Sequelize.UUID,
                },
                createdAt: {
                    allowNull: false,
                    type: Sequelize.DATE,
                },
                updatedOn: {
                    allowNull: false,
                    type: Sequelize.DATE,
                },
            },
            {},
        ],
    },
];

var rollbackCommands = [
    {
        fn: 'dropTable',
        params: ['UserDocumentScans'],
    },
];

module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
