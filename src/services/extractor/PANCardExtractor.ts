// Enhanced PAN card extractor with contextual name parsing and robust PAN/DOB extraction
// Extracts: PAN number, Name, Father's Name, DOB

import { formatNameForDisplay } from '../../utils/validation/inputNormalization';

export interface PANExtractionResult {
  pan?: string;
  name?: string;
  fathersName?: string;
  dob?: string;
  confidence: number;
  extractedFields: Record<string, unknown>;
}

export class PANCardExtractor {
  private static readonly HEADER_BLACKLIST = [
    'INCOME TAX DEPARTMENT',
    'GOVT OF INDIA',
    'GOVERNMENT OF INDIA',
    'PERMANENT ACCOUNT NUMBER',
    'PERMANENT ACCOUNT',
    'INCOME TAX',
    'TAX DEPARTMENT',
    'DEPARTMENT',
    'CARD',
    'भारत सरकार',
    'आयकर विभाग',
  ];

  /**
   * Extracts structured PAN card data from OCR text
   */
  static extractFromPANCard(ocrText: string): PANExtractionResult {
    const result: PANExtractionResult = {
      confidence: 0,
      extractedFields: {}
    };

    if (!ocrText || ocrText.trim().length === 0) return result;

    const cleanText = ocrText.replace(/\s+/g, ' ').trim().toUpperCase();
    const lines = ocrText
      .split('\n')
      .map(l => l.trim().toUpperCase())
      .filter(l => l.length > 0);

    console.log('📄 PAN - Lines detected:', lines);

    // 1️⃣ PAN Number
    const pan = this.extractPANNumber(cleanText);
    if (pan) {
      result.pan = pan;
      result.extractedFields.pan = pan;
      result.confidence += 30;
      console.log('✅ PAN:', pan);
    }

    // 2️⃣ Date of Birth
    const dob = this.extractDOB(cleanText);
    if (dob) {
      result.dob = dob;
      result.extractedFields.dob = dob;
      result.extractedFields.dateOfBirth = dob;
      result.confidence += 25;
      console.log('✅ DOB:', dob);
    }

    // 3️⃣ Name and Father's Name
    const { name, fathersName } = this.extractNames(lines, pan, dob);
    if (name) {
      result.name = name;
      result.extractedFields.name = name;
      result.extractedFields.fullName = name;
      result.confidence += 25;
      console.log('✅ Name:', name);
    }
    if (fathersName) {
      result.fathersName = fathersName;
      result.extractedFields.fathersName = fathersName;
      result.extractedFields.fathers_name = fathersName;
      result.confidence += 20;
      console.log('✅ Father’s Name:', fathersName);
    }

    console.log('📊 PAN extraction complete - Confidence:', result.confidence + '%');
    return result;
  }

  /** Extracts PAN number */
  private static extractPANNumber(text: string): string | null {
    const pattern = /\b([A-Z]{5}\s?[0-9]{4}\s?[A-Z])\b/;
    const match = text.match(pattern);
    if (match) return match[1].replace(/\s+/g, '').toUpperCase();
    return null;
  }

  /** Extracts DOB in various formats */
  private static extractDOB(text: string): string | null {
    const dobPatterns = [
      /(?:DOB|DATE OF BIRTH|D\.O\.B)[:\s]*([0-3]?\d[\/\-\.][0-1]?\d[\/\-\.](?:19|20)?\d{2})/,
      /\b([0-3]?\d[\/\-\.][0-1]?\d[\/\-\.](?:19|20)?\d{2})\b/
    ];
    for (const pattern of dobPatterns) {
      const match = text.match(pattern);
      if (match) return match[1].replace(/[.\-]/g, '/');
    }
    return null;
  }

  /** Extracts Name and Father's Name */
  private static extractNames(lines: string[], pan?: string | null, dob?: string | null): { name?: string; fathersName?: string } {
    const result: { name?: string; fathersName?: string } = {};

    const candidates = lines.filter(line => {
      if (!/^[A-Z .'-]{3,}$/.test(line)) return false;
      if (this.isHeaderLine(line)) return false;
      if (pan && line.includes(pan)) return false;
      if (dob && line.includes(dob)) return false;
      if (line.includes('SIGNATURE')) return false;
      return true;
    });

    console.log('🧾 Candidate name lines:', candidates);

    // Detect labels like FATHER'S NAME explicitly
    for (const line of candidates) {
      const fatherMatch = line.match(/(?:FATHER|FATHER'S NAME|S\/O|C\/O)[:\s]*([A-Z .'-]{3,})/i);
      if (fatherMatch) {
        result.fathersName = formatNameForDisplay(fatherMatch[1]);
      }
    }

    // Fallback: first 2 alphabetic lines (excluding headers)
    if (!result.name && candidates.length > 0) {
      result.name = formatNameForDisplay(candidates[0]);
    }
    if (!result.fathersName && candidates.length > 1) {
      result.fathersName = formatNameForDisplay(candidates[1]);
    }

    return result;
  }

  /** Excludes header / boilerplate lines */
  private static isHeaderLine(line: string): boolean {
    const upper = line.toUpperCase();
    return this.HEADER_BLACKLIST.some(h => upper.includes(h));
  }
}
