import DocumentAIOCRService from './document-ocr-service';

export class LocalOCRService {
  static getInstance() {
    return DocumentAIOCRService;
  }

  async processDocumentBuffer(buffer: Buffer, hint?: string) {
    return DocumentAIOCRService.processBuffer(buffer, hint);
  }
}

export default new LocalOCRService();
