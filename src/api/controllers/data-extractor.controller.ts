import { injectable, container } from 'tsyringe';
import { Request, Response, Router } from 'express';
import multer from 'multer';
import { uploadMultipleMemory } from '@api/middlewares/upload.middleware';
import { DataExtractorService } from '../../services/data-extractor.service';

const uploadOldStudentMemory = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 15 * 1024 * 1024 },
}).fields([
    { name: 'aadhaar_front', maxCount: 1 },
    { name: 'aadhaar_back', maxCount: 1 },
    { name: 'admission_form', maxCount: 1 }
]);

@injectable()
export class DataExtractorController {
    public router: Router;
    private dataExtractorService: DataExtractorService;

    constructor() {
        this.router = Router();
        this.dataExtractorService = container.resolve(DataExtractorService);
        this.routes();
    }

    public process = async (req: Request, res: Response): Promise<void> => {
        try {
            const files = (req.files as Express.Multer.File[]) || [];
            // Handle single file as well if multer was configured for single
            if (!files.length && (req as any).file) {
                files.push((req as any).file);
            }

            if (!files.length) {
                res.status(400).json({ message: 'no files provided' });
                return;
            }

            const docType = req.body.docType || 'auto';
            const results: any[] = [];

            for (const file of files) {
                const result = await this.dataExtractorService.extractData(file.buffer, file.mimetype, docType);
                console.log("result", result);
                results.push(result);
            }

            // Return array of results. Frontend service handles merging.
            res.json(results);
        } catch (error: any) {
            console.error('Data extraction error:', error);
            const status = (error as any).statusCode || 500;
            res.status(status).json({ message: error.message || 'processing failed' });
        }
    };

    public processOldStudent = async (req: Request, res: Response): Promise<void> => {
        try {
            const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
            
            const aadhaarFront = files?.['aadhaar_front']?.[0];
            const aadhaarBack = files?.['aadhaar_back']?.[0];
            const admissionForm = files?.['admission_form']?.[0];

            if (!aadhaarFront || !admissionForm) {
                res.status(400).json({ message: 'Both aadhaar_front and admission_form files are required' });
                return;
            }

            const result = await this.dataExtractorService.extractOldStudentDocs(
                { buffer: aadhaarFront.buffer, mimeType: aadhaarFront.mimetype },
                aadhaarBack ? { buffer: aadhaarBack.buffer, mimeType: aadhaarBack.mimetype } : undefined,
                { buffer: admissionForm.buffer, mimeType: admissionForm.mimetype }
            );

            res.json(result);
        } catch (error: any) {
            console.error('Old student data extraction error:', error);
            const status = (error as any).statusCode || 500;
            res.status(status).json({ message: error.message || 'processing failed' });
        }
    };

    private routes() {
        this.router.post('/process', uploadMultipleMemory, this.process);
        this.router.post('/process-old-student', uploadOldStudentMemory, this.processOldStudent);
    }
}

export default DataExtractorController;
