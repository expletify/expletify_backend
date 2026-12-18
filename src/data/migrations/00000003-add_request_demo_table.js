/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

/**
 * Actions summary:
 *
 * createTable "RequestDemos", deps: []
 * changeColumn "userId" on table "TestQuestionAnswers"
 *
 **/

var info = {
  revision: 11,
  name: 'add_request_demo_table',
  created: '2024-07-12T19:59:03.860Z',
  comment: '',
};

var migrationCommands = [
  {
    fn: 'createTable',
    params: [
      'RequestDemos',
      {
        id: {
          validate: {
            isUUID: 4,
          },
          primaryKey: true,
          allowNull: false,
          type: Sequelize.UUID,
        },
        firstName: {
          allowNull: false,
          type: Sequelize.STRING(50),
        },
        lastName: {
          allowNull: false,
          type: Sequelize.STRING(50),
        },
        email: {
          allowNull: false,
          type: Sequelize.STRING(100),
        },
        mobile: {
          allowNull: true,
          type: Sequelize.STRING(20),
        },
        company: {
          allowNull: false,
          type: Sequelize.STRING(50),
        },
        companySize: {
          allowNull: false,
          type: Sequelize.INTEGER,
        },
        roleInCompany: {
          allowNull: false,
          type: Sequelize.STRING(50),
        },
        message: {
          allowNull: false,
          type: Sequelize.STRING(100),
        },
        comments: {
          allowNull: true,
          type: Sequelize.STRING(500),
        },
        status: {
          allowNull: false,
          type: Sequelize.ENUM(
            'Active',
            'Pending',
            'Approved',
            'Duplicate',
            'Rejected',
            'Customer Pending',
            'Resolved',
            'Completed',
          ),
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
  // {
  //   fn: 'addIndex',
  //   params: [
  //     'RequestDemos',
  //     ['mobile'],
  //     {
  //       name: 'idx_req_demo_user_mobile',
  //     },
  //   ],
  // },
  //{
  // fn: 'addIndex',
  //  params: [
  //    'RequestDemos',
  //    ['email'],
  //   {
  //     name: 'idx_req_demo_user_email',
  //    },
  //  ],
  //},
];

var rollbackCommands = [
  {
    fn: 'dropTable',
    params: ['RequestDemos'],
  },
];

module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
