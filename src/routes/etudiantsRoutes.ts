import { Router } from 'express';
import * as etudiantsController from '../controllers/etudiantsController';

const router = Router();

router.get('/', etudiantsController.getAllEtudiants);
router.get('/:id', etudiantsController.getEtudiantById);
router.post('/', etudiantsController.createEtudiant);
router.put('/:id', etudiantsController.updateEtudiant);
router.delete('/:id', etudiantsController.deleteEtudiant);

export default router;
