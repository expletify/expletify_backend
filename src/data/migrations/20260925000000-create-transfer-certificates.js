'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('transfer_certificates', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      school_id: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      student_id: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      sl_no: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      tc_number: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      admission_no: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      pen_number: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      aadhaar_number: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      full_name: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      mothers_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      fathers_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      dob: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      dob_in_words: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      birth_place: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      nationality: {
        type: Sequelize.STRING(100),
        defaultValue: 'Indian',
        allowNull: true
      },
      religion: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      caste: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      admission_date: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      first_admitted_into: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      current_standard: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      exam_taken_result: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      subjects_studied: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      promotion_qualified: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      total_working_days: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      days_present: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      conduct: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      application_date: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      issue_date: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      reason_for_leaving: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      remark: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      generated_by: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      pdf_url: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });

    await queryInterface.addIndex('transfer_certificates', ['school_id', 'student_id'], {
      unique: true,
      name: 'idx_tc_school_student_unique'
    });

    await queryInterface.addIndex('transfer_certificates', ['school_id'], {
      name: 'idx_tc_school_id'
    });

    await queryInterface.addIndex('transfer_certificates', ['student_id'], {
      name: 'idx_tc_student_id'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('transfer_certificates');
  }
};
