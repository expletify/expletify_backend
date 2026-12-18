import { Request, Response } from 'express';
import { container } from 'tsyringe';
import httpStatus from 'http-status';
import { SchemaManagerService } from '../../services/schema-manager.service';

const getForms = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    // schemaManager.getAllForms needs to be implemented or we use a new method
    // actually schemaManager.getAllDomains includes forms, but we might want a flat list or list by domain.
    // Let's implement getAllForms in service.
    const forms = await schemaManager.getAllForms();
    res.status(httpStatus.OK).json({ success: true, data: forms });
};

const createForm = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    try {
        const form = await schemaManager.createForm(req.body);
        res.status(httpStatus.CREATED).json({ success: true, data: form });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

const updateForm = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const { id } = req.params;
    try {
        const form = await schemaManager.updateForm(id, req.body);
        if (!form) {
            return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Form not found' });
        }
        res.status(httpStatus.OK).json({ success: true, data: form });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

const deleteForm = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const { id } = req.params;
    try {
        const result = await schemaManager.deleteForm(id);
        if (!result) {
            return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Form not found' });
        }
        res.status(httpStatus.OK).json({ success: true, message: 'Form deleted successfully' });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

export default {
    getForms,
    createForm,
    updateForm,
    deleteForm,

    // Pages
    getPages: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        const { formId } = req.params;
        const pages = await schemaManager.getFormPages(formId);
        res.status(httpStatus.OK).json({ success: true, data: pages });
    },
    createPage: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        try {
            const page = await schemaManager.createFormPage(req.body);
            res.status(httpStatus.CREATED).json({ success: true, data: page });
        } catch (error) {
            res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
        }
    },
    updatePage: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        const { id } = req.params;
        try {
            const page = await schemaManager.updateFormPage(id, req.body);
            if (!page) {
                return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Page not found' });
            }
            res.status(httpStatus.OK).json({ success: true, data: page });
        } catch (error) {
            res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
        }
    },
    deletePage: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        const { id } = req.params;
        try {
            const result = await schemaManager.deleteFormPage(id);
            if (!result) {
                return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Page not found' });
            }
            res.status(httpStatus.OK).json({ success: true, message: 'Page deleted successfully' });
        } catch (error) {
            res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
        }
    },

    // Fields
    getFields: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        const { pageId } = req.params;
        const fields = await schemaManager.getFormFields(pageId);
        res.status(httpStatus.OK).json({ success: true, data: fields });
    },
    createField: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        try {
            const field = await schemaManager.createFormField(req.body);
            res.status(httpStatus.CREATED).json({ success: true, data: field });
        } catch (error) {
            res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
        }
    },
    updateField: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        const { id } = req.params;
        try {
            const field = await schemaManager.updateFormField(id, req.body);
            if (!field) {
                return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Field not found' });
            }
            res.status(httpStatus.OK).json({ success: true, data: field });
        } catch (error) {
            res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
        }
    },
    deleteField: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        const { id } = req.params;
        try {
            const result = await schemaManager.deleteFormField(id);
            if (!result) {
                return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Field not found' });
            }
            res.status(httpStatus.OK).json({ success: true, message: 'Field deleted successfully' });
        } catch (error) {
            res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
        }
    },

    // Required Documents
    getRequiredDocuments: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        const { formId } = req.params;
        const docs = await schemaManager.getFormRequiredDocuments(formId);
        res.status(httpStatus.OK).json({ success: true, data: docs });
    },
    createRequiredDocument: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        try {
            const doc = await schemaManager.createFormRequiredDocument(req.body);
            res.status(httpStatus.CREATED).json({ success: true, data: doc });
        } catch (error) {
            res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
        }
    },
    updateRequiredDocument: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        const { id } = req.params;
        try {
            const doc = await schemaManager.updateFormRequiredDocument(id, req.body);
            if (!doc) {
                return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Required Document not found' });
            }
            res.status(httpStatus.OK).json({ success: true, data: doc });
        } catch (error) {
            res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
        }
    },
    deleteRequiredDocument: async (req: Request, res: Response) => {
        const schemaManager = container.resolve(SchemaManagerService);
        const { id } = req.params;
        try {
            const result = await schemaManager.deleteFormRequiredDocument(id);
            if (!result) {
                return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Required Document not found' });
            }
            res.status(httpStatus.OK).json({ success: true, message: 'Required Document deleted successfully' });
        } catch (error) {
            res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
        }
    }
};
