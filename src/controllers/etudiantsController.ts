import { Request, Response } from 'express';
import { Etudiant } from '../models/Etudiant';

export async function getAllEtudiants(_req: Request, res: Response): Promise<void> {
  try {
    
    const etudiants = await Etudiant.findAll({ order: [['createdAt', 'DESC']] });
    res.json(etudiants);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération des étudiants' });
  }
}

export async function getEtudiantById(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID invalide' });
      return;
    }
    
    const etudiant = await Etudiant.findByPk(id);
    if (!etudiant) {
      res.status(404).json({ error: 'Étudiant non trouvé' });
      return;
    }
    
    res.json(etudiant);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération de l\'étudiant' });
  }
}

export async function createEtudiant(req: Request, res: Response): Promise<void> {
  try {
    const { firstName, lastName, email, dateOfBirth, etudiantNumber } = req.body;
    
    if (!firstName || !lastName || !email || !etudiantNumber) {
      res.status(400).json({ error: 'firstName, lastName, email et etudiantNumber sont requis' });
      return;
    }
    
    const etudiant = await Etudiant.create({
      firstName,
      lastName,
      email,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
      etudiantNumber,
    });
    
    res.status(201).json(etudiant);
  } catch (err: any) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      res.status(409).json({ error: 'Un étudiant avec cet email ou ce numéro existe déjà' });
      return;
    }
    res.status(500).json({ error: 'Erreur lors de la création de l\'étudiant' });
  }
}

export async function updateEtudiant(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID invalide' });
      return;
    }
    
    const etudiant = await Etudiant.findByPk(id);
    if (!etudiant) {
      res.status(404).json({ error: 'Étudiant non trouvé' });
      return;
    }
    
    const { firstName, lastName, email, dateOfBirth, etudiantNumber } = req.body;
    
    await etudiant.update({
      ...(firstName != null && { firstName }),
      ...(lastName != null && { lastName }),
      ...(email != null && { email }),
      ...(dateOfBirth != null && { dateOfBirth: new Date(dateOfBirth) }),
      ...(etudiantNumber != null && { etudiantNumber }),
    });
    
    res.json(etudiant);
  } catch (err: any) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      res.status(409).json({ error: 'Un étudiant avec cet email ou ce numéro existe déjà' });
      return;
    }
    res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'étudiant' });
  }
}

export async function deleteEtudiant(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID invalide' });
      return;
    }
    
    const etudiant = await Etudiant.findByPk(id);
    if (!etudiant) {
      res.status(404).json({ error: 'Étudiant non trouvé' });
      return;
    }
    
    await etudiant.destroy();
    
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la suppression de l\'étudiant' });
  }
}
