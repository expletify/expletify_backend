import { sequelize } from '../data/models';
import { SchoolMaster } from '../data/models/school-master.model';

async function syncAndSeed() {
    try {
        console.log('Connecting to database...');
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        console.log('Syncing models...');
        await sequelize.sync({ alter: true });
        console.log('Models synced.');

        console.log('Creating dummy school...');
        const dummySchool = await SchoolMaster.create({
            name: 'Springfield Elementary School',
            logo_image_name: 'SES',
            contact_number: '+1-555-0198',
            other_details: 'Dummy data inserted successfully.'
        });

        console.log(`Dummy school created successfully! ID: ${dummySchool.id}`);

    } catch (error) {
        console.error('Unable to connect to the database or create data:', error);
    } finally {
        await sequelize.close();
    }
}

syncAndSeed();
