/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

var info = {
  revision: 1,
  name: 'add_default_email_assignment_table',
  created: '2024-11-22T09:42:41.896Z',
  comment: '',
};

var migrationCommands = [
  {
    fn: 'createTable',
    params: [
      'DefaultEmailAssignments',
      {
        id: {
          validate: {
            isUUID: 4,
          },
          primaryKey: true,
          allowNull: false,
          type: Sequelize.UUID,
        },
        isPublic: {
          allowNull: false,
          type: Sequelize.BOOLEAN,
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
        key: {
          allowNull: false,
          type: Sequelize.STRING(50),
        },
        value: {
          allowNull: false,
          type: Sequelize.TEXT,
        },
        category: {
          allowNull: false,
          type: Sequelize.ENUM('General', 'Technical', 'Behavioral'),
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
    params: ['DefaultEmailAssignments'],
  },
];

module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
