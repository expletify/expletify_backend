import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

const sequelize = new Sequelize(process.env.DB_CONNECTION_STRING as string, {
  dialect: 'mysql',
  logging: false,
});

async function checkAdmin() {
  try {
    const [results] = await sequelize.query("SELECT email, password FROM school_admins WHERE email = 'kilbil@expletify.com'");
    console.log('Admin user check:');
    console.log(JSON.stringify(results, null, 2));
    await sequelize.close();
  } catch (error) {
    console.error('Error checking admin:', error);
  }
}

checkAdmin();
