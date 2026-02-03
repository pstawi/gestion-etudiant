import { sequelize } from '../config/database';
import { Etudiant } from './Etudiant';
import { Cours } from './Cours';
import { Inscription } from './Inscription';

Etudiant.hasMany(Inscription, { foreignKey: 'etudiantId' });
Cours.hasMany(Inscription, { foreignKey: 'coursId' });
Inscription.belongsTo(Etudiant, { foreignKey: 'etudiantId' });
Inscription.belongsTo(Cours, { foreignKey: 'coursId' });

export { sequelize, Etudiant, Cours, Inscription };
