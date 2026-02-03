import { Router } from 'express';
import * as inscriptionsController from '../controllers/inscriptionsController';

const router = Router();

router.get('/', inscriptionsController.getAllInscriptions);
router.get('/:id', inscriptionsController.getInscriptionById);
router.post('/', inscriptionsController.createInscription);
router.put('/:id', inscriptionsController.updateInscription);
router.delete('/:id', inscriptionsController.deleteInscription);

export default router;
