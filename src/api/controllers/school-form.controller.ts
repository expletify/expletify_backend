import { Request, Response } from 'express';
import { Op } from 'sequelize';
import httpStatus from 'http-status';
import bcrypt from 'bcryptjs';
import { inject, injectable } from 'tsyringe';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { SchoolMaster } from '../../data/models/school-master.model';
import { StudentIdCardDetails } from '../../data/models/student-id-card-details.model';
import { StudentAdmission } from '../../data/models/student-admission.model';
import { SchoolAdmin } from '../../data/models/school-admin.model';
import { StudentAdmissionDetailsLingual } from '../../data/models/student-admission-details-lingual.model';
import { DocumentGenerationLog } from '../../data/models/document-generation-log.model';
import { TransferCertificate } from '../../data/models/transfer-certificate.model';
import { sequelize } from '../../data/models';
import * as XLSX from 'xlsx';
import { TokenService } from '../../services/core/token.service';
import { PdfService } from '../../services/pdf.service';
import ejs from 'ejs';
import path from 'path';
import fs from 'fs';

@injectable()
export class SchoolFormController {
    constructor(
        @inject(TokenService) private _tokenService: TokenService,
        @inject(PdfService) private _pdfService: PdfService,
    ) { }

    public getSchoolDetails = async (req: Request, res: Response) => {
        const { schoolId } = req.params;

        const school = await SchoolMaster.findByPk(schoolId, {
            attributes: [
                'id', 'name', 'logo_image_name', 'contact_number', 'other_details',
                'school_code', 'school_language', 'address', 'trust_name',
                'registration_number', 'school_email', 'cbsc_affiliation_number',
                'udise_number', 'principle_name', 'school_code_org', 'document_generation_limits'
            ],
        });

        if (!school) {
            return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
        }

        return res.status(httpStatus.OK).json(school);
    };

    public submitStudentDetails = async (req: Request, res: Response) => {
        const { schoolId } = req.params;
        const {
            full_name,
            dob,
            detailed_address,
            blood_group,
            father_contact_number,
            mother_contact_number,
        } = req.body;

        const school = await SchoolMaster.findByPk(schoolId);
        if (!school) {
            return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
        }

        const studentDetails = await StudentIdCardDetails.create({
            school_id: schoolId,
            full_name,
            dob,
            detailed_address,
            blood_group,
            father_contact_number,
            mother_contact_number,
        });

        return res.status(httpStatus.CREATED).json(studentDetails);
    };

    public submitAdmission = async (req: Request, res: Response) => {
        const { schoolId } = req.params;
        const data = req.body;

        try {
            // Check for existing Aadhaar Number globally
            if (data.aadhaar_number) {
                const existing = await StudentAdmission.findOne({
                    where: { aadhaar_number: data.aadhaar_number }
                });
                if (existing) {
                    return res.status(httpStatus.BAD_REQUEST).json({
                        message: `Admission already exists with Aadhaar Number ${data.aadhaar_number} (${existing.full_name})`
                    });
                }
            }

            const result = await sequelize.transaction(async (t) => {
                const school = await SchoolMaster.findByPk(schoolId, { transaction: t });
                if (!school) {
                    throw new Error('School not found');
                }

                const maxIdRecord = await StudentAdmission.findOne({
                    where: { school_id: schoolId },
                    order: [['numeric_id', 'DESC']],
                    lock: t.LOCK.UPDATE,
                    transaction: t
                });

                let nextNumericId = 1;
                if (maxIdRecord && maxIdRecord.numeric_id) {
                    nextNumericId = maxIdRecord.numeric_id + 1;
                }

                const schoolCode = school.school_code || school.name.substring(0, 3).toUpperCase();
                const alphanumericId = `${schoolCode}-${nextNumericId.toString().padStart(4, '0')}`;

                const admission = await StudentAdmission.create({
                    school_id: schoolId,
                    numeric_id: nextNumericId,
                    alphanumeric_id: alphanumericId,
                    admission_date: data.admission_date || new Date().toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '/'),
                    ...data
                }, { transaction: t });

                if ((school.school_language === 'marathi' || data.lingual_details) && data.lingual_details) {
                    await StudentAdmissionDetailsLingual.create({
                        student_admission_id: admission.id,
                        ...data.lingual_details
                    }, { transaction: t });
                }

                return admission;
            });

            return res.status(httpStatus.CREATED).json(result);
        } catch (error: any) {
            if (error.message === 'School not found') {
                return res.status(httpStatus.NOT_FOUND).json({ message: error.message });
            }
            console.error('Submit Admission Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Internal server error while submitting admission' });
        }
    };

    public adminLogin = async (req: Request, res: Response) => {
        const { email, password } = req.body;

        const admin = await SchoolAdmin.findOne({ where: { email } });
        console.log("admin:", admin);
        if (!admin) {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: 'Invalid credentials' });
        }

        //const isPasswordValid = await bcrypt.compare(password, admin.password);
        const isPasswordValid = password === admin.password
        console.log("isPasswordValid:", isPasswordValid);
        if (!isPasswordValid) {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: 'Invalid credentials' });
        }

        const payload = {
            id: admin.id,
            email: admin.email,
            name: admin.name,
            schoolId: admin.school_id,
            role: 'SCHOOL_ADMIN'
        };

        console.log("admin:payload", payload);

        const token = this._tokenService.generateToken(payload);
        return res.status(httpStatus.OK).json({
            token: token,
            schoolId: admin.school_id,
            expiresIn: '12h'
        });
    };

    public getSchoolStudents = async (req: Request, res: Response) => {
        const user = req.user as any;
        if (!user || !user.schoolId) {
            return res.status(httpStatus.FORBIDDEN).json({ message: 'Access denied' });
        }

        const students = await StudentAdmission.findAll({
            where: { school_id: user.schoolId },
            include: [{ model: StudentAdmissionDetailsLingual, as: 'lingual_details' }],
            order: [['createdAt', 'DESC']]
        });

        return res.status(httpStatus.OK).json(students);
    };

    public updateStudentInstitutionalDetails = async (req: Request, res: Response) => {
        const { numeric_id } = req.params;
        const user = req.user as any;
        const updates = req.body;

        if (!user || !user.schoolId) {
            return res.status(httpStatus.FORBIDDEN).json({ message: 'Access denied' });
        }

        const student = await StudentAdmission.findOne({
            where: {
                numeric_id,
                school_id: user.schoolId
            }
        });

        if (!student) {
            return res.status(httpStatus.NOT_FOUND).json({ message: 'Student record not found' });
        }

        // Only allow updating institutional and relevant personal fields
        const allowedFields = [
            'grn', 'admission_type', 'first_admitted_into', 'current_standard',
            'fees_structure', 'student_id', 'board_registration_no',
            'current_division', 'current_roll_number', 'apar_id', 'pen_number',
            'full_name', 'gender', 'dob', 'fathers_name', 'mothers_name',
            'religion', 'caste', 'category', 'mobile_number_self', 'mobile_number_guardian',
            'permanent_address', 'local_address', 'pincode', 'blood_group',
            'mother_tongue', 'disability', 'disability_type', 'email_id', 'birth_place',
            'grade_admission_desired', 'last_attended_school', 'last_school_grade',
            'state', 'nationality', 'admission_date', 'student_uid',
            'birth_place_taluka', 'birth_place_district', 'guardian_relation_with_student',
            'is_passedout', 'is_transfered'
        ];

        const filteredUpdates: any = {};
        allowedFields.forEach(field => {
            if (updates[field] !== undefined) {
                filteredUpdates[field] = updates[field];
            }
        });

        await student.update(filteredUpdates);

        if (updates.lingual_details) {
            let lingualRecord = await StudentAdmissionDetailsLingual.findOne({
                where: { student_admission_id: student.id }
            });
            if (lingualRecord) {
                await lingualRecord.update(updates.lingual_details);
            } else {
                await StudentAdmissionDetailsLingual.create({
                    student_admission_id: student.id,
                    ...updates.lingual_details
                });
            }
        }

        return res.status(httpStatus.OK).json(student);
    };

    public bulkUploadAdmissions = async (req: Request, res: Response) => {
        const user = req.user as any;
        if (!user || !user.schoolId) {
            return res.status(httpStatus.FORBIDDEN).json({ message: 'Access denied' });
        }

        if (!req.file) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: 'No file uploaded' });
        }

        const schoolId = user.schoolId;

        try {
            const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);

            if (jsonData.length === 0) {
                return res.status(httpStatus.BAD_REQUEST).json({ message: 'The uploaded file is empty' });
            }

            const headerMap: { [key: string]: string } = {
                'Full Name': 'full_name',
                'Aadhaar Number': 'aadhaar_number',
                'DOB': 'dob',
                'Gender': 'gender',
                'Father Name': 'fathers_name',
                'Mother Name': 'mothers_name',
                'Mobile Number': 'mobile_number_self',
                'Guardian Number': 'mobile_number_guardian',
                'Permanent Address': 'permanent_address',
                'Local Address': 'local_address',
                'Pincode': 'pincode',
                'Religion': 'religion',
                'Caste': 'caste',
                'Category': 'category',
                'Desired Standard': 'grade_admission_desired',
                'Current Standard': 'current_standard',
                'Current Division': 'current_division',
                'Roll Number': 'current_roll_number',
                'GRN': 'grn',
                'Admission Date': 'admission_date',
                'Student UID': 'student_uid',
                'APAAR ID': 'apar_id',
                'PEN Number': 'pen_number',
                'Blood Group': 'blood_group',
                'Mother Tongue': 'mother_tongue',
                'Disability': 'disability',
                'Disability Type': 'disability_type',
                'Email': 'email_id',
                'Birth Place': 'birth_place',
                'Admission Type': 'admission_type',
                'First Admitted Class': 'first_admitted_into',
                'Fees Structure': 'fees_structure',
                'Student ID': 'student_id',
                'Board Registration No': 'board_registration_no',
                'Last Attended School': 'last_attended_school',
                'Last School Grade': 'last_school_grade',
                'State': 'state',
                'Nationality': 'nationality'
            };

            // Bilingual header map for Marathi fields
            const lingualHeaderMap: { [key: string]: string } = {
                'Full Name (Marathi)': 'full_name_marathi',
                'Permanent Address (Marathi)': 'permanent_address_marathi',
                'Local Address (Marathi)': 'local_address_marathi',
                'Mother Name (Marathi)': 'mothers_name_marathi',
                'Father Name (Marathi)': 'fathers_name_marathi',
                'Birth Place (Marathi)': 'birth_place_marathi',
                'Caste (Marathi)': 'caste_marathi',
                'Religion (Marathi)': 'religion_marathi',
                'Mother Tongue (Marathi)': 'mother_tongue_marathi',
                'Last Attended School (Marathi)': 'last_attended_school_marathi',
                'Parent Occupation (Marathi)': 'parent_occupation_marathi',
                'DOB in Words (Marathi)': 'dob_words_marathi'
            };

            // 1. Extract all Aadhaar numbers from the spreadsheet
            const aadhaarNumbers = (jsonData as any[])
                .map(row => row['Aadhaar Number']?.toString().trim())
                .filter(Boolean);

            // 2. Identify existing Aadhaar numbers in the database
            const existingAdmissions = await StudentAdmission.findAll({
                where: { aadhaar_number: { [Op.in]: aadhaarNumbers } },
                attributes: ['aadhaar_number']
            });
            const existingAadhaarSet = new Set(existingAdmissions.map(a => a.aadhaar_number));

            let skippedCount = 0;
            const uniqueRecords: { row: any; excelRowNumber: number }[] = [];
            (jsonData as any[]).forEach((row, index) => {
                const aadhaar = row['Aadhaar Number']?.toString().trim();
                if (existingAadhaarSet.has(aadhaar)) {
                    skippedCount++;
                } else {
                    uniqueRecords.push({ row, excelRowNumber: index + 2 }); // +2 because Excel row 1 is header, data starts at row 2
                }
            });

            if (uniqueRecords.length === 0) {
                return res.status(httpStatus.OK).json({
                    message: `All ${jsonData.length} records already exist in the system. No new records created.`,
                    successCount: 0,
                    skipCount: skippedCount
                });
            }

            // Process rows one-by-one: insert admission, then lingual details for same row
            const school = await SchoolMaster.findByPk(schoolId);
            if (!school) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
            }

            const maxIdRecord = await StudentAdmission.findOne({
                where: { school_id: schoolId },
                order: [['numeric_id', 'DESC']]
            });

            let currentNumericId = maxIdRecord?.numeric_id || 0;
            const schoolCode = school.school_code || school.name.substring(0, 3).toUpperCase();
            const isBilingualSchool = school.school_language?.toLowerCase() === 'marathi';

            let successCount = 0;
            const errorRows: { row: number; name: string; error: string }[] = [];

            for (const { row, excelRowNumber } of uniqueRecords) {
                try {
                    await sequelize.transaction(async (t) => {
                        currentNumericId++;
                        const admissionData: any = {
                            school_id: schoolId,
                            numeric_id: currentNumericId,
                            alphanumeric_id: `${schoolCode}-${currentNumericId.toString().padStart(4, '0')}`,
                            state: 'Maharashtra',
                            nationality: 'Indian'
                        };

                        // Map standard fields from spreadsheet
                        Object.keys(row).forEach(key => {
                            const dbField = headerMap[key];
                            if (dbField) {
                                let value = row[key];
                                if (dbField === 'dob' || dbField === 'admission_date') {
                                    value = this.formatExcelDate(value);
                                }
                                admissionData[dbField] = value;
                            }
                        });

                        // 1. Insert admission record
                        const admission = await StudentAdmission.create(admissionData, { transaction: t });

                        // 2. Extract and insert lingual details if bilingual school
                        if (isBilingualSchool) {
                            const lingualData: any = {};
                            let hasLingualData = false;

                            Object.keys(row).forEach(key => {
                                const lingualField = lingualHeaderMap[key];
                                if (lingualField && row[key]) {
                                    lingualData[lingualField] = row[key];
                                    hasLingualData = true;
                                }
                            });

                            if (hasLingualData) {
                                lingualData.student_admission_id = admission.id;
                                await StudentAdmissionDetailsLingual.create(lingualData, { transaction: t });
                            }
                        }
                    });

                    successCount++;
                } catch (rowError: any) {
                    // Roll back numeric id since this row failed
                    currentNumericId--;
                    const studentName = row['Full Name'] || 'Unknown';
                    console.error(`Bulk Upload - Row ${excelRowNumber} (${studentName}) Error:`, rowError.message);
                    errorRows.push({
                        row: excelRowNumber,
                        name: studentName,
                        error: rowError.message || 'Unknown error'
                    });
                }
            }

            const errorSummary = errorRows.length > 0
                ? ` Errors in rows: ${errorRows.map(e => `Row ${e.row} (${e.name}): ${e.error}`).join('; ')}`
                : '';

            return res.status(httpStatus.CREATED).json({
                message: `Upload complete: ${successCount} records imported, ${skippedCount} skipped as duplicates, ${errorRows.length} failed.${errorSummary}`,
                successCount,
                skipCount: skippedCount,
                errorCount: errorRows.length,
                errors: errorRows
            });

        } catch (error: any) {
            console.error('Bulk Upload Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
                message: error.message || 'Internal server error during bulk upload'
            });
        }
    };

    public generateBonafideCertificate = async (req: Request, res: Response) => {
        const { numeric_id } = req.params;
        const user = req.user as any;

        if (!user || !user.schoolId) {
            return res.status(httpStatus.FORBIDDEN).json({ message: 'Access denied' });
        }

        const student = await StudentAdmission.findOne({
            where: { numeric_id, school_id: user.schoolId }
        });

        if (!student) {
            return res.status(httpStatus.NOT_FOUND).json({ message: 'Student not found' });
        }

        const school = await SchoolMaster.findByPk(user.schoolId);
        if (!school) {
            return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
        }

        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage([595.28, 841.89]); // A4
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

        const { width, height } = page.getSize();

        // Border
        page.drawRectangle({
            x: 40,
            y: 40,
            width: width - 80,
            height: height - 80,
            borderColor: rgb(0, 0, 0),
            borderWidth: 1,
        });

        // School Name
        page.drawText(school.name.toUpperCase(), {
            x: width / 2 - boldFont.widthOfTextAtSize(school.name.toUpperCase(), 20) / 2,
            y: height - 100,
            size: 20,
            font: boldFont,
        });

        // Certificate Title
        const title = "BONAFIDE CERTIFICATE";
        page.drawText(title, {
            x: width / 2 - boldFont.widthOfTextAtSize(title, 16) / 2,
            y: height - 150,
            size: 16,
            font: boldFont,
        });

        // Content
        const content = `This is to certify that Master/Miss ${student.full_name}, student of this school, is a bonafide student. He/She is studying in class ${student.current_standard || student.grade_admission_desired} with Roll No. ${student.current_roll_number || 'N/A'} for the academic year 2023-24.`;

        const lines = this.wrapText(content, 450, font, 12);
        let y = height - 250;
        for (const line of lines) {
            page.drawText(line, { x: 70, y, size: 12, font });
            y -= 20;
        }

        // Footer
        page.drawText("Date: " + new Date().toLocaleDateString(), { x: 70, y: 150, size: 12, font });
        page.drawText("Principal Signature", { x: width - 200, y: 150, size: 12, font });

        const pdfBytes = await pdfDoc.save();
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=bonafide_${numeric_id}.pdf`);
        return res.send(Buffer.from(pdfBytes));
    };



    public generateLeavingCertificate = async (req: Request, res: Response) => {
        const { numeric_id } = req.params;
        const user = req.user as any;

        if (!user || !user.schoolId) {
            return res.status(httpStatus.FORBIDDEN).json({ message: 'Access denied' });
        }

        const student = await StudentAdmission.findOne({
            where: { numeric_id, school_id: user.schoolId }
        });

        if (!student) {
            return res.status(httpStatus.NOT_FOUND).json({ message: 'Student not found' });
        }

        const school = await SchoolMaster.findByPk(user.schoolId);
        if (!school) {
            return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
        }

        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage([595.28, 841.89]);
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

        const { width, height } = page.getSize();

        page.drawRectangle({
            x: 40, y: 40,
            width: width - 80, height: height - 80,
            borderColor: rgb(0, 0, 0), borderWidth: 1,
        });

        page.drawText(school.name.toUpperCase(), {
            x: width / 2 - boldFont.widthOfTextAtSize(school.name.toUpperCase(), 20) / 2,
            y: height - 100, size: 20, font: boldFont,
        });

        const title = "SCHOOL LEAVING CERTIFICATE";
        page.drawText(title, {
            x: width / 2 - boldFont.widthOfTextAtSize(title, 16) / 2,
            y: height - 150, size: 16, font: boldFont,
        });

        const fields = [
            `1. Name of Student: ${student.full_name}`,
            `2. Father's Name: ${student.fathers_name || 'N/A'}`,
            `3. Mother's Name: ${student.mothers_name || 'N/A'}`,
            `4. Date of Birth: ${student.dob}`,
            `5. Aadhaar No: ${student.aadhaar_number}`,
            `6. Date of Admission: ${student.admission_date || student.createdAt.toLocaleDateString()}`,
            `7. Class in which last studied: ${student.current_standard || 'N/A'}`,
            `8. Reason for leaving: Higher Studies`,
            `9. General Conduct: Good`,
        ];

        let fieldY = height - 200;
        for (const field of fields) {
            page.drawText(field, { x: 70, y: fieldY, size: 12, font });
            fieldY -= 25;
        }

        page.drawText("Date: " + new Date().toLocaleDateString(), { x: 70, y: 150, size: 12, font });
        page.drawText("Principal Signature", { x: width - 200, y: 150, size: 12, font });

        const pdfBytes = await pdfDoc.save();
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=leaving_${numeric_id}.pdf`);
        return res.send(Buffer.from(pdfBytes));
    };

    public generateBilingualAdmissionPdf = async (req: Request, res: Response) => {
        const { schoolId, numericId } = req.params;

        try {
            const student = await StudentAdmission.findOne({
                where: { numeric_id: numericId, school_id: schoolId },
                include: [{ model: StudentAdmissionDetailsLingual, as: 'lingual_details' }]
            });

            if (!student) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'Student not found' });
            }

            const school = await SchoolMaster.findByPk(schoolId);
            if (!school) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
            }

            const templatePath = path.join(__dirname, '../../utils/templates/admission-bilingual.ejs');
            const templateHtml = fs.readFileSync(templatePath, 'utf8');

            const renderedHtml = ejs.render(templateHtml, {
                student: student.get({ plain: true }),
                lingual: student.lingual_details ? student.lingual_details.get({ plain: true }) : null,
                school: school.get({ plain: true })
            });

            const pdfBuffer = await this._pdfService.generatePdf(renderedHtml);

            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename=admission_${student.alphanumeric_id}.pdf`);
            return res.send(pdfBuffer);
        } catch (error: any) {
            console.error('PDF Generation Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error generating PDF' });
        }
    };

    public renderPuppeteerPdf = async (req: Request, res: Response) => {
        const { html, pageSize } = req.body;

        if (!html) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: 'HTML content is required' });
        }

        try {
            const pdfBuffer = await this._pdfService.generatePdf(html, pageSize);
            res.setHeader('Content-Type', 'application/pdf');
            return res.send(pdfBuffer);
        } catch (error: any) {
            console.error('Puppeteer Render Error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Error rendering PDF via Puppeteer' });
        }
    };

    private wrapText(text: string, maxWidth: number, font: any, fontSize: number): string[] {

        const words = text.split(' ');
        const lines: string[] = [];
        let currentLine = '';

        for (const word of words) {
            const testLine = currentLine ? currentLine + ' ' + word : word;
            if (font.widthOfTextAtSize(testLine, fontSize) > maxWidth) {
                lines.push(currentLine);
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        }
        lines.push(currentLine);
        return lines;
    }

    private formatExcelDate(value: any): string {
        if (!value) return '';

        // If it's already a string and matches typical date formats, return as-is
        if (typeof value === 'string') {
            // Basic check for DD/MM/YYYY or similar
            if (value.includes('/') || value.includes('-')) return value;
            // If it's a numeric string, convert to number first
            if (/^\d+(\.\d+)?$/.test(value)) value = Number(value);
            else return value;
        }
        // Handle numeric Excel date serials
        if (typeof value === 'number') {
            try {
                // XLSX serial to JS Date
                const date = XLSX.SSF.parse_date_code(value);
                const day = String(date.d).padStart(2, '0');
                const month = String(date.m).padStart(2, '0');
                const year = date.y;
                return `${day}/${month}/${year}`;
            } catch (err) {
                return String(value);
            }
        }

        return String(value);
    }

        private resolveStudentAdmissionId = async (schoolId: string, inputId: string, transaction?: any): Promise<string> => {
        if (!inputId) return inputId;

        const numericVal = parseInt(inputId, 10);
        const isNumeric = !isNaN(numericVal) && String(numericVal) === inputId;

        const admissionOrConditions: any[] = [
            { id: inputId },
            { alphanumeric_id: inputId },
            { student_id: inputId }
        ];
        if (isNumeric) {
            admissionOrConditions.push({ numeric_id: numericVal });
        }

        let admission = await StudentAdmission.findOne({
            where: {
                school_id: schoolId,
                [Op.or]: admissionOrConditions
            },
            transaction
        });

        if (admission) {
            return admission.id;
        }

        const tc = await TransferCertificate.findOne({
            where: {
                school_id: schoolId,
                [Op.or]: [
                    { id: inputId },
                    { student_id: inputId }
                ]
            },
            transaction
        });

        if (tc && tc.student_id) {
            const tcStudentId = tc.student_id;
            const tcNumericVal = parseInt(tcStudentId, 10);
            const isTcNumeric = !isNaN(tcNumericVal) && String(tcNumericVal) === tcStudentId;

            const tcAdmissionOrConditions: any[] = [
                { id: tcStudentId },
                { alphanumeric_id: tcStudentId },
                { student_id: tcStudentId }
            ];
            if (isTcNumeric) {
                tcAdmissionOrConditions.push({ numeric_id: tcNumericVal });
            }

            admission = await StudentAdmission.findOne({
                where: {
                    school_id: schoolId,
                    [Op.or]: tcAdmissionOrConditions
                },
                transaction
            });

            if (admission) {
                return admission.id;
            }
        }

        return inputId;
    };

    public getStudentDocumentStats = async (req: Request, res: Response) => {
        const { studentId } = req.params;
        const user = req.user as any;
        
        if (!user || !user.schoolId) {
            return res.status(httpStatus.FORBIDDEN).json({ message: 'Access denied' });
        }

        try {
            const actualStudentId = await this.resolveStudentAdmissionId(user.schoolId, studentId);

            // 1. Get the max serial number for each document type across the entire school
            const schoolLogs = await DocumentGenerationLog.findAll({
                attributes: [
                    'document_type',
                    [sequelize.fn('MAX', sequelize.col('serial_number')), 'max_serial']
                ],
                where: { school_id: user.schoolId },
                group: ['document_type']
            });

            const schoolNextSerials = schoolLogs.reduce((acc: any, log: any) => {
                acc[log.document_type] = parseInt(log.get('max_serial'), 10) + 1;
                return acc;
            }, {});

            // 2. Get the specific student's document stats (checking resolved UUID and initial studentId)
            const targetStudentIds = Array.from(new Set([actualStudentId, studentId].filter(Boolean)));
            const logs = await DocumentGenerationLog.findAll({
                attributes: [
                    'document_type', 
                    [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
                    [sequelize.fn('MAX', sequelize.col('serial_number')), 'latest_serial']
                ],
                where: {
                    school_id: user.schoolId,
                    student_id: { [Op.in]: targetStudentIds }
                },
                group: ['document_type']
            });

            // 3. Initialize stats for all supported document types
            const docTypes = ['bonafide', 'leaving', 'idcard', 'idcard_teacher', 'attendance', 'general_register', 'admission_form'];
            const stats: any = {};
            for (const docType of docTypes) {
                stats[docType] = {
                    count: 0,
                    latest_serial: 0,
                    next_serial: schoolNextSerials[docType] || 1
                };
            }

            // 4. Override with specific student stats if they exist
            for (const log of logs) {
                const docType = log.document_type;
                if (stats[docType]) {
                    stats[docType].count = parseInt(log.get('count') as string, 10);
                    stats[docType].latest_serial = parseInt(log.get('latest_serial') as string, 10);
                }
            }

            return res.status(httpStatus.OK).json(stats);
        } catch (error) {
            console.error('getStudentDocumentStats error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Failed to fetch document stats' });
        }
    };

    public logDocumentGeneration = async (req: Request, res: Response) => {
        const { studentId } = req.params;
        const { documentType } = req.body;
        const user = req.user as any;
        
        if (!user || !user.schoolId) {
            return res.status(httpStatus.FORBIDDEN).json({ message: 'Access denied' });
        }

        try {
            const result = await sequelize.transaction(async (t) => {
                const school = await SchoolMaster.findByPk(user.schoolId, { transaction: t });
                if (!school) {
                    throw new Error('School not found');
                }

                // Resolve student admission ID cleanly
                const actualStudentId = await this.resolveStudentAdmissionId(user.schoolId, studentId, t);

                // Check limits
                const limits = school.document_generation_limits || {};
                const limitForType = limits[documentType];
                
                if (limitForType !== undefined && limitForType !== null) {
                    const targetStudentIds = Array.from(new Set([actualStudentId, studentId].filter(Boolean)));
                    const existingCount = await DocumentGenerationLog.count({
                        where: {
                            school_id: user.schoolId,
                            document_type: documentType,
                            student_id: { [Op.in]: targetStudentIds }
                        },
                        transaction: t
                    });

                    if (existingCount >= limitForType) {
                        throw new Error('LIMIT_EXCEEDED');
                    }
                }

                // Check if this student already has a serial number for this document type
                const targetStudentIdsForSerial = Array.from(new Set([actualStudentId, studentId].filter(Boolean)));
                const existingStudentLog = await DocumentGenerationLog.findOne({
                    where: {
                        school_id: user.schoolId,
                        document_type: documentType,
                        student_id: { [Op.in]: targetStudentIdsForSerial }
                    },
                    order: [['serial_number', 'DESC']],
                    transaction: t
                });

                let serialToUse: number;

                if (existingStudentLog) {
                    // Student already has a serial for this doc type — reuse it
                    serialToUse = existingStudentLog.serial_number;
                } else {
                    // First time for this student — assign next school-wide serial
                    const maxSerialRecord = await DocumentGenerationLog.findOne({
                        attributes: [[sequelize.fn('MAX', sequelize.col('serial_number')), 'max_serial']],
                        where: { school_id: user.schoolId, document_type: documentType },
                        transaction: t,
                        lock: t.LOCK.UPDATE
                    });

                    serialToUse = 1;
                    if (maxSerialRecord && maxSerialRecord.get('max_serial')) {
                        serialToUse = (maxSerialRecord.get('max_serial') as number) + 1;
                    }
                }

                const newLog = await DocumentGenerationLog.create({
                    school_id: user.schoolId,
                    student_id: actualStudentId,
                    document_type: documentType,
                    serial_number: serialToUse
                }, { transaction: t });

                return newLog;
            });

            return res.status(httpStatus.OK).json({
                message: 'Document generation logged successfully',
                serial_number: result.serial_number
            });

        } catch (error: any) {
            if (error.message === 'LIMIT_EXCEEDED') {
                return res.status(httpStatus.FORBIDDEN).json({ message: 'Generation limit reached for this document type' });
            }
            if (error.message === 'School not found') {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
            }
            console.error('logDocumentGeneration error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Failed to log document generation' });
        }
    };
    public updateSchoolSettings = async (req: Request, res: Response) => {
        const user = req.user as any;
        const { document_generation_limits } = req.body;
        
        if (!user || !user.schoolId) {
            return res.status(httpStatus.FORBIDDEN).json({ message: 'Access denied' });
        }

        try {
            const school = await SchoolMaster.findByPk(user.schoolId);
            if (!school) {
                return res.status(httpStatus.NOT_FOUND).json({ message: 'School not found' });
            }

            if (document_generation_limits !== undefined) {
                school.document_generation_limits = document_generation_limits;
                await school.save();
            }

            return res.status(httpStatus.OK).json({ message: 'School settings updated successfully', school });
        } catch (error) {
            console.error('updateSchoolSettings error:', error);
            return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Failed to update school settings' });
        }
    };
}


