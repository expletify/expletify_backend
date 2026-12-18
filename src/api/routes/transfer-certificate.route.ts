import { Router } from 'express';
import transferCertificateController from '../controllers/transfer-certificate.controller';

const router = Router();

/**
 * @route   GET /api/v1/school-forms/school/:schoolId/students/:studentId/transfer-certificate
 * @desc    Fetch existing Transfer Certificate details for a student
 */
router.get(
    '/school/:schoolId/students/:studentId/transfer-certificate',
    transferCertificateController.getTCByStudent.bind(transferCertificateController)
);

/**
 * @route   POST /api/v1/school-forms/school/:schoolId/students/:studentId/transfer-certificate
 * @desc    Save/Upsert Transfer Certificate details for a student
 */
router.post(
    '/school/:schoolId/students/:studentId/transfer-certificate',
    transferCertificateController.saveTC.bind(transferCertificateController)
);

/**
 * @route   GET /api/v1/school-forms/school/:schoolId/transfer-certificates
 * @desc    Fetch paginated list of generated Transfer Certificates for a school
 */
router.get(
    '/school/:schoolId/transfer-certificates',
    transferCertificateController.getTCList.bind(transferCertificateController)
);

export default router;
