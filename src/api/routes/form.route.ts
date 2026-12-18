import express from 'express';
import formController from '../controllers/form.controller';
import { authenticateUser } from '../middlewares';

const router = express.Router();

router.get('/', authenticateUser, formController.getForms);
router.post('/', authenticateUser, formController.createForm);
router.put('/:id', authenticateUser, formController.updateForm);
router.delete('/:id', authenticateUser, formController.deleteForm);

// Pages
router.get('/:formId/pages', authenticateUser, formController.getPages);
router.post('/pages', authenticateUser, formController.createPage);
router.put('/pages/:id', authenticateUser, formController.updatePage);
router.delete('/pages/:id', authenticateUser, formController.deletePage);

// Fields
router.get('/pages/:pageId/fields', authenticateUser, formController.getFields);
router.post('/fields', authenticateUser, formController.createField);
router.put('/fields/:id', authenticateUser, formController.updateField);
router.delete('/fields/:id', authenticateUser, formController.deleteField);

// Required Documents
router.get('/:formId/required-documents', authenticateUser, formController.getRequiredDocuments);
router.post('/required-documents', authenticateUser, formController.createRequiredDocument);
router.put('/required-documents/:id', authenticateUser, formController.updateRequiredDocument);
router.delete('/required-documents/:id', authenticateUser, formController.deleteRequiredDocument);

export default router;
