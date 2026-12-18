import { GoogleGenerativeAI, GenerativeModel, SchemaType } from "@google/generative-ai";
import { DocumentOCRResultDTO, FieldWithConfidence } from "../dtos/response";
import { bufferToBase64 } from "../utils/file/file.util";
import { COMMON_SYSTEM_INSTRUCTION } from "../config/gemini-generation-config";
import { DocumentScanService } from "./document-scan.service";
import { SchemaManagerService } from "./schema-manager.service";
import { container } from "tsyringe";
import { LimitExceededError } from "../utils";
import { ApiError } from '@types';
// import { UserContext } from "../utils/context";
import httpStatus from 'http-status';

export class GeminiService {
    private static instance: GeminiService;
    private genAI: GoogleGenerativeAI;

    private _documentScanService: DocumentScanService;
    private _schemaManagerService: SchemaManagerService;

    private constructor() {
        const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
        if (!apiKey) {
            console.warn("GEMINI_API_KEY or GOOGLE_API_KEY is not set");
        }
        this.genAI = new GoogleGenerativeAI(apiKey || "");
        this._documentScanService = container.resolve(DocumentScanService);
        this._schemaManagerService = container.resolve(SchemaManagerService);
    }

    public static getInstance(): GeminiService {
        if (!this.instance) {
            this.instance = new GeminiService();
        }
        return this.instance;
    }

    /**
     * Process a document using Google Gemini
     * @param buffer File buffer
     * @param mimeType Mime type of the file (e.g., 'image/jpeg', 'application/pdf')
     * @param docType Document type (aadhaar, pan, voter, etc.)
     */

    // ... imports

    public async processDocument(buffer: Buffer, mimeType: string, docType: string, userId: string, documentMetadata?: Record<string, any>): Promise<DocumentOCRResultDTO> {
        const start = Date.now();

        if (!userId) {
            throw new Error("User ID is required for processing");
        }

        try {
            // Check Limit User Scan Limit
            const canScan = await this._documentScanService.checkScanLimit(userId);
            if (!canScan) {
                await this._documentScanService.recordScan(userId, docType, 'FAILED', { reason: 'Limit Exceeded' });
                throw new LimitExceededError('Document scan limit exceeded for your subscription.');
            }

            // 1. Fetch Schema and Config from DB based on docType
            const docTypeConfig = await this._schemaManagerService.getDocumentTypeByKey(docType);

            if (!docTypeConfig) {
                throw new Error(`Document configuration not found for type: ${docType}`);
            }

            // Construct Gemini Schema dynamically
            const schemaProperties: any = {};
            const requiredFields: string[] = [];

            if (docTypeConfig.fields) {
                for (const field of docTypeConfig.fields) {
                    schemaProperties[field.field_key] = {
                        type: field.data_type === 'NUMBER' ? SchemaType.NUMBER : SchemaType.STRING,
                        nullable: true,
                    };
                    if (field.is_required) {
                        requiredFields.push(field.field_key);
                    }
                }
            }

            const dynamicSchema = {
                description: docTypeConfig.description || `${docTypeConfig.name} Extraction`,
                type: SchemaType.OBJECT,
                properties: schemaProperties,
                required: requiredFields.length > 0 ? requiredFields : undefined
            };

            // 2. Initialize Model with specific config
            const modelName = docTypeConfig.model_name || "gemini-2.0-flash";
            console.log("MODEL NAME", modelName);

            const systemInstruction = docTypeConfig.system_instruction
                ? COMMON_SYSTEM_INSTRUCTION + "\n" + docTypeConfig.system_instruction
                : COMMON_SYSTEM_INSTRUCTION + `\nFocus on extracting data for: ${docTypeConfig.name}`;

            const model = this.genAI.getGenerativeModel({
                model: modelName,
                systemInstruction: systemInstruction,
                generationConfig: {
                    responseMimeType: "application/json",
                    responseSchema: dynamicSchema as any,
                }
            });

            // 3. Prepare Input
            const base64Data = buffer.toString("base64");
            const imagePart = {
                inlineData: {
                    data: base64Data,
                    mimeType: mimeType
                }
            };

            // 4. Generate Content
            let prompt = `Extract the following fields from this ${docTypeConfig.name} document: ${Object.keys(schemaProperties).join(", ")}.`;

            // Append document metadata to prompt if provided
            if (documentMetadata && Object.keys(documentMetadata).length > 0) {
                prompt += `\n\nAdditional context/metadata provided by the user:\n${JSON.stringify(documentMetadata, null, 2)}\nUse this metadata to improve extraction accuracy where relevant.`;
            }
            const result = await model.generateContent([prompt, imagePart]);
            const response = result.response;
            const text = response.text();

            console.log(`GEMINI FULL RESPONSE ${docType}:`, response);
            console.log('---------------------------------------------------------');
            console.log(`GEMINI TEXT RESPONSE ${docType}:`, text);
            console.log('---------------------------------------------------------');

            const jsonResult = JSON.parse(text);
            const extractedFields: Record<string, any> = {};

            for (const [key, val] of Object.entries(jsonResult)) {
                extractedFields[key] = val;
            }

            await this._documentScanService.recordScan(userId, docType, 'SUCCESS', { processingTimeMs: Date.now() - start });

            return {
                documentType: docType,
                //rawText: text,
                extractedFields: extractedFields,
                //processingTimeMs: Date.now() - start
            };

        } catch (error: any) {
            if (error instanceof LimitExceededError) {
                throw error;
            }
            console.error("Gemini Processing Error:", error);
            return {
                documentType: docType,
                rawText: "",
                extractedFields: {},
                confidence: 0,
                processingTimeMs: Date.now() - start
            };
        }
    }
}

export default GeminiService.getInstance();
