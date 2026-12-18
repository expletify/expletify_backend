import { TransferCertificate } from '../data/models/transfer-certificate.model';
import { StudentAdmission } from '../data/models/student-admission.model';
import { Op } from 'sequelize';

export class TransferCertificateService {
    /**
     * Get Transfer Certificate by School ID & Student ID
     */
    async getByStudent(schoolId: string, studentId: string): Promise<TransferCertificate | null> {
        // 1. Direct match on school_id + student_id
        let record = await TransferCertificate.findOne({
            where: {
                school_id: schoolId,
                student_id: studentId,
            },
        });

        if (record) return record;

        // 2. Fallback look up in StudentAdmission to match any associated identifiers
        const numericIdNum = parseInt(studentId, 10);
        const isNumeric = !isNaN(numericIdNum) && String(numericIdNum) === studentId;

        const admissionOrConditions: any[] = [
            { id: studentId },
            { alphanumeric_id: studentId },
            { student_id: studentId },
        ];
        if (isNumeric) {
            admissionOrConditions.push({ numeric_id: numericIdNum });
        }

        const admission = await StudentAdmission.findOne({
            where: {
                school_id: schoolId,
                [Op.or]: admissionOrConditions,
            },
        });

        if (admission) {
            const possibleIds = [
                admission.student_id,
                admission.alphanumeric_id,
                admission.id,
                String(admission.numeric_id),
            ].filter(Boolean);

            record = await TransferCertificate.findOne({
                where: {
                    school_id: schoolId,
                    student_id: { [Op.in]: possibleIds },
                },
            });
        }

        return record;
    }

    /**
     * Save or Update Transfer Certificate details (Safe Upsert)
     */
    async saveTC(
        schoolId: string,
        studentId: string,
        data: Partial<TransferCertificate>
    ): Promise<TransferCertificate> {
        const existingRecord = await this.getByStudent(schoolId, studentId);

        const payload = {
            ...data,
            school_id: schoolId,
            student_id: studentId,
            sl_no: data.sl_no || data.tc_number || existingRecord?.sl_no,
            tc_number: data.tc_number || data.sl_no || existingRecord?.tc_number,
        };

        if (existingRecord) {
            await existingRecord.update(payload);
            return existingRecord;
        } else {
            return await TransferCertificate.create(payload as any);
        }
    }

    /**
     * Fetch paginated Transfer Certificates list for a school with search
     */
    async getListBySchool(
        schoolId: string,
        page: number = 1,
        limit: number = 10,
        search: string = ''
    ): Promise<{ rows: TransferCertificate[]; count: number; totalPages: number }> {
        const offset = (page - 1) * limit;

        const whereCondition: any = {
            school_id: schoolId,
        };

        if (search) {
            whereCondition[Op.or] = [
                { full_name: { [Op.like]: `%${search}%` } },
                { student_id: { [Op.like]: `%${search}%` } },
                { sl_no: { [Op.like]: `%${search}%` } },
                { tc_number: { [Op.like]: `%${search}%` } },
                { admission_no: { [Op.like]: `%${search}%` } },
            ];
        }

        const { rows, count } = await TransferCertificate.findAndCountAll({
            where: whereCondition,
            order: [['createdAt', 'DESC']],
            limit: Number(limit),
            offset: Number(offset),
        });

        return {
            rows,
            count,
            totalPages: Math.ceil(count / limit),
        };
    }
}

export default new TransferCertificateService();

