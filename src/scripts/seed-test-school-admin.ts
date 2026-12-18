import { sequelize } from '../data/models';
import { SchoolMaster } from '../data/models/school-master.model';
import { SchoolAdmin } from '../data/models/school-admin.model';
import { StudentAdmission } from '../data/models/student-admission.model';
import { CertificateTemplate } from '../data/models/certificate-template.model';
import { CertificateField } from '../data/models/certificate-field.model';

async function seedTestData() {
    try {
        console.log('Connecting to database...');
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        console.log('Creating Test School...');
        let testSchool = await SchoolMaster.findOne({ where: { name: 'Test School' } });
        if (!testSchool) {
            testSchool = await SchoolMaster.create({
                name: 'Test School',
                logo_image_name: 'test-logo.png',
                contact_number: '+1-123-4567',
                other_details: 'Test school for admin testing',
                trust_name: "Test Education Trust",
                cbsc_affiliation_number: "1234567",
                registration_number: "REG-123-456",
                school_email: "info@testschool.edu",
                udise_number: "27123456789",
                principle_name: "Dr. Alice Smith",
                school_code_org: "TSC001",
                address: "S.N.17/2 Jawalga, Tq.Ahmedpur Dist. Latur"
            });
        }
        const schoolId = testSchool.id;
        console.log(`Test School ID: ${schoolId}`);

        console.log('Creating School Admin test@expletify.com...');
        let admin = await SchoolAdmin.findOne({ where: { email: 'test@expletify.com' } });
        if (!admin) {
            admin = await SchoolAdmin.create({
                school_id: schoolId,
                name: 'Test Admin',
                email: 'test@expletify.com',
                password: 'Pass@123'
            });
            console.log('Admin created.');
        } else {
            console.log('Admin already exists.');
            // Update password just in case
            admin.password = 'Pass@123';
            await admin.save();
        }

        console.log('Creating dummy students...');
        const students = [
            { full_name: 'John Doe', gender: 'Male', aadhaar_number: '123456789011', dob: '2010-05-15', mothers_name: 'Jane Doe', fathers_name: 'Jim Doe', current_standard: '10' },
            { full_name: 'Emma Smith', gender: 'Female', aadhaar_number: '123456789012', dob: '2011-08-20', mothers_name: 'Sarah Smith', fathers_name: 'Mike Smith', current_standard: '9' },
            { full_name: 'Michael Johnson', gender: 'Male', aadhaar_number: '123456789013', dob: '2009-11-10', mothers_name: 'Lisa Johnson', fathers_name: 'David Johnson', current_standard: '11' },
        ];

        for (let i = 0; i < students.length; i++) {
            const stu = students[i];
            const exists = await StudentAdmission.findOne({ where: { aadhaar_number: stu.aadhaar_number } });
            if (!exists) {
                await StudentAdmission.create({
                    school_id: schoolId,
                    numeric_id: 1000 + i,
                    alphanumeric_id: `TS-${1000 + i}`,
                    ...stu,
                    local_address: '123 Test St',
                    declaration_accepted: true,
                    admission_date: new Date().toLocaleDateString('en-IN')
                });
            }
        }
        console.log('Students created.');

        console.log('Creating dummy certificate templates...');
        
        const templatesData = [
            {
                template_type: 'bonafide',
                template_name: 'Standard Bonafide Certificate',
                page_size: 'A4',
                html_content: `
                    <div style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
                        <h1>{{school.name}}</h1>
                        <h3>BONAFIDE CERTIFICATE</h3>
                        <p style="text-align: left; font-size: 18px; margin-top: 40px; line-height: 1.6;">
                            This is to certify that Master/Miss <strong>{{full_name}}</strong> 
                            is a bonafide student of our school studying in standard <strong>{{current_standard}}</strong> 
                            during the academic year 2023-2024.
                            <br/><br/>
                            Date of Birth: {{dob}}<br/>
                            Aadhaar Number: {{aadhaar_number}}
                        </p>
                        <div style="margin-top: 100px; display: flex; justify-content: space-between;">
                            <div>Date: ____________</div>
                            <div>Principal Signature</div>
                        </div>
                    </div>
                `,
                fields: [
                    { field_key: 'full_name', field_label: 'Student Name', field_type: 'text', is_required: true },
                    { field_key: 'current_standard', field_label: 'Class', field_type: 'text', is_required: true },
                    { field_key: 'dob', field_label: 'Date of Birth', field_type: 'date', is_required: true },
                    { field_key: 'aadhaar_number', field_label: 'Aadhaar No', field_type: 'text', is_required: false }
                ]
            },
            {
                template_type: 'leaving',
                template_name: 'Standard Leaving Certificate',
                page_size: 'A4',
                html_content: `
                    <div style="font-family: Arial, sans-serif; padding: 40px; border: 2px solid #000;">
                        <h1 style="text-align: center;">{{school.name}}</h1>
                        <h2 style="text-align: center; text-decoration: underline;">SCHOOL LEAVING CERTIFICATE</h2>
                        <table style="width: 100%; margin-top: 30px; font-size: 16px;">
                            <tr><td style="padding: 10px 0;">1. Name of Pupil</td><td>: <strong>{{full_name}}</strong></td></tr>
                            <tr><td style="padding: 10px 0;">2. Mother's Name</td><td>: {{mothers_name}}</td></tr>
                            <tr><td style="padding: 10px 0;">3. Father's Name</td><td>: {{fathers_name}}</td></tr>
                            <tr><td style="padding: 10px 0;">4. Date of Birth</td><td>: {{dob}}</td></tr>
                            <tr><td style="padding: 10px 0;">5. Class Left</td><td>: {{current_standard}}</td></tr>
                        </table>
                        <div style="margin-top: 80px; display: flex; justify-content: space-between;">
                            <div>Date: ____________</div>
                            <div>Principal Signature</div>
                        </div>
                    </div>
                `,
                fields: [
                    { field_key: 'full_name', field_label: 'Student Name', field_type: 'text', is_required: true },
                    { field_key: 'mothers_name', field_label: 'Mother Name', field_type: 'text', is_required: false },
                    { field_key: 'fathers_name', field_label: 'Father Name', field_type: 'text', is_required: false },
                    { field_key: 'dob', field_label: 'Date of Birth', field_type: 'date', is_required: true },
                    { field_key: 'current_standard', field_label: 'Class', field_type: 'text', is_required: true }
                ]
            }
        ];

        for (const tData of templatesData) {
            const exists = await CertificateTemplate.findOne({ where: { school_id: schoolId, template_type: tData.template_type } });
            if (!exists) {
                const template = await CertificateTemplate.create({
                    school_id: schoolId,
                    template_type: tData.template_type,
                    template_name: tData.template_name,
                    page_size: tData.page_size,
                    html_content: tData.html_content,
                    is_active: true
                });

                for (const field of tData.fields) {
                    await CertificateField.create({
                        template_id: template.id,
                        ...field
                    });
                }
            }
        }
        console.log('Templates created.');

        console.log('Seeding completed successfully!');
    } catch (error) {
        console.error('Error during seeding:', error);
    } finally {
        await sequelize.close();
    }
}

seedTestData();
