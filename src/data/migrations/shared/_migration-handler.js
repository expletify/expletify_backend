/* eslint-disable @typescript-eslint/no-unused-vars */

const migrationHandler = (info, migrationCommands, rollbackCommands) => ({
  pos: 0,
  up: function (queryInterface, Sequelize) {
    var index = this.pos;
    return new Promise(function (resolve, reject) {
      function next() {
        if (index < migrationCommands.length) {
          let command = migrationCommands[index];
          console.log('[#' + index + '] execute: ' + command.fn);

          if (command.fn === 'createTrigger') {
            // Handle trigger creation
            queryInterface.sequelize
              .query(command.params[0])
              .then(() => {
                index++;
                next();
              })
              .catch(reject);
          } else {
            // Handle other commands
            queryInterface[command.fn].apply(queryInterface, command.params).then(() => {
              index++;
              next();
            }, reject);
          }
        } else resolve();
      }
      next();
    });
  },
  down: function (queryInterface, Sequelize) {
    var index = this.pos;
    return new Promise(function (resolve, reject) {
      function next() {
        if (index < rollbackCommands.length) {
          let command = rollbackCommands[index];
          console.log('[#' + index + '] execute: ' + command.fn);

          if (command.fn === 'dropTrigger') {
            // Handle trigger dropping
            queryInterface.sequelize
              .query(command.params[0])
              .then(() => {
                index++;
                next();
              })
              .catch(reject);
          } else {
            // Handle other commands
            queryInterface[command.fn].apply(queryInterface, command.params).then(() => {
              index++;
              next();
            }, reject);
          }
        } else resolve();
      }
      next();
    });
  },
  info: info,
});

module.exports = migrationHandler;
