import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { DocumentOCRResultDTO } from "../dtos/response";
import { COMMON_SYSTEM_INSTRUCTION } from "../config/gemini-generation-config";
import { SchemaManagerService } from "./schema-manager.service";
import { container, injectable } from "tsyringe";

@injectable()
export class DataExtractorService {
    private genAI: GoogleGenerativeAI;
    private _schemaManagerService: SchemaManagerService;

    constructor() {
        const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
        if (!apiKey) {
            console.warn("GEMINI_API_KEY or GOOGLE_API_KEY is not set");
        }
        this.genAI = new GoogleGenerativeAI(apiKey || "");
        this._schemaManagerService = container.resolve(SchemaManagerService);
    }

    /**
     * Process a document using Google Gemini (Public extraction)
     * @param buffer File buffer
     * @param mimeType Mime type of the file
     * @param docType Document type (aadhaar, pan, voter, etc.)
     */
    public async extractData(buffer: Buffer, mimeType: string, docType: string): Promise<DocumentOCRResultDTO> {
        const start = Date.now();

        try {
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
            const prompt = `Extract the following fields from this ${docTypeConfig.name} document: ${Object.keys(schemaProperties).join(", ")}.`;
            const result = await model.generateContent([prompt, imagePart]);
            const response = result.response;
            const text = response.text();

            const jsonResult = JSON.parse(text);
            const extractedFields: Record<string, any> = {};

            for (const [key, val] of Object.entries(jsonResult)) {
                extractedFields[key] = val;
            }

            return {
                documentType: docType,
                extractedFields: extractedFields,
            };

        } catch (error: any) {
            console.error("Data Extraction Error:", error);
            return {
                documentType: docType,
                rawText: "",
                extractedFields: {},
                confidence: 0,
                processingTimeMs: Date.now() - start
            };
        }
    }

    /**
     * Brand new method: Dynamic database-driven extraction for a specific document type.
     * Fetches definition entirely from DB without any hardcoding, keeping existing extractData untouched.
     */
    public async extractDataForDocType(buffer: Buffer, mimeType: string, docType: string): Promise<Record<string, any>> {
        try {
            const docTypeConfig = await this._schemaManagerService.getDocumentTypeByKey(docType);
            if (!docTypeConfig) {
                throw new Error(`Document configuration not found for type: ${docType}`);
            }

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

            const modelName = docTypeConfig.model_name || "gemini-2.0-flash";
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

            const base64Data = buffer.toString("base64");
            const imagePart = {
                inlineData: {
                    data: base64Data,
                    mimeType: mimeType
                }
            };

            const prompt = `Extract the following fields from this document: ${Object.keys(schemaProperties).join(", ")}.`;
            const result = await model.generateContent([prompt, imagePart]);
            const response = result.response;
            const text = response.text();

            return JSON.parse(text) || {};
        } catch (error) {
            console.error(`Error in extractDataForDocType for ${docType}:`, error);
            return {};
        }
    }

    /**
     * Brand new method: Extracts data from Aadhaar and physical Admission Form separately
     * without modifying any existing methods and without any hardcoded details.
     */
    public async extractOldStudentDocs(
        aadhaarFront: { buffer: Buffer, mimeType: string },
        aadhaarBack: { buffer: Buffer, mimeType: string } | undefined,
        admissionForm: { buffer: Buffer, mimeType: string }
    ): Promise<any> {
        let aadhaarResult: any = {};
        try {
            // Process Aadhaar Front dynamically from DB config
            const frontRes = await this.extractDataForDocType(aadhaarFront.buffer, aadhaarFront.mimeType, 'aadhar_marathi');
            aadhaarResult = { ...frontRes };

            // Process Aadhaar Back if present dynamically from DB config
            if (aadhaarBack) {
                const backRes = await this.extractDataForDocType(aadhaarBack.buffer, aadhaarBack.mimeType, 'aadhar_marathi');
                Object.keys(backRes || {}).forEach((k) => {
                    if (backRes[k] && !aadhaarResult[k]) {
                        aadhaarResult[k] = backRes[k];
                    }
                });
            }
        } catch (err) {
            console.error("Aadhaar extraction failed in old student flow:", err);
        }

        let admissionFormResult: any = {};
        try {
            // Process physical Admission Form dynamically from DB config
            const formRes = await this.extractDataForDocType(admissionForm.buffer, admissionForm.mimeType, 'admission_form');
            admissionFormResult = { ...formRes };
        } catch (err) {
            console.error("Admission Form extraction failed in old student flow:", err);
        }
        console.log("admissionFormResult:", admissionFormResult);
        console.log("aadhaarResult:", aadhaarResult);
        return {
            aadhaar: aadhaarResult,
            admission_form: admissionFormResult
        };
    }
}
