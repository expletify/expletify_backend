// Re-export your existing extractor classes here.
// Ensure file names / exports match your actual files.

export { AadhaarExtractor } from './AadhaarExtractor';
export { PANCardExtractor } from './PANCardExtractor';
export { VoterIDExtractor } from './VoterIDExtractor';
// export other extractors as you have them...

export type SupportedDocType = 'aadhaar' | 'pan' | 'voter' | 'passport' | 'dl' | 'unknown' | 'auto';
