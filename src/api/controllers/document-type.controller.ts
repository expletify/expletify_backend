import { Request, Response } from 'express';
import { container } from 'tsyringe';
import httpStatus from 'http-status';
import { SchemaManagerService } from '../../services/schema-manager.service';

const getDocumentTypes = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const docTypes = await schemaManager.getAllDocumentTypes();
    res.status(httpStatus.OK).json({ success: true, data: docTypes });
};

const createDocumentType = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    try {
        const docType = await schemaManager.createDocumentType(req.body);
        res.status(httpStatus.CREATED).json({ success: true, data: docType });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

const updateDocumentType = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const { id } = req.params;
    try {
        const docType = await schemaManager.updateDocumentType(id, req.body);
        if (!docType) {
            return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Document Type not found' });
        }
        res.status(httpStatus.OK).json({ success: true, data: docType });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

const deleteDocumentType = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const { id } = req.params;
    try {
        const result = await schemaManager.deleteDocumentType(id);
        if (!result) {
            return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Document Type not found' });
        }
        res.status(httpStatus.OK).json({ success: true, message: 'Document Type deleted successfully' });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

const addDocumentField = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    try {
        const field = await schemaManager.addDocumentField(req.body);
        res.status(httpStatus.CREATED).json({ success: true, data: field });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

const updateDocumentField = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const { id } = req.params;
    try {
        const field = await schemaManager.updateDocumentField(id, req.body);
        if (!field) {
            return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Field not found' });
        }
        res.status(httpStatus.OK).json({ success: true, data: field });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

const deleteDocumentField = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const { id } = req.params;
    try {
        const result = await schemaManager.deleteDocumentField(id);
        if (!result) {
            return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Field not found' });
        }
        res.status(httpStatus.OK).json({ success: true, message: 'Field deleted successfully' });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

export default {
    getDocumentTypes,
    createDocumentType,
    updateDocumentType,
    deleteDocumentType,
    addDocumentField,
    updateDocumentField,
    deleteDocumentField
};
