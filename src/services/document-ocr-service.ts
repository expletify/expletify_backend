import fetch from 'node-fetch';
import { bufferToBase64 } from '../utils/file/file.util';
import { AadhaarExtractor, PANCardExtractor, VoterIDExtractor, SupportedDocType } from './extractor';
import { DocumentOCRResultDTO, FieldWithConfidence } from '../dtos/response';

const VISION_API_URL = 'https://vision.googleapis.com/v1/images:annotate';
const API_KEY = process.env.GOOGLE_VISION_API_KEY;

if (!API_KEY) {
  console.warn('GOOGLE_VISION_API_KEY is not set. Vision API calls will fail.');
}

export class DocumentAIOCRService {
  private static instance: DocumentAIOCRService;

  static getInstance(): DocumentAIOCRService {
    if (!this.instance) this.instance = new DocumentAIOCRService();
    return this.instance;
  }

  // Public entry: buffer from multer
  async processBuffer(buffer: Buffer, hintDocumentType: string = 'auto'): Promise<DocumentOCRResultDTO> {
    const start = Date.now();
    const base64 = await bufferToBase64(buffer);

    // call Vision API (DOCUMENT_TEXT_DETECTION)
    const { text, confidence: ocrConfidence, detectedLanguage } = await this.callVisionAPI(base64);

    console.log("ocr Result:"+text);

    // determine doc type (hint overrides auto)
    const docType = hintDocumentType && hintDocumentType !== 'auto' ? hintDocumentType : this.detectDocumentType(text);

    // run extractor(s)
    const extractorResult = this.runExtractor(docType as SupportedDocType, text);

    // normalize extracted fields
    const normalized: Record<string, FieldWithConfidence | string | number | boolean> = {};
    if (extractorResult?.extractedFields) {
      Object.entries(extractorResult.extractedFields).forEach(([k, v]) => {
        // If extractor returns structured object with value/confidence, keep it
        if (v && typeof v === 'object' && 'value' in (v as any) && 'confidence' in (v as any)) {
          normalized[k] = v as FieldWithConfidence;
        } else {
          normalized[k] = { value: String(v ?? ''), confidence: extractorResult.confidence ?? 60 } as FieldWithConfidence;
        }
      });
    }

    // compute overall confidence
    const fieldConfidences = Object.values(normalized)
      .map((f) => (typeof f === 'object' && 'confidence' in f ? (f as FieldWithConfidence).confidence : 60))
      .map((n) => Number(n));

    const avgFieldConfidence = fieldConfidences.length ? fieldConfidences.reduce((a, b) => a + b, 0) / fieldConfidences.length : 0;
    const overallConfidence = Math.round(Math.max(0, Math.min(100, ((ocrConfidence ?? 80) * 0.5) + (avgFieldConfidence * 0.5))));

    const result: DocumentOCRResultDTO = {
      documentType: docType || 'unknown',
      rawText: text,
      extractedFields: normalized,
      confidence: overallConfidence,
      processingTimeMs: Date.now() - start,
      qualityScore: undefined
    };

    return result;
  }

  private async callVisionAPI(base64: string): Promise<{ text: string; confidence?: number; detectedLanguage?: string }> {
    if (!API_KEY) {
      throw new Error('Vision API key missing');
    }

    const body = {
      requests: [
        {
          image: { content: base64 },
          features: [{ type: 'DOCUMENT_TEXT_DETECTION' }],
          imageContext: { languageHints: ['en', 'hi'] }
        }
      ]
    };

    const res = await fetch(`${VISION_API_URL}?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`Vision API error: ${res.status} ${res.statusText} - ${txt}`);
    }

    const json = await res.json();
    const annotation = json.responses?.[0] || {};
    const text = annotation?.fullTextAnnotation?.text || annotation?.textAnnotations?.[0]?.description || '';
    const confidence = annotation?.textAnnotations?.[0]?.score ?? annotation?.fullTextAnnotation?.pages?.[0]?.confidence ?? undefined;
    const detectedLanguage = annotation?.detectedLanguages?.[0]?.languageCode || undefined;

    return { text, confidence, detectedLanguage };
  }

  private detectDocumentType(text: string): SupportedDocType {
    const t = (text || '').toUpperCase();
    if (/\b\d{4}\s?\d{4}\s?\d{4}\b/.test(t) || /AADHAAR|UIDAI/.test(t)) return 'aadhaar';
    if (/\b[A-Z]{5}\d{4}[A-Z]\b/.test(t) || /INCOME TAX|PAN/.test(t)) return 'pan';
    if (/ELECTION|EPIC|VOTER/.test(t)) return 'voter';
    if (/PASSPORT|REPUBLIC OF INDIA|PASSPORT NO/.test(t)) return 'passport';
    if (/DRIVING LICENSE|DRIVING LICENCE|DL NO/.test(t)) return 'dl';
    return 'unknown';
  }

  private runExtractor(docType: SupportedDocType, text: string) {
    try {
      switch (docType) {
        case 'aadhaar':
          return (AadhaarExtractor as any).extractFromAadhaarCard(text);
        case 'pan':
          return (PANCardExtractor as any).extractFromPANCard(text);
        case 'voter':
          return (VoterIDExtractor as any).extractFromVoterID(text);
        default:
          // fallback: run all and pick best confidence
          { const candidates = [
            (AadhaarExtractor as any).extractFromAadhaarCard(text),
            (PANCardExtractor as any).extractFromPANCard(text),
            (VoterIDExtractor as any).extractFromVoterID(text)
          ];
          return candidates.sort((a, b) => (b.confidence || 0) - (a.confidence || 0))[0]; }
      }
    } catch (err) {
      // If extractor throws, return empty shape
      return { extractedFields: {}, confidence: 0 };
    }
  }
}

export default DocumentAIOCRService.getInstance();
