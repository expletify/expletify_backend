const { Sequelize } = require('sequelize');
const config = require('../../config/sequelize.config.js');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, dbConfig);

async function checkMigrations() {
  try {
    const [results] = await sequelize.query('SELECT * FROM SequelizeMeta');
    console.log('Executed Migrations:');
    console.log(results.map(r => r.name));
  } catch (error) {
    console.error('Error fetching migrations:', error.message);
  } finally {
    await sequelize.close();
  }
}

checkMigrations();
