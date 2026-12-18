import { injectable } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { uploadSingleMemory, uploadMultipleMemory } from '@api/middlewares/upload.middleware';
import { authenticateUser } from '@api/middlewares';
import GeminiService from '../../services/gemini-service';
import { SchemaManagerService } from '../../services/schema-manager.service';
import { DocumentScanService } from '../../services/document-scan.service';
import { container } from 'tsyringe';

/** Maximum number of concurrent Gemini API calls per batch */
const CONCURRENCY_LIMIT = 5;

@injectable()
export class GeminiController {
    public router: Router;

    constructor() {
        this.router = Router();
        this.routes();
    }

    public processSingle = async (req: Request, res: Response): Promise<void> => {
        try {
            console.log('--- Gemini Process Single Request ---');
            console.log('Headers:', req.headers);
            console.log('Body:', req.body);
            console.log('File:', req.file ? {
                originalname: req.file.originalname,
                mimetype: req.file.mimetype,
                size: req.file.size
            } : 'MISSING');

            const file = req.file;
            if (!file || !file.buffer) {
                console.error('Error: File or buffer missing');
                res.status(400).json({ message: 'file missing' });
                return;
            }

            // validate body.documentType via validationMiddleware
            const dto = (req.body as any) || {};
            const hint = dto.documentType || 'auto';
            const mimeType = file.mimetype;

            const user = req.user as any;
            if (!user || !user.id) {
                res.status(401).json({ message: 'User not authenticated' });
                return;
            }

            const result = await GeminiService.processDocument(file.buffer, mimeType, hint, user.id);
            res.json(result);
        } catch (error: any) {
            console.error('Gemini process error:', error);
            const status = error.statusCode || 500;
            res.status(status).json({ message: error.message || 'processing failed' });
        }
    };

    public processMultiple = async (req: Request, res: Response): Promise<void> => {
        try {
            const batchStartTime = Date.now();
            const files = (req.files as Express.Multer.File[]) || [];
            if (!files.length) {
                res.status(400).json({ message: 'no files provided' });
                return;
            }

            const schemaManager = container.resolve(SchemaManagerService);
            const documentScanService = container.resolve(DocumentScanService);
            const user = req.user as any;
            if (!user || !user.id) {
                res.status(401).json({ message: 'User not authenticated' });
                return;
            }

            // ── Pre-validate scan limit for the entire batch ──
            // Check remaining quota upfront to avoid race conditions during parallel processing
            const remainingScans = await documentScanService.getRemainingScans(user.id);
            if (remainingScans < files.length) {
                res.status(429).json({
                    message: `Document scan limit exceeded. You have ${remainingScans} scan(s) remaining but attempted to process ${files.length} document(s).`,
                });
                return;
            }

            // Expect { formId: "...", fileTypes: '{"file1": "type1"}', documentMetadata: '{"key": "value"}' }
            const { formId, fileTypes, documentMetadata } = req.body;
            let fileTypeMap: Record<string, string> = {};
            let docMetadata: Record<string, any> = {};

            try {
                fileTypeMap = typeof fileTypes === 'string' ? JSON.parse(fileTypes) : (fileTypes || {});
            } catch (e) {
                console.error("Failed to parse fileTypes JSON", e);
            }

            try {
                docMetadata = typeof documentMetadata === 'string' ? JSON.parse(documentMetadata) : (documentMetadata || {});
            } catch (e) {
                console.error("Failed to parse documentMetadata JSON", e);
            }

            // Also support legacy array format if needed or ignore it. 
            // The requirement is specific about form based now.

            console.log(`[Batch] Starting parallel extraction of ${files.length} document(s) (concurrency: ${CONCURRENCY_LIMIT})`);

            // ── 1. Build extraction tasks (each promise self-catches, never rejects) ──
            const buildExtractionTask = (file: Express.Multer.File) => {
                const docType = fileTypeMap[file.originalname] || 'auto';
                return GeminiService.processDocument(file.buffer, file.mimetype, docType, user.id, docMetadata)
                    .then((result) => ({
                        fileName: file.originalname,
                        type: docType,
                        status: 'success' as const,
                        data: result.extractedFields,
                    }))
                    .catch((error: any) => ({
                        fileName: file.originalname,
                        type: docType,
                        status: 'failed' as const,
                        data: null as Record<string, any> | null,
                        error: error.message,
                    }));
            };

            // ── 2. Execute in chunks of CONCURRENCY_LIMIT for rate-limit safety ──
            const allResults: Array<{
                fileName: string;
                type: string;
                status: 'success' | 'failed';
                data: Record<string, any> | null;
                error?: string;
            }> = [];

            for (let i = 0; i < files.length; i += CONCURRENCY_LIMIT) {
                const chunk = files.slice(i, i + CONCURRENCY_LIMIT);
                const chunkIndex = Math.floor(i / CONCURRENCY_LIMIT) + 1;
                const totalChunks = Math.ceil(files.length / CONCURRENCY_LIMIT);

                console.log(`[Batch] Processing chunk ${chunkIndex}/${totalChunks} (${chunk.length} documents)`);

                const chunkResults = await Promise.all(chunk.map(buildExtractionTask));
                allResults.push(...chunkResults);
            }

            const extractionTimeMs = Date.now() - batchStartTime;
            console.log(`[Batch] All ${files.length} document(s) extracted in ${extractionTimeMs}ms (parallel)`);

            // ── 3. Aggregate results (same non-null merge logic as before) ──
            const processedDocuments: any[] = [];
            let aggregatedData: any = {};

            for (const result of allResults) {
                processedDocuments.push(result);

                if (result.status === 'success' && result.data) {
                    for (const [key, value] of Object.entries(result.data)) {
                        if (value !== null && value !== undefined && value !== '') {
                            aggregatedData[key] = value;
                        }
                    }
                }
            }

            // 2. Map to Form Fields if formId provided
            let formFillInstructions: any[] = [];
            if (formId) {
                const formDetails = await schemaManager.getFormDetails(formId);
                if (formDetails) {
                    for (const page of formDetails.pages) {
                        for (const field of page.fields) {
                            if (field.mapped_document_field) {
                                const docKey = field.mapped_document_field.field_key;
                                const value = aggregatedData[docKey];
                                if (value !== undefined) {
                                    formFillInstructions.push({
                                        fieldId: field.ui_selector_id,
                                        value: value,
                                        fieldType: field.field_type,
                                        pageNumber: page.page_number,
                                        fieldOptions: field.field_options || null,
                                        datePattern: field.date_pattern || null
                                    });
                                }
                            } else if (field.manual_field_key) {
                                // Handle Manual Field
                                const manualValue = (req.body.manualData ? JSON.parse(req.body.manualData) : {})[field.manual_field_key];
                                if (manualValue) {
                                    formFillInstructions.push({
                                        fieldId: field.ui_selector_id,
                                        value: manualValue,
                                        fieldType: field.field_type,
                                        pageNumber: page.page_number,
                                        fieldOptions: field.field_options || null,
                                        datePattern: field.date_pattern || null
                                    });
                                }
                            }
                        }
                    }
                }
            }

            const response = {
                formId,
                processedDocuments,
                extractedFields: aggregatedData,
                formFillInstructions
            };
            console.log(response);
            res.json(response);
        } catch (error: any) {
            console.error('Gemini batch error:', error);
            const status = error.statusCode || 500;
            res.status(status).json({ message: error.message || 'batch processing failed' });
        }
    };

    private routes() {
        this.router.post('/process', authenticateUser, uploadSingleMemory, this.processSingle);
        this.router.post('/process/batch', authenticateUser, uploadMultipleMemory, this.processMultiple);
    }
}

export default GeminiController;
