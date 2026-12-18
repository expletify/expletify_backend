import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { injectable } from 'tsyringe';
import { SchoolTeacher } from '../../data/models/school-teacher.model';

@injectable()
export class SchoolTeacherController {

    public getTeachers = async (req: Request, res: Response) => {
        try {
            const user = (req as any).user;
            const teachers = await SchoolTeacher.findAll({
                where: { school_id: user.schoolId },
                order: [['createdAt', 'DESC']],
            });
            return res.status(httpStatus.OK).json(teachers);
        } catch (error) {
            console.error('Error fetching teachers:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Failed to fetch teachers' });
        }
    };

    public addTeacher = async (req: Request, res: Response) => {
        try {
            const user = (req as any).user;
            const { full_name, designation, dob, mobile_number, address } = req.body;

            if (!full_name) {
                return res.status(httpStatus.BAD_REQUEST).json({ message: 'Full name is required' });
            }

            const teacher = await SchoolTeacher.create({
                school_id: user.schoolId,
                full_name,
                designation,
                dob,
                mobile_number,
                address,
            });

            return res.status(httpStatus.CREATED).json(teacher);
        } catch (error) {
            console.error('Error adding teacher:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Failed to add teacher' });
        }
    };

    public updateTeacher = async (req: Request, res: Response) => {
        try {
            const user = (req as any).user;
            const { id } = req.params;

            const teacher = await SchoolTeacher.findOne({
                where: { id, school_id: user.schoolId },
            });

            if (!teacher) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'Teacher not found' });
            }

            const allowedFields = ['full_name', 'designation', 'dob', 'mobile_number', 'address'];
            const filteredUpdates: any = {};
            allowedFields.forEach(field => {
                if (req.body[field] !== undefined) {
                    filteredUpdates[field] = req.body[field];
                }
            });

            await teacher.update(filteredUpdates);
            return res.status(httpStatus.OK).json(teacher);
        } catch (error) {
            console.error('Error updating teacher:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Failed to update teacher' });
        }
    };

    public deleteTeacher = async (req: Request, res: Response) => {
        try {
            const user = (req as any).user;
            const { id } = req.params;

            const teacher = await SchoolTeacher.findOne({
                where: { id, school_id: user.schoolId },
            });

            if (!teacher) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'Teacher not found' });
            }

            await teacher.destroy();
            return res.status(httpStatus.OK).json({ message: 'Teacher deleted successfully' });
        } catch (error) {
            console.error('Error deleting teacher:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Failed to delete teacher' });
        }
    };
}
