
import { injectable } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { uploadSingleMemory, uploadMultipleMemory } from '@api/middlewares/upload.middleware';
import { validationMiddleware } from '@api/middlewares'; 
import { OcrRequestDTO } from '@dtos/request/ocr-request.dto';
import LocalOCRService from '../../services/local-ocr-service';

@injectable()
export class OcrController {
  public router: Router;

  constructor(
  ) {
    this.router = Router();
    this.routes();
  }

  public processSingle = async (req: Request, res: Response): Promise<void> => {
    try {
      const file = req.file;
      if (!file || !file.buffer) {
        res.status(400).json({ message: 'file missing' });
        return;
      }

      // validate body.documentType via validationMiddleware
      const dto = (req.body as any) || {};
      const hint = dto.documentType || 'auto';

      const result = await LocalOCRService.processDocumentBuffer(file.buffer, hint);
      res.json(result);
    } catch (error: any) {
      console.error('OCR process error:', error);
      res.status(500).json({ message: error.message || 'processing failed' });
    }
  };

  public processMultiple = async (req: Request, res: Response): Promise<void> => {
    try {
      const files = (req.files as Express.Multer.File[]) || [];
      if (!files.length) {
        res.status(400).json({ message: 'no files provided' });
        return;
      }

      const hint = ((req.body as any)?.documentType) || 'auto';

      const results = await Promise.all(files.map((f) => LocalOCRService.processDocumentBuffer(f.buffer, hint)));
      res.json(results);
    } catch (error: any) {
      console.error('OCR batch error:', error);
      res.status(500).json({ message: error.message || 'batch processing failed' });
    }
  };

  private routes() {
    // single: use multer middleware inline when mounting route
    this.router.post('/process', uploadSingleMemory, validationMiddleware(OcrRequestDTO), this.processSingle);
    this.router.post('/process/batch', uploadMultipleMemory, validationMiddleware(OcrRequestDTO), this.processMultiple);
  }
}

export default new OcrController();
