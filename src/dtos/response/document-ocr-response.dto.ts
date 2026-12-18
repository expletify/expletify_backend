
export interface FieldWithConfidence {
  value: string;
  confidence: number;
  validation?: { isValid: boolean; issues: string[]; score: number };
}

class DocumentOCRResultDTO {
  documentType: string;
  rawText?: string;
  extractedFields: Record<string, FieldWithConfidence | string | number | boolean>;
  confidence?: number;
  processingTimeMs?: number;
  qualityScore?: number;
}

export { DocumentOCRResultDTO };
