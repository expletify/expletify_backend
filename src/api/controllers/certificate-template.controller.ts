import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { injectable } from 'tsyringe';
import { CertificateTemplate } from '../../data/models/certificate-template.model';
import { CertificateField } from '../../data/models/certificate-field.model';

@injectable()
export class CertificateTemplateController {
    constructor() {}

    /**
     * Get all active templates for a specific school
     */
    public getTemplatesBySchool = async (req: Request, res: Response) => {
        const { schoolId } = req.params;

        try {
            const templates = await CertificateTemplate.findAll({
                where: { 
                    school_id: schoolId,
                    is_active: true
                },
                include: [{ model: CertificateField, as: 'fields' }],
                order: [['template_name', 'ASC']]
            });

            return res.status(httpStatus.OK).json(templates);
        } catch (error: any) {
            console.error('Error fetching templates:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ 
                message: 'Internal server error while fetching templates' 
            });
        }
    };

    /**
     * Get fields for a specific template
     */
    public getTemplateFields = async (req: Request, res: Response) => {
        const { templateId } = req.params;

        try {
            const fields = await CertificateField.findAll({
                where: { template_id: templateId },
                order: [['createdAt', 'ASC']]
            });

            return res.status(httpStatus.OK).json(fields);
        } catch (error: any) {
            console.error('Error fetching template fields:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ 
                message: 'Internal server error while fetching template fields' 
            });
        }
    };

    /**
     * Get a single template by ID (with fields)
     */
    public getTemplateById = async (req: Request, res: Response) => {
        const { id } = req.params;

        try {
            const template = await CertificateTemplate.findByPk(id, {
                include: [{ model: CertificateField, as: 'fields' }]
            });

            if (!template) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'Template not found' });
            }

            return res.status(httpStatus.OK).json(template);
        } catch (error: any) {
            console.error('Error fetching template:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ 
                message: 'Internal server error while fetching template' 
            });
        }
    };
}
