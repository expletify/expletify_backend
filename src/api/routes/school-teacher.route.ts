import express from 'express';
import { injectable, inject } from 'tsyringe';
import { SchoolTeacherController } from '../controllers/school-teacher.controller';
import { authenticateSchoolAdmin } from '../middlewares/school-admin-auth.middleware';

@injectable()
export class SchoolTeacherRoute {
    public router = express.Router();

    constructor(
        @inject(SchoolTeacherController) private schoolTeacherController: SchoolTeacherController
    ) {
        this.routes();
    }

    private routes() {
        this.router.get('/teachers', authenticateSchoolAdmin, this.schoolTeacherController.getTeachers);
        this.router.post('/teachers', authenticateSchoolAdmin, this.schoolTeacherController.addTeacher);
        this.router.put('/teachers/:id', authenticateSchoolAdmin, this.schoolTeacherController.updateTeacher);
        this.router.delete('/teachers/:id', authenticateSchoolAdmin, this.schoolTeacherController.deleteTeacher);
    }
}
