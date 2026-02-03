import { Request, Response } from 'express';
import { Inscription, Etudiant, Cours } from '../models';

export async function getAllInscriptions(req: Request, res: Response): Promise<void> {
  try {
    const { etudiantId } = req.query;
    
    const where: any = {};
    if (etudiantId) {
      where.etudiantId = parseInt(etudiantId as string, 10);
    }
    
    const inscriptions = await Inscription.findAll({
      where,
      order: [['createdAt', 'DESC']],
      include: [
        { model: Etudiant, attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Cours, attributes: ['id', 'code', 'name', 'credits'] },
      ],
    });
    
    res.json(inscriptions);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération des inscriptions' });
  }
}

export async function getInscriptionById(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID invalide' });
      return;
    }

    const inscription = await Inscription.findByPk(id, {
      include: [
        { model: Etudiant, attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Cours, attributes: ['id', 'code', 'name', 'credits'] },
      ],
    });
    
    if (!inscription) {
      res.status(404).json({ error: 'Inscription non trouvée' });
      return;
    }
    
    res.json(inscription);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération de l\'inscription' });
  }
}

export async function createInscription(req: Request, res: Response): Promise<void> {
  try {
    const { dateInscription, note, etudiantId, coursId } = req.body;
    
    if (!dateInscription || etudiantId == null || coursId == null) {
      res.status(400).json({ error: 'dateInscription, etudiantId et coursId sont requis' });
      return;
    }
    
    if (note != null && (typeof note !== 'number' || note < 0 || note > 20)) {
      res.status(400).json({ error: 'La note doit être un nombre entre 0 et 20' });
      return;
    }
    
    const etudiant = await Etudiant.findByPk(etudiantId);
    if (!etudiant) {
      res.status(404).json({ error: 'Étudiant non trouvé' });
      return;
    }
    
    const cours = await Cours.findByPk(coursId);
    if (!cours) {
      res.status(404).json({ error: 'Cours non trouvé' });
      return;
    }

    const nombreInscriptions = await Inscription.count({ where: { coursId } });
    if (nombreInscriptions >= cours.maxEtudiants) {
      res.status(400).json({ error: 'Le cours est complet (nombre maximum d\'étudiants atteint)' });
      return;
    }
    
    const inscription = await Inscription.create({
      dateInscription: new Date(dateInscription),
      note: note != null ? Number(note) : undefined,
      etudiantId: Number(etudiantId),
      coursId: Number(coursId),
    });
    
    const inscriptionWithRelations = await Inscription.findByPk(inscription.id, {
      include: [
        { model: Etudiant, attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Cours, attributes: ['id', 'code', 'name', 'credits'] },
      ],
    });
    
    res.status(201).json(inscriptionWithRelations);
  } catch (err: any) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      res.status(409).json({ error: 'Cet étudiant est déjà inscrit à ce cours' });
      return;
    }
    res.status(500).json({ error: 'Erreur lors de la création de l\'inscription' });
  }
}

export async function updateInscription(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID invalide' });
      return;
    }
    
    const inscription = await Inscription.findByPk(id);
    if (!inscription) {
      res.status(404).json({ error: 'Inscription non trouvée' });
      return;
    }
    
    const { dateInscription, note } = req.body;
    
    if (note != null && (typeof note !== 'number' || note < 0 || note > 20)) {
      res.status(400).json({ error: 'La note doit être un nombre entre 0 et 20' });
      return;
    }
    
    const updateData: any = {};
    if (dateInscription != null) {
      updateData.dateInscription = new Date(dateInscription);
    }
    if (note !== undefined) {
      updateData.note = note != null ? Number(note) : null;
    }
    
    await inscription.update(updateData as any);
    
    const inscriptionUpdated = await Inscription.findByPk(id, {
      include: [
        { model: Etudiant, attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Cours, attributes: ['id', 'code', 'name', 'credits'] },
      ],
    });
    
    res.json(inscriptionUpdated);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'inscription' });
  }
}

export async function deleteInscription(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID invalide' });
      return;
    }
    
    const inscription = await Inscription.findByPk(id);
    if (!inscription) {
      res.status(404).json({ error: 'Inscription non trouvée' });
      return;
    }
    
    await inscription.destroy();
    
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la suppression de l\'inscription' });
  }
}
