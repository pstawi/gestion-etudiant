import { Request, Response } from 'express';
import { Cours, Inscription } from '../models';

export async function getAllCours(req: Request, res: Response): Promise<void> {
  try {
    const { available } = req.query;
    
    let cours = await Cours.findAll({ order: [['createdAt', 'DESC']] });
    
    if (available === 'true') {
      const coursWithCounts = await Promise.all(
        cours.map(async (c) => {
          const count = await Inscription.count({ where: { coursId: c.id } });
          return { cours: c, count };
        })
      );
      
      cours = coursWithCounts
        .filter(({ cours: c, count }) => count < c.maxEtudiants)
        .map(({ cours }) => cours);
    }
    
    res.json(cours);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération des cours' });
  }
}

export async function getCoursById(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID invalide' });
      return;
    }
    
    const cours = await Cours.findByPk(id);
    if (!cours) {
      res.status(404).json({ error: 'Cours non trouvé' });
      return;
    }
    
    res.json(cours);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération du cours' });
  }
}

export async function createCours(req: Request, res: Response): Promise<void> {
  try {
    const { code, name, description, credits, maxEtudiants } = req.body;
    
    if (!code || !name || credits == null || maxEtudiants == null) {
      res.status(400).json({ error: 'code, name, credits et maxEtudiants sont requis' });
      return;
    }
    
    if (typeof credits !== 'number' || credits < 0) {
      res.status(400).json({ error: 'credits doit être un nombre positif' });
      return;
    }
    
    if (typeof maxEtudiants !== 'number' || maxEtudiants <= 0) {
      res.status(400).json({ error: 'maxEtudiants doit être un nombre positif' });
      return;
    }
    
    const cours = await Cours.create({
      code,
      name,
      description,
      credits: Number(credits),
      maxEtudiants: Number(maxEtudiants),
    });
    
    res.status(201).json(cours);
  } catch (err: any) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      res.status(409).json({ error: 'Un cours avec ce code existe déjà' });
      return;
    }
    res.status(500).json({ error: 'Erreur lors de la création du cours' });
  }
}

export async function updateCours(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID invalide' });
      return;
    }
    
    const cours = await Cours.findByPk(id);
    if (!cours) {
      res.status(404).json({ error: 'Cours non trouvé' });
      return;
    }
    
    const { code, name, description, credits, maxEtudiants } = req.body;
    
    if (credits != null && (typeof credits !== 'number' || credits < 0)) {
      res.status(400).json({ error: 'credits doit être un nombre positif' });
      return;
    }
    
    if (maxEtudiants != null && (typeof maxEtudiants !== 'number' || maxEtudiants <= 0)) {
      res.status(400).json({ error: 'maxEtudiants doit être un nombre positif' });
      return;
    }
    
    await cours.update({
      ...(code != null && { code }),
      ...(name != null && { name }),
      ...(description !== undefined && { description }),
      ...(credits != null && { credits: Number(credits) }),
      ...(maxEtudiants != null && { maxEtudiants: Number(maxEtudiants) }),
    });
    
    res.json(cours);
  } catch (err: any) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      res.status(409).json({ error: 'Un cours avec ce code existe déjà' });
      return;
    }
    res.status(500).json({ error: 'Erreur lors de la mise à jour du cours' });
  }
}

export async function deleteCours(req: Request<{ id: string }>, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID invalide' });
      return;
    }
    
    const cours = await Cours.findByPk(id);
    if (!cours) {
      res.status(404).json({ error: 'Cours non trouvé' });
      return;
    }
    
    await cours.destroy();
    
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la suppression du cours' });
  }
}
