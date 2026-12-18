import { injectable } from "tsyringe";
import { Domain } from "../data/models/domain.model";
import { Form } from "../data/models/form.model";
import { FormPage } from "../data/models/form-page.model";
import { DocumentType } from "../data/models/document-type.model";
import { DocumentField } from "../data/models/document-field.model";
import { FormField } from "../data/models/form-field.model";
import { FormRequiredDocument } from "../data/models/form-required-document.model";

@injectable()
export class SchemaManagerService {

    // --- Domains & Forms ---

    public async getAllDomains() {
        return await Domain.findAll({
            where: { is_active: true },
            include: [{
                model: Form,
                where: { is_active: true },
                required: false
            }]
        });
    }

    public async createDomain(data: any) {
        return await Domain.create(data);
    }

    public async updateDomain(id: string, data: any) {
        const domain = await Domain.findByPk(id);
        if (domain) {
            return await domain.update(data);
        }
        return null;
    }

    public async deleteDomain(id: string) {
        const domain = await Domain.findByPk(id);
        if (domain) {
            return await domain.destroy();
        }
        return null;
    }

    public async getFormDetails(formId: string) {
        return await Form.findByPk(formId, {
            include: [
                {
                    model: FormPage,
                    include: [{
                        model: FormField,
                        include: [DocumentField]
                    }]
                },
                {
                    model: FormRequiredDocument,
                    include: [DocumentType]
                }
            ]
        });
    }

    // --- Document Types & Schemas ---

    public async getDocumentTypeByKey(key: string) {
        return await DocumentType.findOne({
            where: { key },
            include: [DocumentField]
        });
    }

    public async getAllDocumentTypes() {
        return await DocumentType.findAll({
            include: [DocumentField]
        });
    }

    public async createDocumentType(data: any) {
        return await DocumentType.create(data);
    }

    public async updateDocumentType(id: string, data: any) {
        const docType = await DocumentType.findByPk(id);
        if (docType) {
            return await docType.update(data);
        }
        return null;
    }

    public async deleteDocumentType(id: string) {
        const docType = await DocumentType.findByPk(id);
        if (docType) {
            return await docType.destroy();
        }
        return null;
    }

    // --- Document Fields ---

    public async addDocumentField(data: any) {
        return await DocumentField.create(data);
    }

    public async updateDocumentField(id: string, data: any) {
        const field = await DocumentField.findByPk(id);
        if (field) {
            return await field.update(data);
        }
        return null;
    }

    public async deleteDocumentField(id: string) {
        const field = await DocumentField.findByPk(id);
        if (field) {
            return await field.destroy();
        }
        return null;
    }

    // --- Forms ---

    public async getAllForms() {
        return await Form.findAll({
            include: [Domain]
        });
    }

    public async createForm(data: any) {
        return await Form.create(data);
    }

    public async updateForm(id: string, data: any) {
        const form = await Form.findByPk(id);
        if (form) {
            return await form.update(data);
        }
        return null;
    }

    public async deleteForm(id: string) {
        const form = await Form.findByPk(id);
        if (form) {
            return await form.destroy();
        }
        return null;
    }

    // --- Form Pages ---

    public async getFormPages(formId: string) {
        return await FormPage.findAll({
            where: { form_id: formId },
            include: [FormField]
        });
    }

    public async createFormPage(data: any) {
        return await FormPage.create(data);
    }

    public async updateFormPage(id: string, data: any) {
        const page = await FormPage.findByPk(id);
        if (page) {
            return await page.update(data);
        }
        return null;
    }

    public async deleteFormPage(id: string) {
        const page = await FormPage.findByPk(id);
        if (page) {
            return await page.destroy();
        }
        return null;
    }

    // --- Form Fields ---

    public async getFormFields(formPageId: string) {
        return await FormField.findAll({
            where: { form_page_id: formPageId },
            include: [
                {
                    model: DocumentField,
                    as: 'mapped_document_field',
                    include: [
                        {
                            model: DocumentType,
                            as: 'document_type'
                        }
                    ]
                }
            ]
        });
    }

    public async createFormField(data: any) {
        return await FormField.create(data);
    }

    public async updateFormField(id: string, data: any) {
        const field = await FormField.findByPk(id);
        if (field) {
            return await field.update(data);
        }
        return null;
    }

    public async deleteFormField(id: string) {
        const field = await FormField.findByPk(id);
        if (field) {
            return await field.destroy();
        }
        return null;
    }

    // --- Form Required Documents ---

    public async getFormRequiredDocuments(formId: string) {
        return await FormRequiredDocument.findAll({
            where: { form_id: formId },
            include: [DocumentType]
        });
    }

    public async createFormRequiredDocument(data: any) {
        return await FormRequiredDocument.create(data);
    }

    public async updateFormRequiredDocument(id: string, data: any) {
        const doc = await FormRequiredDocument.findByPk(id);
        if (doc) {
            return await doc.update(data);
        }
        return null;
    }

    public async deleteFormRequiredDocument(id: string) {
        const doc = await FormRequiredDocument.findByPk(id);
        if (doc) {
            return await doc.destroy();
        }
        return null;
    }
}
