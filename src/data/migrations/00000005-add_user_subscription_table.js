/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

var info = {
    "revision": 1,
    "name": "add_subscription_features_table",
    "created": "2024-08-28T13:16:54.913Z",
    "comment": ""
};

var migrationCommands = [

    {
        fn: "createTable",
        params: [
            "UserSubscriptions",
            {
                "id": {
                    "validate": {
                        "isUUID": 4
                    },
                    "primaryKey": true,
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "isPublic": {
                    "allowNull": false,
                    "type": Sequelize.BOOLEAN
                },
                "createdById": {
                    "onDelete": "NO ACTION",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Users",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "updatedById": {
                    "onDelete": "NO ACTION",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Users",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "subscriptionId": {
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "userId": {
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "startDate": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "endDate": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "isDelete": {
                    "type": Sequelize.BOOLEAN
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedOn": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                }
            },
            {}
        ]
    },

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
        fn: "createTable",
        params: [
            "Subscriptions",
            {
                "id": {
                    "validate": {
                        "isUUID": 4
                    },
                    "primaryKey": true,
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "isPublic": {
                    "allowNull": false,
                    "type": Sequelize.BOOLEAN
                },
                "createdById": {
                    "onDelete": "NO ACTION",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Users",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "updatedById": {
                    "onDelete": "NO ACTION",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Users",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "name": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "priceUsd": {
                    "allowNull": false,
                    "type": Sequelize.INTEGER
                },
                "description": {
                    allowNull: true,
                    type: Sequelize.TEXT,
                },
                "isActive": {
                "type": Sequelize.BOOLEAN
                },
                "isDelete": {
                    "type": Sequelize.BOOLEAN
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedOn": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                }
            },
            {}
        ]
    },

    {
        fn: "createTable",
        params: [
            "UserSubscriptionPayments",
            {
                "id": {
                    "validate": {
                        "isUUID": 4
                    },
                    "primaryKey": true,
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "isPublic": {
                    "allowNull": false,
                    "type": Sequelize.BOOLEAN
                },
                "createdById": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Users",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "updatedById": {
                    "onDelete": "NO ACTION",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Users",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "userSubscriptionId": {
                    "onDelete": "NO ACTION",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "UserSubscriptions",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "userId": {
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "amount": {
                    "allowNull": false,
                    "type": Sequelize.INTEGER
                },
                "transactionId": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "paymentDate": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "status": {
                    "allowNull": false,
                    "type": Sequelize.ENUM('Pending', 'Completed', 'Failed', 'Refunded', 'Cancelled')
                },
                "isDelete": {
                    "type": Sequelize.BOOLEAN
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedOn": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                }
            },
            {}
        ]
    },

    {
        fn: "createTable",
        params: [
            "UserSubscriptionLimits",
            {
                "id": {
                    "validate": {
                        "isUUID": 4
                    },
                    "primaryKey": true,
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "isPublic": {
                    "allowNull": false,
                    "type": Sequelize.BOOLEAN
                },
                "createdById": {
                    "onDelete": "NO ACTION",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Users",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "updatedById": {
                    "onDelete": "NO ACTION",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Users",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "userSubscriptionId": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "UserSubscriptions",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "features": {
                    "allowNull": false,
                    "type": Sequelize.TEXT
                },
                "isDelete": {
                    "type": Sequelize.BOOLEAN
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedOn": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                }
            },
            {}
        ]
    }
];

var rollbackCommands = [
    {
        fn: "dropTable",
        params: ["UserSubscriptions"]
    }
];

module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
