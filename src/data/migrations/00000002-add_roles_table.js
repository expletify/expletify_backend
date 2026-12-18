/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

/**
 * Actions summary:
 *
 * createTable "Roles", deps: []
 * createTable "UserRoles", deps: [Users, Users, Roles]
 *
 **/

var info = {
  revision: 2,
  name: 'add_user_roles_table',
  created: '2024-07-10T15:21:43.948Z',
  comment: '',
};

var migrationCommands = [
  //   {
  //     fn: 'createTable',
  //     params: [
  //       'Roles',
  //       {
  //         id: {
  //           validate: {
  //             isUUID: 4,
  //           },
  //           primaryKey: true,
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         isPublic: {
  //           allowNull: false,
  //           type: Sequelize.BOOLEAN,
  //         },
  //         createdById: {
  //           onDelete: 'NO ACTION',
  //           onUpdate: 'CASCADE',
  //           references: {
  //             model: 'Users',
  //             key: 'id',
  //           },
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         updatedById: {
  //           onDelete: 'NO ACTION',
  //           onUpdate: 'CASCADE',
  //           references: {
  //             model: 'Users',
  //             key: 'id',
  //           },
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         name: {
  //           unique: true,
  //           allowNull: false,
  //           type: Sequelize.STRING,
  //         },
  //         createdAt: {
  //           allowNull: false,
  //           type: Sequelize.DATE,
  //         },
  //         updatedOn: {
  //           allowNull: false,
  //           type: Sequelize.DATE,
  //         },
  //       },
  //       {},
  //     ],
  //   },
  //   {
  //     fn: 'createTable',
  //     params: [
  //       'UserRoles',
  //       {
  //         id: {
  //           validate: {
  //             isUUID: 4,
  //           },
  //           primaryKey: true,
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         isPublic: {
  //           allowNull: false,
  //           type: Sequelize.BOOLEAN,
  //         },
  //         createdById: {
  //           onDelete: 'CASCADE',
  //           onUpdate: 'CASCADE',
  //           references: {
  //             model: 'Users',
  //             key: 'id',
  //           },
  //           unique: 'UserRoles_roleId_createdById_unique',
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         updatedById: {
  //           onDelete: 'NO ACTION',
  //           onUpdate: 'CASCADE',
  //           references: {
  //             model: 'Users',
  //             key: 'id',
  //           },
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         userId: {
  //           onDelete: 'CASCADE',
  //           onUpdate: 'CASCADE',
  //           references: {
  //             model: 'Roles',
  //             key: 'id',
  //           },
  //           unique: 'UserRoles_userId_createdById_unique',
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         roleId: {
  //           onDelete: 'CASCADE',
  //           onUpdate: 'CASCADE',
  //           references: {
  //             model: 'Roles',
  //             key: 'id',
  //           },
  //           unique: 'UserRoles_roleId_createdById_unique',
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         createdAt: {
  //           allowNull: false,
  //           type: Sequelize.DATE,
  //         },
  //         updatedOn: {
  //           allowNull: false,
  //           type: Sequelize.DATE,
  //         },
  //       },
  //       {},
  //     ],
  //   },
  //   {
  //     fn: 'createTable',
  //     params: [
  //       'Permissions',
  //       {
  //         id: {
  //           validate: {
  //             isUUID: 4,
  //           },
  //           primaryKey: true,
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         isPublic: {
  //           allowNull: false,
  //           type: Sequelize.BOOLEAN,
  //         },
  //         createdById: {
  //           onDelete: 'NO ACTION',
  //           onUpdate: 'CASCADE',
  //           references: {
  //             model: 'Users',
  //             key: 'id',
  //           },
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         updatedById: {
  //           onDelete: 'NO ACTION',
  //           onUpdate: 'CASCADE',
  //           references: {
  //             model: 'Users',
  //             key: 'id',
  //           },
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         name: {
  //           allowNull: false,
  //           type: Sequelize.STRING,
  //         },
  //         createdAt: {
  //           allowNull: false,
  //           type: Sequelize.DATE,
  //         },
  //         updatedOn: {
  //           allowNull: false,
  //           type: Sequelize.DATE,
  //         },
  //       },
  //       {},
  //     ],
  //   },
  //   {
  //     fn: 'createTable',
  //     params: [
  //       'RolePermissions',
  //       {
  //         id: {
  //           validate: {
  //             isUUID: 4,
  //           },
  //           primaryKey: true,
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         roleId: {
  //           onDelete: 'CASCADE',
  //           onUpdate: 'CASCADE',
  //           references: {
  //             model: 'Roles',
  //             key: 'id',
  //           },
  //           unique: 'RolePermissions_permissionId_roleId_unique',
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         permissionId: {
  //           onDelete: 'CASCADE',
  //           onUpdate: 'CASCADE',
  //           references: {
  //             model: 'Permissions',
  //             key: 'id',
  //           },
  //           unique: 'RolePermissions_permissionId_roleId_unique',
  //           allowNull: false,
  //           type: Sequelize.UUID,
  //         },
  //         createdAt: {
  //           allowNull: false,
  //           type: Sequelize.DATE,
  //         },
  //         updatedOn: {
  //           allowNull: false,
  //           type: Sequelize.DATE,
  //         },
  //       },
  //       {},
  //    ],
  // },
];

var rollbackCommands = [
  {
    //     fn: 'dropTable',
    //     params: ['UserRoles'],
    //   },
    //   {
    //     fn: 'dropTable',
    //     params: ['Roles'],
    //   },
    //   {
    //     fn: 'dropTable',
    //     params: ['RolePermissions'],
    //   },
    //   {
    //     fn: 'dropTable',
    //     params: ['Permissions'],
  },
];

module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
