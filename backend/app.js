require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { check, validationResult } = require('express-validator');
const { Artisan, Category, Speciality } = require('./models/index');
const categoryRoutes = require('./routes/categories');
const artisanRoutes = require('./routes/artisans');
const contactRoutes = require('./routes/contact');

const app = express();

// Middleware de sécurité
app.use(helmet());

// Configuration CORS
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX) || 100,
  message: 'Trop de requêtes depuis cette IP, veuillez réessayer plus tard'
});
app.use(limiter);

// Parsing des requêtes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes API
app.use('/api/categories', categoryRoutes);
app.use('/api/artisans', artisanRoutes);
app.use('/api/contact', contactRoutes);

// Middleware de validation pour toutes les routes
app.use((req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
});

// Gestion des erreurs 404
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

// Gestion des erreurs serveur
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Erreur serveur interne' });
});

// Configuration de la base de données in-memory puis démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Base de données: H2 in-memory`);
  console.log(`Artisans disponibles: ${Artisan.findAll().then(a => a.length)}`);
  console.log(`URL de l'API: http://localhost:${PORT}/api`);
});

module.exports = app;