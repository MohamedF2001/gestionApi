// // ========================================
// // 📁 server.js
// // ========================================
// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const connectDB = require('./config/db');
// const libelleRoutes = require('./routes/libelleRoutes');
// const produitRoutes = require('./routes/produitRoutes');
// const listEndpoints = require('express-list-endpoints');

// const app = express();

// // Connexion à MongoDB
// connectDB();

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use('/api/libelles', libelleRoutes);
// app.use('/api/produits', produitRoutes);

// // Route de test
// app.get('/', (req, res) => {
//   res.json({ message: 'API Inventaire - Serveur actif' });
// });

// // Gestion des erreurs 404
// app.use((req, res) => {
//   res.status(404).json({ success: false, message: 'Route non trouvée' });
// });

// // Démarrage du serveur
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Serveur démarré sur le port ${PORT}`);
//   console.log('📋 Liste des routes enregistrées :');
// console.table(listEndpoints(app));
// });

// ========================================
// 📁 server.js
// ========================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const libelleRoutes = require('./routes/libelleRoutes');
const produitRoutes = require('./routes/produitRoutes');
const listEndpoints = require('express-list-endpoints');

const app = express();

// Connexion à MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/libelles', libelleRoutes);
app.use('/api/produits', produitRoutes);

// Route de test
app.get('/', (req, res) => {
  res.json({ message: 'API Inventaire - Serveur actif' });
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route non trouvée' });
});

// Démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log('📋 Liste des routes enregistrées :');
  console.table(listEndpoints(app)); // <-- Déplacé ici ✅
});
