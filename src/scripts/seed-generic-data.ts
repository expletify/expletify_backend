import { sequelize } from '../data/models';
import { Domain } from '../data/models/domain.model';
import { Form } from '../data/models/form.model';
import { FormPage } from '../data/models/form-page.model';
import { FormField } from '../data/models/form-field.model';
import { DocumentType } from '../data/models/document-type.model';
import { DocumentField } from '../data/models/document-field.model';
import { FormRequiredDocument } from '../data/models/form-required-document.model';

const seed = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        // 1. Create Documents
        const [aadhaarDoc, createdAadhaar] = await DocumentType.findOrCreate({
            where: { key: 'aadhaar' },
            defaults: {
                key: 'aadhaar',
                name: 'Aadhaar Card',
                model_name: 'gemini-2.0-flash',
                description: 'Indian Aadhaar Card',
                system_instruction: 'Extract fields strictly.',
            }
        });

        if (createdAadhaar) {
            console.log("Created Aadhaar Doc Type");
            await DocumentField.bulkCreate([
                { document_type_id: aadhaarDoc.id, field_key: 'aadhaarnumber', description: 'Aadhaar Number', data_type: 'STRING', is_required: true },
                { document_type_id: aadhaarDoc.id, field_key: 'firstname', description: 'First Name', data_type: 'STRING', is_required: true },
                { document_type_id: aadhaarDoc.id, field_key: 'lastname', description: 'Last Name', data_type: 'STRING', is_required: true },
                { document_type_id: aadhaarDoc.id, field_key: 'pincode', description: 'Pincode from address', data_type: 'NUMBER', is_required: true },
            ]);
        }

        // 2. Create Domain
        const [rtoDomain] = await Domain.findOrCreate({
            where: { name: 'RTO' },
            defaults: { name: 'RTO', description: 'Regional Transport Office Services' }
        });

        // 3. Create Form
        const [llForm] = await Form.findOrCreate({
            where: { name: 'Learner License', domain_id: rtoDomain.id },
            defaults: {
                name: 'Learner License',
                description: 'Application for Learner License',
                domain_id: rtoDomain.id
            }
        });

        // 4. Link Doc to Form
        await FormRequiredDocument.findOrCreate({
            where: { form_id: llForm.id, document_type_id: aadhaarDoc.id },
            defaults: { form_id: llForm.id, document_type_id: aadhaarDoc.id, is_mandatory: true }
        });

        // 5. Create Form Pages & Fields
        const [page1] = await FormPage.findOrCreate({
            where: { form_id: llForm.id, page_number: 1 },
            defaults: { form_id: llForm.id, page_number: 1, title: 'Personal Details' }
        });

        // Map Document Field ID
        const aadhaarNumField = await DocumentField.findOne({ where: { document_type_id: aadhaarDoc.id, field_key: 'aadhaarnumber' } });
        const firstNameField = await DocumentField.findOne({ where: { document_type_id: aadhaarDoc.id, field_key: 'firstname' } });

        if (aadhaarNumField) {
            await FormField.create({
                form_id: llForm.id,
                form_page_id: page1.id,
                label: 'Aadhaar Number',
                ui_selector_id: '#txtAadhaarNo',
                field_type: 'text',
                mapped_document_field_id: aadhaarNumField.id
            });
        }

        if (firstNameField) {
            await FormField.create({
                form_id: llForm.id,
                form_page_id: page1.id,
                label: 'First Name',
                ui_selector_id: '#txtFirstName',
                field_type: 'text',
                mapped_document_field_id: firstNameField.id
            });
        }

        console.log('Seeding completed successfully.');
        process.exit(0);

    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seed();
