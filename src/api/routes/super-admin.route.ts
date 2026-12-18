import express from 'express';
import { injectable, inject } from 'tsyringe';
import { SuperAdminController } from '../controllers/super-admin.controller';
import { authenticateSuperAdmin } from '../middlewares/super-admin-auth.middleware';

@injectable()
export class SuperAdminRoute {
    public router = express.Router();

    constructor(
        @inject(SuperAdminController) private controller: SuperAdminController
    ) {
        this.routes();
    }

    private routes() {
        // ── Public ──
        this.router.post('/sign-in', this.controller.signIn);

        // ── Protected (all below require super admin auth) ──

        // Dashboard
        this.router.get('/dashboard/stats', authenticateSuperAdmin, this.controller.getDashboardStats);

        // Schools CRUD
        this.router.get('/schools', authenticateSuperAdmin, this.controller.getAllSchools);
        this.router.get('/schools/:schoolId', authenticateSuperAdmin, this.controller.getSchoolById);
        this.router.post('/schools', authenticateSuperAdmin, this.controller.createSchool);
        this.router.put('/schools/:schoolId', authenticateSuperAdmin, this.controller.updateSchool);
        this.router.delete('/schools/:schoolId', authenticateSuperAdmin, this.controller.deleteSchool);

        // School Admins
        this.router.get('/schools/:schoolId/admins', authenticateSuperAdmin, this.controller.getSchoolAdmins);
        this.router.post('/schools/:schoolId/admins', authenticateSuperAdmin, this.controller.createSchoolAdmin);
        this.router.delete('/schools/:schoolId/admins/:adminId', authenticateSuperAdmin, this.controller.deleteSchoolAdmin);

        // Students
        this.router.get('/schools/:schoolId/students', authenticateSuperAdmin, this.controller.getSchoolStudents);
        this.router.get('/recent-admissions', authenticateSuperAdmin, this.controller.getRecentAdmissions);

        // Templates CRUD
        this.router.get('/schools/:schoolId/templates', authenticateSuperAdmin, this.controller.getSchoolTemplates);
        this.router.post('/schools/:schoolId/templates', authenticateSuperAdmin, this.controller.createTemplate);
        this.router.put('/templates/:templateId', authenticateSuperAdmin, this.controller.updateTemplate);
        this.router.delete('/templates/:templateId', authenticateSuperAdmin, this.controller.deleteTemplate);

        // Template Fields CRUD
        this.router.post('/templates/:templateId/fields', authenticateSuperAdmin, this.controller.addTemplateField);
        this.router.put('/templates/:templateId/fields/:fieldId', authenticateSuperAdmin, this.controller.updateTemplateField);
        this.router.delete('/templates/:templateId/fields/:fieldId', authenticateSuperAdmin, this.controller.deleteTemplateField);
    }
}
