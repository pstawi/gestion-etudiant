import express from 'express';
import { sequelize } from './models';
import etudiantsRoutes from './routes/etudiantsRoutes';
import coursRoutes from './routes/coursRoutes';
import inscriptionsRoutes from './routes/inscriptionsRoutes';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/etudiants', etudiantsRoutes);
app.use('/api/cours', coursRoutes);
app.use('/api/inscriptions', inscriptionsRoutes);

async function start(): Promise<void> {
  try {
    await sequelize.authenticate();
    console.log('Connexion à la base de données établie.');

    await sequelize.sync({ alter: true });
    console.log('Modèles synchronisés.');

    app.listen(PORT, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
      console.log(`API disponible sur http://localhost:${PORT}/api`);
    });
  } catch (err) {
    console.error('Impossible de démarrer le serveur:', err);
    process.exit(1);
  }
}

start();
