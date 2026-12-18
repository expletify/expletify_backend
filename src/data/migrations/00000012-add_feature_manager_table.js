/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

var info = {
  revision: 1,
  name: 'add_feature_manager_table',
  created: '2024-11-05T13:12:51.861Z',
  comment: '',
};

var migrationCommands = [
  {
    fn: 'createTable',
    params: [
      'FeatureManagers',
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
        featureKey: {
          unique: true,
          allowNull: false,
          type: Sequelize.STRING,
        },
        status: {
          allowNull: false,
          type: Sequelize.ENUM('Active', 'Disable'),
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
    params: ['FeatureManagers'],
  },
];
module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
