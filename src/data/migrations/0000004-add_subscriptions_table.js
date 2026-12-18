/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

var info = {
    "revision": 1,
    "name": "add_subscriptions_table",
    "created": "2024-08-27T11:31:02.173Z",
    "comment": ""
};

var migrationCommands = [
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
            "SubscriptionFeatures",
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
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Subscriptions",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "featureKey": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "featureValue": {
                    "allowNull": false,
                    "type": Sequelize.INTEGER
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
        params: ["Subscriptions"]
    },
    {
        fn: "dropTable",
        params: ["SubscriptionFeatures"]
    }
];

module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
