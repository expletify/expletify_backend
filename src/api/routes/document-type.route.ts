import express from 'express';
import documentTypeController from '../controllers/document-type.controller';
import { authenticateUser } from '../middlewares';

const router = express.Router();

router.get('/', authenticateUser, documentTypeController.getDocumentTypes);
router.post('/', authenticateUser, documentTypeController.createDocumentType);
router.put('/:id', authenticateUser, documentTypeController.updateDocumentType);
router.delete('/:id', authenticateUser, documentTypeController.deleteDocumentType);

// Fields
router.post('/fields', authenticateUser, documentTypeController.addDocumentField);
router.put('/fields/:id', authenticateUser, documentTypeController.updateDocumentField);
router.delete('/fields/:id', authenticateUser, documentTypeController.deleteDocumentField);

export default router;
