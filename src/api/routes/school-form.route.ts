import express, { Router } from 'express';
import { injectable, inject } from 'tsyringe'; // Added 'inject' import
import { SchoolFormController } from '../controllers/school-form.controller';
import { authenticateSchoolAdmin } from '../middlewares/school-admin-auth.middleware'; // Changed import
import { uploadExcel } from '../middlewares/upload.middleware';

@injectable()
export class SchoolFormRoute {
    public router = express.Router(); // Changed router initialization

    constructor(
        @inject(SchoolFormController) private schoolFormController: SchoolFormController // Changed constructor parameter
    ) {
        this.routes();
    }

    private routes() {
        // Public routes
        this.router.get('/school/:schoolId', this.schoolFormController.getSchoolDetails);
        this.router.post('/school/:schoolId/submit', this.schoolFormController.submitStudentDetails);
        this.router.post('/school/:schoolId/admission', this.schoolFormController.submitAdmission);
        this.router.get('/school/:schoolId/admission/:numericId/pdf', this.schoolFormController.generateBilingualAdmissionPdf);
        this.router.post('/render-puppeteer-pdf', this.schoolFormController.renderPuppeteerPdf);
        this.router.post('/school/admin/sign-in', this.schoolFormController.adminLogin);

        // Protected routes
        this.router.get('/school/admin/students', authenticateSchoolAdmin, this.schoolFormController.getSchoolStudents); // Changed middleware
        this.router.get('/school/admin/students/:numeric_id/bonafide', authenticateSchoolAdmin, this.schoolFormController.generateBonafideCertificate);
        this.router.get('/school/admin/students/:numeric_id/leaving', authenticateSchoolAdmin, this.schoolFormController.generateLeavingCertificate);
        this.router.put('/school/admin/students/:numeric_id', authenticateSchoolAdmin, this.schoolFormController.updateStudentInstitutionalDetails); 
        this.router.post('/school/admin/bulk-upload', authenticateSchoolAdmin, uploadExcel, this.schoolFormController.bulkUploadAdmissions);
        this.router.get('/school/admin/students/:studentId/documents/stats', authenticateSchoolAdmin, this.schoolFormController.getStudentDocumentStats);
        this.router.post('/school/admin/students/:studentId/documents/generate-log', authenticateSchoolAdmin, this.schoolFormController.logDocumentGeneration);
        this.router.put('/school/admin/settings', authenticateSchoolAdmin, this.schoolFormController.updateSchoolSettings);
    }
}
