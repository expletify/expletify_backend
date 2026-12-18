
/* eslint-disable @typescript-eslint/no-var-requires */
'use strict';

var Sequelize = require('sequelize');
var migrationHandler = require('./shared/_migration-handler');

var info = {
    "revision": 1,
    "name": "add_subscription_payment_table",
    "created": "2024-09-02T07:17:15.711Z",
    "comment": ""
};

var migrationCommands = [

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
];

var rollbackCommands = [
    {
        fn: "dropTable",
        params: ["UserSubscriptionPayments"]
    }
];

module.exports = migrationHandler(info, migrationCommands, rollbackCommands);
