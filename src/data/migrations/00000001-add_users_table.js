/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

/**
 * Actions summary:
 *
 * createTable "Users", deps: []
 *
 **/

var info = {
  revision: 1,
  name: 'add_users_table',
  created: '2024-07-10T15:09:35.775Z',
  comment: '',
};

var migrationCommands = [
  {
    fn: 'createTable',
    params: [
      'Users',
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
        gender: {
          allowNull: true,
          type: Sequelize.ENUM('Male', 'Female', 'Other'),
        },
        dateOfBirth: {
          allowNull: true,
          type: Sequelize.DATE,
        },
        email: {
          unique: true,
          allowNull: false,
          type: Sequelize.STRING(100),
        },
        mobile: {
          unique: true,
          allowNull: true,
          type: Sequelize.STRING(20),
        },
        password: {
          allowNull: false,
          type: Sequelize.STRING(1000),
        },
        company: {
          allowNull: true,
          type: Sequelize.STRING(50),
        },
        companyRole: {
          allowNull: true,
          type: Sequelize.STRING(50),
        },
        state: {
        allowNull: true,
        type: Sequelize.STRING(100),
        },
        city: {
        allowNull: true,
        type: Sequelize.STRING(100),
        },
        isEmailVerified: {
          allowNull: false,
          type: Sequelize.BOOLEAN,
        },
        resetPasswordToken: {
          allowNull: true,
          type: Sequelize.TEXT,
        },
        status: {
          allowNull: false,
          type: Sequelize.ENUM('Active', 'Suspended', 'Locked'),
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
  {
    fn: 'createTable',
    params: [
      'Roles',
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
        name: {
          unique: true,
          allowNull: false,
          type: Sequelize.STRING,
        },
        isDefault: {
          allowNull: false,
          type: Sequelize.BOOLEAN,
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

  {
    fn: 'createTable',
    params: [
      'UserRoles',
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
          unique: 'UserRoles_roleId_userId_unique',
          allowNull: true,
          type: Sequelize.UUID,
        },
        roleId: {
          onDelete: 'CASCADE',
          onUpdate: 'CASCADE',
          references: {
            model: 'Roles',
            key: 'id',
          },
          unique: 'UserRoles_roleId_userId_unique',
          allowNull: true,
          type: Sequelize.UUID,
        },
        createdAt: {
          allowNull: false,
          type: Sequelize.DATE,
        },
        updatedAt: {
          allowNull: false,
          type: Sequelize.DATE,
        },
      },
      {},
    ],
  },

  {
    fn: 'createTable',
    params: [
      'Permissions',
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
        name: {
          allowNull: false,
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
  {
    fn: 'createTable',
    params: [
      'RolePermissions',
      {
        id: {
          validate: {
            isUUID: 4,
          },
          primaryKey: true,
          allowNull: false,
          type: Sequelize.UUID,
        },
        roleId: {
          onDelete: 'CASCADE',
          onUpdate: 'CASCADE',
          references: {
            model: 'Roles',
            key: 'id',
          },
          unique: 'RolePermissions_permissionId_roleId_unique',
          allowNull: false,
          type: Sequelize.UUID,
        },
        permissionId: {
          onDelete: 'CASCADE',
          onUpdate: 'CASCADE',
          references: {
            model: 'Permissions',
            key: 'id',
          },
          unique: 'RolePermissions_permissionId_roleId_unique',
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

  {
    fn: 'addIndex',
    params: [
      'Users',
      ['lastName'],
      {
        name: 'idx_user_last_name',
      },
    ],
  },
  {
    fn: 'addIndex',
    params: [
      'Users',
      ['firstName'],
      {
        name: 'idx_user_first_name',
      },
    ],
  },
  {
    fn: 'addIndex',
    params: [
      'Users',
      ['mobile'],
      {
        name: 'idx_user_mobile',
        type: 'UNIQUE',
      },
    ],
  },
  {
    fn: 'addIndex',
    params: [
      'Users',
      ['email'],
      {
        name: 'idx_user_email',
        type: 'UNIQUE',
      },
    ],
  },
];

var rollbackCommands = [
  {
    fn: 'dropTable',
    params: ['Users'],
  },
  {
    fn: 'dropTable',
    params: ['Roles'],
  },
  { fn: 'dropTable', params: ['UserRoles'] },
  {
    fn: 'dropTable',
    params: ['Permissions'],
  },
  {
    fn: 'dropTable',
    params: ['RolePermissions'],
  },
];

module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
