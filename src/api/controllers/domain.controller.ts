import { Request, Response } from 'express';
import { container } from 'tsyringe';
import httpStatus from 'http-status';
import { SchemaManagerService } from '../../services/schema-manager.service';

const getDomains = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const domains = await schemaManager.getAllDomains();
    res.status(httpStatus.OK).json({ success: true, data: domains });
};

const createDomain = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    try {
        const domain = await schemaManager.createDomain(req.body);
        res.status(httpStatus.CREATED).json({ success: true, data: domain });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

const updateDomain = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const { id } = req.params;
    try {
        const domain = await schemaManager.updateDomain(id, req.body);
        if (!domain) {
            return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Domain not found' });
        }
        res.status(httpStatus.OK).json({ success: true, data: domain });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

const deleteDomain = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const { id } = req.params;
    try {
        const result = await schemaManager.deleteDomain(id);
        if (!result) {
            return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Domain not found' });
        }
        res.status(httpStatus.OK).json({ success: true, message: 'Domain deleted successfully' });
    } catch (error) {
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: (error as Error).message });
    }
};

const getFormDetails = async (req: Request, res: Response) => {
    const schemaManager = container.resolve(SchemaManagerService);
    const { formId } = req.params;
    const form = await schemaManager.getFormDetails(formId);
    if (!form) {
        return res.status(httpStatus.NOT_FOUND).json({ success: false, message: 'Form not found' });
    }
    res.status(httpStatus.OK).json({ success: true, data: form });
};

export default {
    getDomains,
    createDomain,
    updateDomain,
    deleteDomain,
    getFormDetails
};
