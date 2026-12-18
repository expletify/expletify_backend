import express from 'express';
import { injectable, inject } from 'tsyringe';
import { CertificateTemplateController } from '../controllers/certificate-template.controller';
import { authenticateSchoolAdmin } from '../middlewares/school-admin-auth.middleware';

@injectable()
export class CertificateTemplateRoute {
    public router = express.Router();

    constructor(
        @inject(CertificateTemplateController) private controller: CertificateTemplateController
    ) {
        this.routes();
    }

    private routes() {
        // Public/Authenticated routes for fetching templates
        this.router.get('/school/:schoolId', this.controller.getTemplatesBySchool);
        this.router.get('/:id', authenticateSchoolAdmin, this.controller.getTemplateById);
        this.router.get('/:templateId/fields', authenticateSchoolAdmin, this.controller.getTemplateFields);
    }
}
