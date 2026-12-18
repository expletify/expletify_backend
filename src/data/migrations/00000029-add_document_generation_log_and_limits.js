'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Add document_generation_limits column to school_master
    await queryInterface.addColumn('school_master', 'document_generation_limits', {
      type: Sequelize.JSON,
      allowNull: true,
    });

    // 2. Create document_generation_logs table
    await queryInterface.createTable('document_generation_logs', {
      id: {
        type: Sequelize.CHAR(36),
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      school_id: {
        type: Sequelize.CHAR(36),
        allowNull: false,
        references: {
          model: 'school_master',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      student_id: {
        type: Sequelize.CHAR(36),
        allowNull: false,
        references: {
          model: 'student_admissions',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      document_type: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      serial_number: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    // 1. Drop document_generation_logs table
    await queryInterface.dropTable('document_generation_logs');

    // 2. Remove document_generation_limits column from school_master
    await queryInterface.removeColumn('school_master', 'document_generation_limits');
  },
};
