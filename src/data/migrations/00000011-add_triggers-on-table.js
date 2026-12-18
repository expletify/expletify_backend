/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use strict';
const Sequelize = require('sequelize');
module.exports = {
    up: async (queryInterface, Sequelize) => {
        /*
        // Create the check_question_test_trigger first
        await queryInterface.sequelize.query(`
          CREATE TRIGGER check_question_test_trigger
          BEFORE INSERT ON TestQuestionAnswers
          FOR EACH ROW
          BEGIN
              DECLARE testQuestionExists INT;
    
              -- Check if the question is part of the test in TestQuestions
              SELECT COUNT(*)
              INTO testQuestionExists
              FROM TestQuestions
              WHERE testId = NEW.testId AND questionId = NEW.questionId;
    
              IF testQuestionExists = 0 THEN
                  SIGNAL SQLSTATE '45000'
                  SET MESSAGE_TEXT = 'Cannot add an answer to a question that is not part of the specified test';
              END IF;
          END;
        `);
    
        // Create the after_ticket_insert trigger
        await queryInterface.sequelize.query(`
          CREATE TRIGGER after_ticket_insert
          AFTER INSERT ON Tickets
          FOR EACH ROW
          BEGIN
              INSERT INTO TicketLogs (
                  id, 
                  isPublic, 
                  createdById, 
                  updatedById, 
                  ticketId, 
                  status, 
                  comment, 
                  createdAt, 
                  updatedOn
              )
              VALUES (
                  UUID(), 
                  NEW.isPublic, 
                  NEW.createdById, 
                  NEW.updatedById, 
                  NEW.id,            
                  NEW.status,       
                  'User has created a ticket',
                  NOW(), 
                  NOW()
              );
          END;
        `);
    
        // Create the after_ticket_update trigger
        await queryInterface.sequelize.query(`
          CREATE TRIGGER after_ticket_update
    AFTER UPDATE ON Tickets
    FOR EACH ROW
    BEGIN
        DECLARE commentMessage VARCHAR(255);
        DECLARE statusMessage VARCHAR(255);
        DECLARE finalMessage VARCHAR(255);
        
        -- Initialize the messages
        SET commentMessage = '';
        SET statusMessage = '';
        SET finalMessage = '';
    
        -- Check if the status has been updated
        IF NEW.status != OLD.status THEN
            SET statusMessage = CONCAT('User changed status to ', NEW.status);
        END IF;
    
        -- Check if a comment has been added or updated
        IF NEW.comment IS NOT NULL AND NEW.comment != OLD.comment THEN
            SET commentMessage = CONCAT('User commented: ', NEW.comment);
        END IF;
    
        -- Construct the final message based on the changes
        IF statusMessage != '' AND commentMessage != '' THEN
            SET finalMessage = CONCAT(statusMessage, ' and ', commentMessage);
        ELSEIF statusMessage != '' THEN
            SET finalMessage = statusMessage;
        ELSEIF commentMessage != '' THEN
            SET finalMessage = commentMessage;
        END IF;
    
        -- Only insert a log if there's something to log
        IF finalMessage != '' THEN
            INSERT INTO TicketLogs (
                id, 
                isPublic, 
                createdById, 
                updatedById, 
                ticketId, 
                status, 
                comment, 
                createdAt, 
                updatedOn
            )
            VALUES (
                UUID(), 
                NEW.isPublic, 
                NEW.createdById, 
                NEW.updatedById, 
                NEW.id,            
                NEW.status,           
                finalMessage,  -- Use the constructed final message
                NOW(), 
                NOW()
            );
        END IF;
    END;
        `);
        */
    },
    down: async (queryInterface, Sequelize) => {
        await queryInterface.sequelize.query(`DROP TRIGGER IF EXISTS after_ticket_update`);
        await queryInterface.sequelize.query(`DROP TRIGGER IF EXISTS after_ticket_insert`);
        await queryInterface.sequelize.query(`DROP TRIGGER IF EXISTS check_question_test_trigger`);
    },
};
