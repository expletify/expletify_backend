
/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');


var info = {
    "revision": 1,
    "name": "add_user_subscription_limit_table",
    "created": "2024-09-05T11:21:47.222Z",
    "comment": ""
};

var migrationCommands = [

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
        params: ["UserSubscriptionLimits"]
    }
];

module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
