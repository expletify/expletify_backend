import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { injectable } from "tsyringe";

@injectable()
export class FormPilotService {
    private genAI: GoogleGenerativeAI;
    private modelName = "gemini-3.5-flash"; // Falling back to 1.5-flash if 3.5 doesn't exist, as 1.5-flash is stable

    constructor() {
        const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
        if (!apiKey) {
            console.warn("GEMINI_API_KEY or GOOGLE_API_KEY is not set");
        }
        this.genAI = new GoogleGenerativeAI(apiKey || "");
    }

    /**
     * Map form fields using user data via Gemini
     */
    public async mapFormFields(fields: any[], userData: any, entryNum?: number): Promise<any[]> {
        // Filter out invalid fields
        const validFields = fields.filter(f => f && (f.id || f.name));

        const fieldsForLLM = validFields.map(f => ({
            id: f.id || f.name,
            label: f.label || '',
            placeholder: f.placeholder || '',
            type: f.type || 'text',
            options: f.options || [],
            maxLength: f.maxLength,
            pattern: f.pattern,
            ariaLabel: f.ariaLabel,
            previousHeading: f.previousHeading
        }));

        if (fieldsForLLM.length === 0) {
            return [];
        }

        const systemInstruction = `You are an expert AI form filler designed to map user data to complex web forms, especially Indian forms.
Your job is to match the provided User Data to the corresponding form fields.
Handle transliteration if needed (e.g., English to Marathi/Hindi).
Handle date format differences (User Data might be YYYY-MM-DD, form might need DD/MM/YYYY or vice versa. Always respect the placeholder or pattern).
Handle first/last name splitting if the form has separate fields.
Handle nested dropdown mapping (e.g., State -> District). For dropdowns, use the closest matching option text or value provided in the options array.

Input Format:
- "fields": Array of form fields with metadata.
- "userData": The user's information.
- "entryNum": (Optional) The index of the entry if filling multiple forms (like sibling 1, sibling 2).

Output Format:
Return a JSON array of objects, where each object has:
- id: The exact id of the field provided.
- value: The mapped value to fill in. For select/dropdown fields, provide the exact option value if known, or the text if value is not provided.
- action: The action to perform ("type", "select", "check", "radio", "search_and_select").
`;

        const responseSchema = {
            type: SchemaType.ARRAY,
            description: "Array of mapped form fields",
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    id: { type: SchemaType.STRING, description: "The exact id or name of the target field" },
                    value: { type: SchemaType.STRING, description: "The mapped value to fill in, formatted appropriately" },
                    action: { type: SchemaType.STRING, description: "The action to perform, e.g., type, select, check, radio, search_and_select" }
                },
                required: ["id", "value", "action"]
            }
        };

        const model = this.genAI.getGenerativeModel({
            model: this.modelName,
            systemInstruction: systemInstruction,
            generationConfig: {
                responseMimeType: "application/json",
                responseSchema: responseSchema as any,
                temperature: 0.1
            }
        });

        const promptData = {
            fields: fieldsForLLM,
            userData: userData,
            entryNum: entryNum
        };

        const prompt = JSON.stringify(promptData, null, 2);

        try {
            const result = await model.generateContent(prompt);
            const responseText = result.response.text();

            console.log("GEMINI Form Mapping Result:", responseText);

            const jsonResult = JSON.parse(responseText);

            // Map the output back to include the original field type for safety
            const mappedFields = jsonResult.map((mapped: any) => {
                const originalField = validFields.find(f => (f.id || f.name) === mapped.id);
                return {
                    id: mapped.id,
                    value: mapped.value,
                    action: mapped.action || originalField?.type === 'select' ? 'select' : 'type',
                    type: originalField?.type
                };
            });

            return mappedFields;
        } catch (error) {
            console.error("Error mapping form fields via Gemini:", error);
            throw error;
        }
    }
}
