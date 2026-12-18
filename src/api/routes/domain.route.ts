import express from 'express';
import domainController from '../controllers/domain.controller';
import { authenticateUser } from '../middlewares';

const router = express.Router();

router.get('/', authenticateUser, domainController.getDomains);
router.post('/', authenticateUser, domainController.createDomain);
router.put('/:id', authenticateUser, domainController.updateDomain);
router.delete('/:id', authenticateUser, domainController.deleteDomain);
router.get('/forms/:formId', authenticateUser, domainController.getFormDetails);

export default router;
