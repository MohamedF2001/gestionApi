// ========================================
// 📁 routes/produitRoutes.js
// ========================================
const express = require('express');
const router = express.Router();
const {
  creerOuIncrementerProduit,
  obtenirProduits,
  obtenirProduit,
  supprimerProduit,
} = require('../controllers/produitController');

// POST /api/produits - Créer ou incrémenter un produit
router.post('/', creerOuIncrementerProduit);

// GET /api/produits - Récupérer tous les produits
router.get('/', obtenirProduits);

// GET /api/produits/:id - Récupérer un produit spécifique
router.get('/:id', obtenirProduit);

// DELETE /api/produits/:id - Supprimer un produit
router.delete('/:id', supprimerProduit);

module.exports = router;