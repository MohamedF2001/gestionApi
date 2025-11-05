// // ========================================
// // 📁 routes/libelleRoutes.js
// // ========================================
// const express = require('express');
// const router = express.Router();
// const {
//   creerLibelle,
//   obtenirLibelles,
//   supprimerLibelle,
// } = require('../controllers/libelleController');

// // POST /api/libelles - Créer un libellé
// router.post('/', creerLibelle);

// // GET /api/libelles - Récupérer tous les libellés
// router.get('/', obtenirLibelles);

// // DELETE /api/libelles/:id - Supprimer un libellé
// router.delete('/:id', supprimerLibelle);

// module.exports = router;

// ========================================
// 📁 routes/libelleRoutes.js
// ========================================
const express = require('express');
const router = express.Router();
const {
  creerLibelle,
  obtenirLibelles,
  obtenirLibelleParNumero,
  obtenirLibelleParNom,
  supprimerLibelle,
} = require('../controllers/libelleController');

// POST /api/libelles - Créer un libellé
router.post('/', creerLibelle);

// GET /api/libelles - Récupérer tous les libellés
router.get('/', obtenirLibelles);

// GET /api/libelles/numero/:numeroUnique - Récupérer un libellé par son numéro unique
router.get('/numero/:numeroUnique', obtenirLibelleParNumero);

// GET /api/libelles/nom/:nom - Récupérer un libellé par son nom
router.get('/nom/:nom', obtenirLibelleParNom);

// DELETE /api/libelles/:id - Supprimer un libellé
router.delete('/:id', supprimerLibelle);

module.exports = router;