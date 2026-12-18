/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

var info = {
  revision: 1,
  name: 'add_ticket_status_log_table',
  created: '2024-09-13T14:05:08.104Z',
  comment: '',
};

var migrationCommands = [
  {
    fn: 'createTable',
    params: [
      'TicketLogs',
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
        ticketId: {
          onDelete: 'CASCADE',
          onUpdate: 'CASCADE',
          references: {
            model: 'Tickets',
            key: 'id',
          },
          allowNull: false,
          type: Sequelize.UUID,
        },
        status: {
          allowNull: false,
          type: Sequelize.ENUM('Open', 'In Progress', 'Resolved', 'Closed'),
        },
        comment: {
          allowNull: true,
          type: Sequelize.STRING,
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
    params: ['TicketLogs'],
  },
];
module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
