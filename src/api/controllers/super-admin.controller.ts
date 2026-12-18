import { Request, Response } from 'express';
import { Op, fn, col, literal } from 'sequelize';
import httpStatus from 'http-status';
import bcrypt from 'bcryptjs';
import { inject, injectable } from 'tsyringe';
import { SchoolMaster } from '../../data/models/school-master.model';
import { SchoolAdmin } from '../../data/models/school-admin.model';
import { StudentAdmission } from '../../data/models/student-admission.model';
import { CertificateTemplate } from '../../data/models/certificate-template.model';
import { CertificateField } from '../../data/models/certificate-field.model';
import { StudentAdmissionDetailsLingual } from '../../data/models/student-admission-details-lingual.model';
import User from '../../data/models/user.model';
import { Role } from '../../data/models/role.model';
import { RoleType } from '../../utils/enum/user-role.enum';
import { TokenService } from '../../services/core/token.service';

@injectable()
export class SuperAdminController {
    constructor(
        @inject(TokenService) private _tokenService: TokenService,
    ) { }

    // ──────────────────────────── AUTH ────────────────────────────

    /**
     * Super Admin Sign-In
     * Validates credentials against the User model and role mappings
     */
    public signIn = async (req: Request, res: Response) => {
        try {
            const { email, password } = req.body;

            console.log('[SuperAdmin] SignIn attempt for email:', email);

            const user = await User.findOne({
                where: { email },
                include: [{ model: Role, as: 'userRole' }]
            });

            if (!user) {
                console.log('[SuperAdmin] No user found with email:', email);
                return res.status(httpStatus.UNAUTHORIZED).json({ message: 'Invalid credentials' });
            }

            console.log('[SuperAdmin] User found:', user.id, '| Hashed password starts with:', user.password?.substring(0, 10));
            console.log('[SuperAdmin] Roles:', JSON.stringify(user.userRole?.map(r => ({ id: r.id, name: r.name }))));

            const isValidPassword = await bcrypt.compare(password, user.password);
            console.log('[SuperAdmin] Password valid:', isValidPassword);
            if (!isValidPassword) {
                return res.status(httpStatus.UNAUTHORIZED).json({ message: 'Invalid credentials' });
            }

            // Check if user has SuperAdmin role
            console.log('[SuperAdmin] Looking for role:', RoleType.SchoolSuperAdmin);
            const hasSuperAdminRole = user.userRole?.some(role => role.name === RoleType.SchoolSuperAdmin);
            console.log('[SuperAdmin] Has SuperAdmin role:', hasSuperAdminRole);
            if (!hasSuperAdminRole) {
                return res.status(httpStatus.FORBIDDEN).json({ message: 'Access denied: Super Admin role required' });
            }

            const payload = {
                id: user.id,
                email: user.email,
                name: `${user.lastName}, ${user.firstName}`,
                role: 'SCHOOL_SUPER_ADMIN'
            };

            const token = this._tokenService.generateToken(payload);
            return res.status(httpStatus.OK).json({
                token,
                expiresIn: '12h'
            });
        } catch (error: any) {
            console.error('[SuperAdmin] SignIn Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error signing in' });
        }
    };

    // ──────────────────────── DASHBOARD STATS ────────────────────────

    /**
     * Get aggregate dashboard statistics
     */
    public getDashboardStats = async (req: Request, res: Response) => {
        try {
            const totalSchools = await SchoolMaster.count();
            const totalStudents = await StudentAdmission.count();
            const activeTemplates = await CertificateTemplate.count({ where: { is_active: true } });

            const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
            const recentAdmissions = await StudentAdmission.count({
                where: { createdAt: { [Op.gte]: sevenDaysAgo } }
            });

            return res.status(httpStatus.OK).json({
                totalSchools,
                totalStudents,
                recentAdmissions,
                activeTemplates
            });
        } catch (error: any) {
            console.error('[SuperAdmin] Stats Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error fetching dashboard stats' });
        }
    };

    // ──────────────────────── SCHOOLS CRUD ────────────────────────

    /**
     * List all schools with student, admin, and template counts
     */
    public getAllSchools = async (req: Request, res: Response) => {
        try {
            const schools = await SchoolMaster.findAll({
                include: [
                    { model: StudentAdmission, as: 'student_admissions', attributes: [] },
                    { model: SchoolAdmin, as: 'school_admins', attributes: [] },
                ],
                attributes: {
                    include: [
                        [fn('COUNT', fn('DISTINCT', col('student_admissions.id'))), 'studentCount'],
                        [fn('COUNT', fn('DISTINCT', col('school_admins.id'))), 'adminCount'],
                    ]
                },
                group: ['SchoolMaster.id'],
                order: [['name', 'ASC']],
                subQuery: false,
            });

            // Get template counts separately to avoid complex grouping issues
            const templateCounts = await CertificateTemplate.findAll({
                attributes: ['school_id', [fn('COUNT', col('id')), 'count']],
                group: ['school_id'],
                raw: true,
            }) as any[];

            const templateCountMap: Record<string, number> = {};
            templateCounts.forEach((tc: any) => {
                templateCountMap[tc.school_id] = parseInt(tc.count, 10);
            });

            const result = schools.map((school: any) => {
                const plain = school.get({ plain: true });
                return {
                    ...plain,
                    templateCount: templateCountMap[plain.id] || 0,
                };
            });

            return res.status(httpStatus.OK).json(result);
        } catch (error: any) {
            console.error('[SuperAdmin] GetAllSchools Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error fetching schools' });
        }
    };

    /**
     * Get a single school by ID with details
     */
    public getSchoolById = async (req: Request, res: Response) => {
        try {
            const { schoolId } = req.params;
            const school = await SchoolMaster.findByPk(schoolId);

            if (!school) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
            }

            const studentCount = await StudentAdmission.count({ where: { school_id: schoolId } });
            const adminCount = await SchoolAdmin.count({ where: { school_id: schoolId } });
            const templateCount = await CertificateTemplate.count({ where: { school_id: schoolId } });

            return res.status(httpStatus.OK).json({
                ...school.get({ plain: true }),
                studentCount,
                adminCount,
                templateCount,
            });
        } catch (error: any) {
            console.error('[SuperAdmin] GetSchoolById Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error fetching school' });
        }
    };

    /**
     * Create a new school
     */
    public createSchool = async (req: Request, res: Response) => {
        try {
            const data = req.body;
            const school = await SchoolMaster.create(data);
            return res.status(httpStatus.CREATED).json(school);
        } catch (error: any) {
            console.error('[SuperAdmin] CreateSchool Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error creating school' });
        }
    };

    /**
     * Update an existing school
     */
    public updateSchool = async (req: Request, res: Response) => {
        try {
            const { schoolId } = req.params;
            const school = await SchoolMaster.findByPk(schoolId);

            if (!school) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
            }

            await school.update(req.body);
            return res.status(httpStatus.OK).json(school);
        } catch (error: any) {
            console.error('[SuperAdmin] UpdateSchool Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error updating school' });
        }
    };

    /**
     * Delete a school (hard delete, since SchoolMaster doesn't have paranoid)
     */
    public deleteSchool = async (req: Request, res: Response) => {
        try {
            const { schoolId } = req.params;
            const school = await SchoolMaster.findByPk(schoolId);

            if (!school) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
            }

            await school.destroy();
            return res.status(httpStatus.OK).json({ message: 'School deleted successfully' });
        } catch (error: any) {
            console.error('[SuperAdmin] DeleteSchool Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error deleting school' });
        }
    };

    // ──────────────────────── SCHOOL ADMINS ────────────────────────

    /**
     * List all admins for a specific school
     */
    public getSchoolAdmins = async (req: Request, res: Response) => {
        try {
            const { schoolId } = req.params;
            const admins = await SchoolAdmin.findAll({
                where: { school_id: schoolId },
                attributes: ['id', 'name', 'email', 'school_id', 'createdAt'],
                order: [['createdAt', 'DESC']],
            });
            return res.status(httpStatus.OK).json(admins);
        } catch (error: any) {
            console.error('[SuperAdmin] GetSchoolAdmins Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error fetching admins' });
        }
    };

    /**
     * Create a new school admin
     */
    public createSchoolAdmin = async (req: Request, res: Response) => {
        try {
            const { schoolId } = req.params;
            const { name, email, password } = req.body;

            // Check if school exists
            const school = await SchoolMaster.findByPk(schoolId);
            if (!school) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
            }

            // Check if email already exists
            const existing = await SchoolAdmin.findOne({ where: { email } });
            if (existing) {
                return res.status(httpStatus.BAD_REQUEST).json({ message: 'An admin with this email already exists' });
            }

            const admin = await SchoolAdmin.create({
                school_id: schoolId,
                name,
                email,
                password, // Stored as plain text to match existing pattern (see school-admin.model.ts)
            });

            return res.status(httpStatus.CREATED).json({
                id: admin.id,
                name: admin.name,
                email: admin.email,
                school_id: admin.school_id,
            });
        } catch (error: any) {
            console.error('[SuperAdmin] CreateSchoolAdmin Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error creating admin' });
        }
    };

    /**
     * Delete a school admin
     */
    public deleteSchoolAdmin = async (req: Request, res: Response) => {
        try {
            const { schoolId, adminId } = req.params;
            const admin = await SchoolAdmin.findOne({ where: { id: adminId, school_id: schoolId } });

            if (!admin) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'Admin not found' });
            }

            await admin.destroy();
            return res.status(httpStatus.OK).json({ message: 'Admin deleted successfully' });
        } catch (error: any) {
            console.error('[SuperAdmin] DeleteSchoolAdmin Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error deleting admin' });
        }
    };

    // ──────────────────────── STUDENTS ────────────────────────

    /**
     * Get students for a specific school (with pagination)
     */
    public getSchoolStudents = async (req: Request, res: Response) => {
        try {
            const { schoolId } = req.params;
            const { page = '1', limit = '50', search = '' } = req.query as any;

            const offset = (parseInt(page) - 1) * parseInt(limit);
            const whereClause: any = { school_id: schoolId };

            if (search) {
                whereClause[Op.or] = [
                    { full_name: { [Op.like]: `%${search}%` } },
                    { aadhaar_number: { [Op.like]: `%${search}%` } },
                    { alphanumeric_id: { [Op.like]: `%${search}%` } },
                ];
            }

            const { rows: students, count: total } = await StudentAdmission.findAndCountAll({
                where: whereClause,
                include: [{ model: StudentAdmissionDetailsLingual, as: 'lingual_details' }],
                order: [['createdAt', 'DESC']],
                limit: parseInt(limit),
                offset,
            });

            return res.status(httpStatus.OK).json({
                students,
                total,
                page: parseInt(page),
                totalPages: Math.ceil(total / parseInt(limit)),
            });
        } catch (error: any) {
            console.error('[SuperAdmin] GetSchoolStudents Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error fetching students' });
        }
    };

    /**
     * Get recent admissions across all schools (last 7 days)
     */
    public getRecentAdmissions = async (req: Request, res: Response) => {
        try {
            const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
            const students = await StudentAdmission.findAll({
                where: { createdAt: { [Op.gte]: sevenDaysAgo } },
                include: [
                    { model: SchoolMaster, as: 'school', attributes: ['id', 'name', 'school_code'] }
                ],
                order: [['createdAt', 'DESC']],
                limit: 50,
            });

            return res.status(httpStatus.OK).json(students);
        } catch (error: any) {
            console.error('[SuperAdmin] GetRecentAdmissions Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error fetching recent admissions' });
        }
    };

    // ──────────────────────── TEMPLATES CRUD ────────────────────────

    /**
     * Get all templates for a school
     */
    public getSchoolTemplates = async (req: Request, res: Response) => {
        try {
            const { schoolId } = req.params;
            const templates = await CertificateTemplate.findAll({
                where: { school_id: schoolId },
                include: [{ model: CertificateField, as: 'fields' }],
                order: [['template_name', 'ASC']],
            });
            return res.status(httpStatus.OK).json(templates);
        } catch (error: any) {
            console.error('[SuperAdmin] GetSchoolTemplates Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error fetching templates' });
        }
    };

    /**
     * Create a new template
     */
    public createTemplate = async (req: Request, res: Response) => {
        try {
            const { schoolId } = req.params;
            const school = await SchoolMaster.findByPk(schoolId);
            if (!school) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
            }

            const template = await CertificateTemplate.create({
                school_id: schoolId,
                ...req.body,
            });

            return res.status(httpStatus.CREATED).json(template);
        } catch (error: any) {
            console.error('[SuperAdmin] CreateTemplate Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error creating template' });
        }
    };

    /**
     * Update an existing template
     */
    public updateTemplate = async (req: Request, res: Response) => {
        try {
            const { templateId } = req.params;
            const template = await CertificateTemplate.findByPk(templateId);

            if (!template) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'Template not found' });
            }

            await template.update(req.body);
            return res.status(httpStatus.OK).json(template);
        } catch (error: any) {
            console.error('[SuperAdmin] UpdateTemplate Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error updating template' });
        }
    };

    /**
     * Delete a template
     */
    public deleteTemplate = async (req: Request, res: Response) => {
        try {
            const { templateId } = req.params;
            const template = await CertificateTemplate.findByPk(templateId);

            if (!template) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'Template not found' });
            }

            // Delete associated fields first
            await CertificateField.destroy({ where: { template_id: templateId } });
            await template.destroy();

            return res.status(httpStatus.OK).json({ message: 'Template deleted successfully' });
        } catch (error: any) {
            console.error('[SuperAdmin] DeleteTemplate Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error deleting template' });
        }
    };

    // ──────────────────────── TEMPLATE FIELDS CRUD ────────────────────────

    /**
     * Add a field to a template
     */
    public addTemplateField = async (req: Request, res: Response) => {
        try {
            const { templateId } = req.params;
            const template = await CertificateTemplate.findByPk(templateId);

            if (!template) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'Template not found' });
            }

            const field = await CertificateField.create({
                template_id: templateId,
                ...req.body,
            });

            return res.status(httpStatus.CREATED).json(field);
        } catch (error: any) {
            console.error('[SuperAdmin] AddTemplateField Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error adding field' });
        }
    };

    /**
     * Update a template field
     */
    public updateTemplateField = async (req: Request, res: Response) => {
        try {
            const { templateId, fieldId } = req.params;
            const field = await CertificateField.findOne({
                where: { id: fieldId, template_id: templateId }
            });

            if (!field) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'Field not found' });
            }

            await field.update(req.body);
            return res.status(httpStatus.OK).json(field);
        } catch (error: any) {
            console.error('[SuperAdmin] UpdateTemplateField Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error updating field' });
        }
    };

    /**
     * Delete a template field
     */
    public deleteTemplateField = async (req: Request, res: Response) => {
        try {
            const { templateId, fieldId } = req.params;
            const field = await CertificateField.findOne({
                where: { id: fieldId, template_id: templateId }
            });

            if (!field) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'Field not found' });
            }

            await field.destroy();
            return res.status(httpStatus.OK).json({ message: 'Field deleted successfully' });
        } catch (error: any) {
            console.error('[SuperAdmin] DeleteTemplateField Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error deleting field' });
        }
    };
}
