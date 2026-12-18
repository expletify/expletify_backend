import 'reflect-metadata';
import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';
dotenv.config();

import GeminiService from '../services/gemini-service';

async function testGemini() {
    const filePath = process.argv[2];
    const docType = process.argv[3] || 'aadhaar';

    if (!filePath) {
        console.error('Please provide a file path: npx ts-node -r tsconfig-paths/register src/scripts/test-gemini-ocr.ts <path/to/image> [docType]');
        process.exit(1);
    }

    try {
        const buffer = fs.readFileSync(filePath);
        // Simple mime type detection
        const ext = path.extname(filePath).toLowerCase();
        let mimeType = 'image/jpeg';
        if (ext === '.pdf') mimeType = 'application/pdf';
        if (ext === '.png') mimeType = 'image/png';
        if (ext === '.webp') mimeType = 'image/webp';

        console.log(`Processing ${filePath} as ${docType} (${mimeType})...`);
        const result = await GeminiService.processDocument(buffer, mimeType, docType, 'test-script-user');

        console.log('--- Result ---');
        console.log(JSON.stringify(result, null, 2));
    } catch (error) {
        console.error('Error:', error);
    }
}

testGemini();
