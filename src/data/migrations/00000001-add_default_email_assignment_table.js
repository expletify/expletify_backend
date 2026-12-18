'use strict';

var Sequelize = require('sequelize');

/**
 * Actions summary:
 *
 * createTable "Users", deps: []
 * createTable "RequestDemos", deps: []
 * createTable "domains", deps: []
 * createTable "document_types", deps: []
 * createTable "school_master", deps: []
 * createTable "Roles", deps: [Users, Users]
 * createTable "UserRoles", deps: [Users, Roles]
 * createTable "Tickets", deps: [Users, Users]
 * createTable "TicketLogs", deps: [Users, Users, Tickets]
 * createTable "Subscriptions", deps: [Users, Users]
 * createTable "UserSubscriptions", deps: [Users, Users, Subscriptions]
 * createTable "UserSubscriptionPayments", deps: [Users, Users, UserSubscriptions]
 * createTable "SubscriptionFeatures", deps: [Users, Users, Subscriptions]
 * createTable "UserSubscriptionLimits", deps: [Users, Users, UserSubscriptions]
 * createTable "Permissions", deps: [Users, Users]
 * createTable "RolePermissions", deps: [Roles, Permissions]
 * createTable "FeatureManagers", deps: [Users, Users]
 * createTable "DefaultEmailAssignments", deps: [Users, Users]
 * createTable "UserDocumentScans", deps: [Users, Users]
 * createTable "forms", deps: [domains]
 * createTable "form_pages", deps: [forms]
 * createTable "document_fields", deps: [document_types]
 * createTable "form_fields", deps: [forms, form_pages, document_fields]
 * createTable "form_required_documents", deps: [forms, document_types]
 * createTable "student_id_card_details", deps: [school_master]
 * createTable "student_admissions", deps: [school_master]
 * createTable "school_admins", deps: [school_master]
 * createTable "certificate_templates", deps: [school_master]
 * createTable "certificate_fields", deps: [certificate_templates]
 * addIndex "idx_user_last_name" to table "Users"
 * addIndex "idx_user_first_name" to table "Users"
 * addIndex "idx_user_mobile" to table "Users"
 * addIndex "idx_user_email" to table "Users"
 * addIndex "user_roles_role_i_d" to table "UserRoles"
 * addIndex "user_roles_user_i_d" to table "UserRoles"
 * addIndex "idx_req_demo_user_mobile" to table "RequestDemos"
 * addIndex "idx_req_demo_user_email" to table "RequestDemos"
 *
 **/

var info = {
    "revision": 1,
    "name": "add_default_email_assignment_table",
    "created": "2026-05-08T02:34:37.587Z",
    "comment": ""
};

var migrationCommands = [

    {
        fn: "createTable",
        params: [
            "Users",
            {
                "id": {
                    "validate": {
                        "isUUID": 4
                    },
                    "primaryKey": true,
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "firstName": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "First name can only contain alphabets."
                        }
                    },
                    "allowNull": false,
                    "type": Sequelize.STRING(50)
                },
                "lastName": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "Last name can only contain alphabets."
                        }
                    },
                    "allowNull": false,
                    "type": Sequelize.STRING(50)
                },
                "gender": {
                    "allowNull": true,
                    "type": Sequelize.ENUM('Male', 'Female', 'Other')
                },
                "dateOfBirth": {
                    "allowNull": true,
                    "type": Sequelize.DATE
                },
                "email": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "Please provide a valid email address."
                        }
                    },
                    "unique": true,
                    "allowNull": false,
                    "type": Sequelize.STRING(100)
                },
                "mobile": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "Mobile number must be 10 digits without spaces."
                        }
                    },
                    "unique": true,
                    "allowNull": true,
                    "type": Sequelize.STRING(20)
                },
                "password": {
                    "allowNull": false,
                    "type": Sequelize.STRING(1000)
                },
                "company": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "Company name can only contain alphanumeric characters and spaces."
                        }
                    },
                    "allowNull": true,
                    "type": Sequelize.STRING(50)
                },
                "companyRole": {
                    "allowNull": true,
                    "type": Sequelize.STRING(50)
                },
                "state": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "State can only contain alphabets and spaces."
                        }
                    },
                    "allowNull": true,
                    "type": Sequelize.STRING(100)
                },
                "city": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "City can only contain alphabets and spaces."
                        }
                    },
                    "allowNull": true,
                    "type": Sequelize.STRING(100)
                },
                "isEmailVerified": {
                    "allowNull": false,
                    "type": Sequelize.BOOLEAN
                },
                "resetPasswordToken": {
                    "allowNull": true,
                    "type": Sequelize.TEXT
                },
                "status": {
                    "allowNull": false,
                    "type": Sequelize.ENUM('Active', 'Suspended', 'Locked')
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
            "RequestDemos",
            {
                "id": {
                    "validate": {
                        "isUUID": 4
                    },
                    "primaryKey": true,
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "firstName": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "First name can only contain alphabets."
                        }
                    },
                    "allowNull": false,
                    "type": Sequelize.STRING(50)
                },
                "lastName": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "Last name can only contain alphabets."
                        }
                    },
                    "allowNull": false,
                    "type": Sequelize.STRING(50)
                },
                "email": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "Please provide a valid email address."
                        }
                    },
                    "allowNull": false,
                    "type": Sequelize.STRING(100)
                },
                "mobile": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "Mobile number must be 10 digits without spaces."
                        }
                    },
                    "allowNull": true,
                    "type": Sequelize.STRING(20)
                },
                "company": {
                    "validate": {
                        "is": {
                            "args": {},
                            "msg": "Company name can only contain alphanumeric characters and spaces."
                        }
                    },
                    "allowNull": false,
                    "type": Sequelize.STRING(50)
                },
                "companySize": {
                    "allowNull": false,
                    "type": Sequelize.INTEGER
                },
                "roleInCompany": {
                    "allowNull": false,
                    "type": Sequelize.STRING(50)
                },
                "message": {
                    "allowNull": false,
                    "type": Sequelize.STRING(100)
                },
                "comments": {
                    "allowNull": true,
                    "type": Sequelize.STRING(500)
                },
                "status": {
                    "allowNull": false,
                    "type": Sequelize.ENUM('Active', 'Pending', 'Approved', 'Duplicate', 'Rejected', 'Customer Pending', 'Resolved', 'Completed')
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
            "domains",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "name": {
                    "unique": true,
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "description": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "is_active": {
                    "type": Sequelize.BOOLEAN
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "document_types",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "key": {
                    "unique": true,
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "name": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "model_name": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "description": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "system_instruction": {
                    "allowNull": true,
                    "type": Sequelize.TEXT
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "school_master",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "name": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "logo_image_name": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "school_code": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "contact_number": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "other_details": {
                    "allowNull": true,
                    "type": Sequelize.TEXT
                },
                "address": {
                    "allowNull": true,
                    "type": Sequelize.TEXT
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "Roles",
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
                    "unique": true,
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "isDefault": {
                    "allowNull": false,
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
            "UserRoles",
            {
                "id": {
                    "validate": {
                        "isUUID": 4
                    },
                    "primaryKey": true,
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "userId": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Users",
                        "key": "id"
                    },
                    "unique": "UserRoles_roleId_userId_unique",
                    "allowNull": true,
                    "type": Sequelize.UUID
                },
                "roleId": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Roles",
                        "key": "id"
                    },
                    "unique": "UserRoles_roleId_userId_unique",
                    "allowNull": true,
                    "type": Sequelize.UUID
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "Tickets",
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
                "userId": {
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "assignedToId": {
                    "allowNull": true,
                    "type": Sequelize.UUID
                },
                "subject": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "description": {
                    "allowNull": false,
                    "type": Sequelize.TEXT
                },
                "priority": {
                    "allowNull": false,
                    "type": Sequelize.ENUM('Low', 'Medium', 'High', 'Critical')
                },
                "status": {
                    "allowNull": false,
                    "type": Sequelize.ENUM('Open', 'In Progress', 'Resolved', 'Closed')
                },
                "category": {
                    "allowNull": false,
                    "type": Sequelize.ENUM('Technical', 'Billing', 'General Inquiry')
                },
                "comment": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "closedAt": {
                    "allowNull": true,
                    "type": Sequelize.DATE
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
            "TicketLogs",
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
                "ticketId": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Tickets",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "status": {
                    "allowNull": false,
                    "type": Sequelize.ENUM('Open', 'In Progress', 'Resolved', 'Closed')
                },
                "comment": {
                    "allowNull": true,
                    "type": Sequelize.STRING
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
                "description": {
                    "allowNull": true,
                    "type": Sequelize.TEXT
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
                "userId": {
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "startDate": {
                    "allowNull": true,
                    "type": Sequelize.DATE
                },
                "endDate": {
                    "allowNull": true,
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
                    "onDelete": "CASCADE",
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
    },

    {
        fn: "createTable",
        params: [
            "Permissions",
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
            "RolePermissions",
            {
                "id": {
                    "validate": {
                        "isUUID": 4
                    },
                    "primaryKey": true,
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "roleId": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Roles",
                        "key": "id"
                    },
                    "unique": "RolePermissions_permissionId_roleId_unique",
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "permissionId": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "Permissions",
                        "key": "id"
                    },
                    "unique": "RolePermissions_permissionId_roleId_unique",
                    "allowNull": false,
                    "type": Sequelize.UUID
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
            "FeatureManagers",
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
                "featureKey": {
                    "unique": true,
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "status": {
                    "allowNull": false,
                    "type": Sequelize.ENUM('Active', 'Disable')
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
            "DefaultEmailAssignments",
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
                "key": {
                    "allowNull": false,
                    "type": Sequelize.STRING(50)
                },
                "value": {
                    "allowNull": false,
                    "type": Sequelize.TEXT
                },
                "category": {
                    "allowNull": false,
                    "type": Sequelize.ENUM('General', 'Technical', 'Behavioral')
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
            "UserDocumentScans",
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
                "userId": {
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "documentType": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "status": {
                    "allowNull": false,
                    "type": Sequelize.STRING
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
            "forms",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "domain_id": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "domains",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "name": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "description": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "is_active": {
                    "type": Sequelize.BOOLEAN
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "form_pages",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "form_id": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "forms",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "page_number": {
                    "allowNull": false,
                    "type": Sequelize.INTEGER
                },
                "title": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "document_fields",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "document_type_id": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "document_types",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "field_key": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "description": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "data_type": {
                    "type": Sequelize.STRING
                },
                "is_required": {
                    "type": Sequelize.BOOLEAN
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "form_fields",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "form_id": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "forms",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "form_page_id": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "form_pages",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "label": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "ui_selector_id": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "field_type": {
                    "type": Sequelize.STRING
                },
                "manual_field_key": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "mapped_document_field_id": {
                    "onDelete": "SET NULL",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "document_fields",
                        "key": "id"
                    },
                    "allowNull": true,
                    "type": Sequelize.UUID
                },
                "date_pattern": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "form_required_documents",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "form_id": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "forms",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "document_type_id": {
                    "onDelete": "NO ACTION",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "document_types",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "is_mandatory": {
                    "type": Sequelize.BOOLEAN
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "student_id_card_details",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "school_id": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "school_master",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "full_name": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "dob": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "detailed_address": {
                    "allowNull": false,
                    "type": Sequelize.TEXT
                },
                "blood_group": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "father_contact_number": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "mother_contact_number": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "student_admissions",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "school_id": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "school_master",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "numeric_id": {
                    "allowNull": false,
                    "type": Sequelize.INTEGER
                },
                "alphanumeric_id": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "full_name": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "gender": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "aadhaar_number": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "dob": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "permanent_address": {
                    "allowNull": true,
                    "type": Sequelize.TEXT
                },
                "pincode": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "mothers_name": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "local_address": {
                    "allowNull": false,
                    "type": Sequelize.TEXT
                },
                "mobile_number_self": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "mobile_number_guardian": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "religion": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "caste": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "category": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "grade_admission_desired": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "declaration_accepted": {
                    "allowNull": false,
                    "type": Sequelize.BOOLEAN
                },
                "blood_group": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "mother_tongue": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "disability": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "disability_type": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "email_id": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "birth_place": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "grn": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "admission_type": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "first_admitted_into": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "current_standard": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "fees_structure": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "student_id": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "board_registration_no": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "current_division": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "current_roll_number": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "apar_id": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "pen_number": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "last_attended_school": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "last_school_grade": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "fathers_name": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "state": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "nationality": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "admission_date": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "student_uid": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "school_admins",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "school_id": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "school_master",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "name": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "email": {
                    "validate": {
                        "isEmail": true
                    },
                    "unique": true,
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "password": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "deletedAt": {
                    "type": Sequelize.DATE
                }
            },
            {}
        ]
    },

    {
        fn: "createTable",
        params: [
            "certificate_templates",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "school_id": {
                    "onDelete": "NO ACTION",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "school_master",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "template_type": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "template_name": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "html_content": {
                    "allowNull": false,
                    "type": Sequelize.TEXT(('long'))
                },
                "page_size": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "margin": {
                    "allowNull": true,
                    "type": Sequelize.STRING
                },
                "is_active": {
                    "allowNull": false,
                    "type": Sequelize.BOOLEAN
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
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
            "certificate_fields",
            {
                "id": {
                    "primaryKey": true,
                    "type": Sequelize.UUID
                },
                "template_id": {
                    "onDelete": "CASCADE",
                    "onUpdate": "CASCADE",
                    "references": {
                        "model": "certificate_templates",
                        "key": "id"
                    },
                    "allowNull": false,
                    "type": Sequelize.UUID
                },
                "field_key": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "field_label": {
                    "allowNull": false,
                    "type": Sequelize.STRING
                },
                "field_type": {
                    "allowNull": false,
                    "type": Sequelize.ENUM('text', 'number', 'date', 'select', 'photo', 'textarea')
                },
                "is_required": {
                    "allowNull": false,
                    "type": Sequelize.BOOLEAN
                },
                "createdAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                },
                "updatedAt": {
                    "allowNull": false,
                    "type": Sequelize.DATE
                }
            },
            {}
        ]
    },
    {
        fn: "addIndex",
        params: [
            "Users",
            ["lastName"],
            {
                "indexName": "idx_user_last_name"
            }
        ]
    },
    {
        fn: "addIndex",
        params: [
            "Users",
            ["firstName"],
            {
                "indexName": "idx_user_first_name"
            }
        ]
    },
    {
        fn: "addIndex",
        params: [
            "Users",
            ["mobile"],
            {
                "indexName": "idx_user_mobile",
                "indicesType": "UNIQUE"
            }
        ]
    },
    {
        fn: "addIndex",
        params: [
            "Users",
            ["email"],
            {
                "indexName": "idx_user_email",
                "indicesType": "UNIQUE"
            }
        ]
    },
    {
        fn: "addIndex",
        params: [
            "UserRoles",
            ["roleID"],
            {
                "indexName": "user_roles_role_i_d"
            }
        ]
    },
    {
        fn: "addIndex",
        params: [
            "UserRoles",
            ["userID"],
            {
                "indexName": "user_roles_user_i_d"
            }
        ]
    },
    {
        fn: "addIndex",
        params: [
            "RequestDemos",
            ["mobile"],
            {
                "indexName": "idx_req_demo_user_mobile"
            }
        ]
    },
    {
        fn: "addIndex",
        params: [
            "RequestDemos",
            ["email"],
            {
                "indexName": "idx_req_demo_user_email"
            }
        ]
    }
];

var rollbackCommands = [{
        fn: "dropTable",
        params: ["Roles"]
    },
    {
        fn: "dropTable",
        params: ["UserRoles"]
    },
    {
        fn: "dropTable",
        params: ["Tickets"]
    },
    {
        fn: "dropTable",
        params: ["TicketLogs"]
    },
    {
        fn: "dropTable",
        params: ["Subscriptions"]
    },
    {
        fn: "dropTable",
        params: ["UserSubscriptions"]
    },
    {
        fn: "dropTable",
        params: ["UserSubscriptionPayments"]
    },
    {
        fn: "dropTable",
        params: ["SubscriptionFeatures"]
    },
    {
        fn: "dropTable",
        params: ["UserSubscriptionLimits"]
    },
    {
        fn: "dropTable",
        params: ["Permissions"]
    },
    {
        fn: "dropTable",
        params: ["RolePermissions"]
    },
    {
        fn: "dropTable",
        params: ["FeatureManagers"]
    },
    {
        fn: "dropTable",
        params: ["DefaultEmailAssignments"]
    },
    {
        fn: "dropTable",
        params: ["UserDocumentScans"]
    },
    {
        fn: "dropTable",
        params: ["forms"]
    },
    {
        fn: "dropTable",
        params: ["form_pages"]
    },
    {
        fn: "dropTable",
        params: ["document_fields"]
    },
    {
        fn: "dropTable",
        params: ["form_fields"]
    },
    {
        fn: "dropTable",
        params: ["form_required_documents"]
    },
    {
        fn: "dropTable",
        params: ["student_id_card_details"]
    },
    {
        fn: "dropTable",
        params: ["student_admissions"]
    },
    {
        fn: "dropTable",
        params: ["school_admins"]
    },
    {
        fn: "dropTable",
        params: ["certificate_templates"]
    },
    {
        fn: "dropTable",
        params: ["certificate_fields"]
    },
    {
        fn: "dropTable",
        params: ["Users"]
    },
    {
        fn: "dropTable",
        params: ["RequestDemos"]
    },
    {
        fn: "dropTable",
        params: ["domains"]
    },
    {
        fn: "dropTable",
        params: ["document_types"]
    },
    {
        fn: "dropTable",
        params: ["school_master"]
    }
];

module.exports = {
    pos: 0,
    up: function(queryInterface, Sequelize)
    {
        var index = this.pos;
        return new Promise(function(resolve, reject) {
            function next() {
                if (index < migrationCommands.length)
                {
                    let command = migrationCommands[index];
                    console.log("[#"+index+"] execute: " + command.fn);
                    index++;
                    queryInterface[command.fn].apply(queryInterface, command.params).then(next, reject);
                }
                else
                    resolve();
            }
            next();
        });
    },
    down: function(queryInterface, Sequelize)
    {
        var index = this.pos;
        return new Promise(function(resolve, reject) {
            function next() {
                if (index < rollbackCommands.length)
                {
                    let command = rollbackCommands[index];
                    console.log("[#"+index+"] execute: " + command.fn);
                    index++;
                    queryInterface[command.fn].apply(queryInterface, command.params).then(next, reject);
                }
                else
                    resolve();
            }
            next();
        });
    },
    info: info
};
