import path from 'path';
import { SequelizeTypescriptMigration } from 'sequelize-typescript-migration';

const { sequelize } = require('../data/models');

(async () => {
  try {
    await SequelizeTypescriptMigration.makeMigration(sequelize, {
      outDir: path.join(__dirname, '../data/migrations'),
      migrationName: 'add_default_email_assignment_table',
      preview: false,
    });
  } catch (err) {
    console.log('Error in AutoMigration', err);
  }
})();
