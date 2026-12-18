/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

var info = {
  revision: 1,
  name: 'add_ticket_table',
  created: '2024-09-12T14:40:07.450Z',
  comment: '',
};

var migrationCommands = [
  {
    fn: 'createTable',
    params: [
      'Tickets',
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
          onDelete: 'CASCADE',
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
        userId: {
          onDelete: 'NO ACTION',
          onUpdate: 'CASCADE',
          references: {
            model: 'Users',
            key: 'id',
          },
          allowNull: false,
          type: Sequelize.UUID,
        },
        assignedToId: {
          onDelete: 'NO ACTION',
          onUpdate: 'CASCADE',
          references: {
            model: 'Users',
            key: 'id',
          },
          allowNull: true,
          type: Sequelize.UUID,
        },
        subject: {
          allowNull: false,
          type: Sequelize.STRING,
        },
        description: {
          allowNull: false,
          type: Sequelize.TEXT,
        },
        priority: {
          allowNull: false,
          type: Sequelize.ENUM('Low', 'Medium', 'High', 'Critical'),
        },
        status: {
          allowNull: false,
          type: Sequelize.ENUM('Open', 'In Progress', 'Resolved', 'Closed'),
        },
        category: {
          allowNull: false,
          type: Sequelize.ENUM('Technical', 'Billing', 'General Inquiry'),
        },
        comment: {
          allowNull: true,
          type: Sequelize.STRING,
        },
        closedAt: {
          allowNull: true,
          type: Sequelize.DATE,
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
    params: ['Tickets'],
  },
];

module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
