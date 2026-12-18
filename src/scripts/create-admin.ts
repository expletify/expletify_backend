import 'reflect-metadata';
import { SchoolAdmin } from '../data/models/school-admin.model';
import { SchoolMaster } from '../data/models/school-master.model';
import { sequelize } from '../data/models';

async function createAdmin() {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        const school = await SchoolMaster.findOne();
        if (!school) {
            console.error('No school found in school_master table. Please create a school first.');
            return;
        }

        console.log(`Creating admin for school: ${school.name} (${school.id})`);

        const email = 'admin@school.com';
        const password = 'admin123'; // This will be hashed by the model hooks

        const [admin, created] = await SchoolAdmin.findOrCreate({
            where: { email },
            defaults: {
                school_id: school.id,
                name: 'System Admin',
                email,
                password
            }
        });

        if (created) {
            console.log('Admin created successfully!');
            console.log('Email: admin@school.com');
            console.log('Password: admin123');
        } else {
            console.log('Admin already exists with this email.');
        }

    } catch (error) {
        console.error('Error creating admin:', error);
    } finally {
        await sequelize.close();
    }
}

createAdmin();
