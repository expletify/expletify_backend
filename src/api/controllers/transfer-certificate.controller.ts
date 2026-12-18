import { Request, Response } from 'express';
import transferCertificateService from '../../services/transfer-certificate.service';

export class TransferCertificateController {
    /**
     * API 1: Fetch Existing TC Details for a student in a school
     * GET /api/v1/school-forms/school/:schoolId/students/:studentId/transfer-certificate
     */
    async getTCByStudent(req: Request, res: Response): Promise<Response> {
        try {
            const { schoolId, studentId } = req.params;

            if (!schoolId || !studentId) {
                return res.status(400).json({
                    success: false,
                    message: 'School ID and Student ID are required parameters.',
                });
            }

            const tcRecord = await transferCertificateService.getByStudent(schoolId, studentId);

            if (!tcRecord) {
                return res.status(404).json({
                    success: false,
                    message: 'No Transfer Certificate record found for this student.',
                    data: null,
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Transfer Certificate retrieved successfully.',
                data: tcRecord,
            });
        } catch (error: any) {
            console.error('Error in getTCByStudent controller:', error);
            return res.status(500).json({
                success: false,
                message: 'Internal server error while fetching Transfer Certificate details.',
                error: error.message,
            });
        }
    }

    /**
     * API 2: Save or Update TC Details
     * POST /api/v1/school-forms/school/:schoolId/students/:studentId/transfer-certificate
     */
    async saveTC(req: Request, res: Response): Promise<Response> {
        try {
            const { schoolId, studentId } = req.params;
            const payload = req.body;

            if (!schoolId || !studentId) {
                return res.status(400).json({
                    success: false,
                    message: 'School ID and Student ID are required parameters.',
                });
            }

            if (!payload.full_name && !payload.student_name) {
                return res.status(400).json({
                    success: false,
                    message: 'Student full name is required to save Transfer Certificate.',
                });
            }

            const savedRecord = await transferCertificateService.saveTC(schoolId, studentId, payload);

            return res.status(201).json({
                success: true,
                message: 'Transfer Certificate saved successfully.',
                data: savedRecord,
            });
        } catch (error: any) {
            console.error('Error in saveTC controller:', error);
            return res.status(500).json({
                success: false,
                message: 'Internal server error while saving Transfer Certificate details.',
                error: error.message,
            });
        }
    }

    /**
     * API 3: Fetch Generated TC List for Dashboard
     * GET /api/v1/school-forms/school/:schoolId/transfer-certificates
     */
    async getTCList(req: Request, res: Response): Promise<Response> {
        try {
            const { schoolId } = req.params;
            const page = parseInt(req.query.page as string, 10) || 1;
            const limit = parseInt(req.query.limit as string, 10) || 10;
            const search = (req.query.search as string) || '';

            if (!schoolId) {
                return res.status(400).json({
                    success: false,
                    message: 'School ID is required.',
                });
            }

            const result = await transferCertificateService.getListBySchool(schoolId, page, limit, search);

            return res.status(200).json({
                success: true,
                message: 'Transfer Certificate list retrieved successfully.',
                data: result.rows,
                total: result.count,
                page,
                totalPages: result.totalPages,
            });
        } catch (error: any) {
            console.error('Error in getTCList controller:', error);
            return res.status(500).json({
                success: false,
                message: 'Internal server error while fetching Transfer Certificate list.',
                error: error.message,
            });
        }
    }
}

export default new TransferCertificateController();

