// // ========================================
// // 📁 controllers/produitController.js
// // ========================================
// const Produit = require('../models/produitModel');

// /**
//  * @desc    Créer un produit ou incrémenter sa quantité (après scan QR)
//  * @route   POST /api/produits
//  * @access  Public
//  */
// const creerOuIncrementerProduit = async (req, res) => {
//   try {
//     const { libelle, taille, couleur } = req.body;

//     // Validation des champs requis
//     if (!libelle || !taille || !couleur) {
//       return res.status(400).json({
//         success: false,
//         message: 'Libellé, taille et couleur sont obligatoires',
//       });
//     }

//     // Vérifier si le produit existe déjà (même libellé, taille, couleur)
//     const produitExistant = await Produit.findOne({
//       libelle: libelle.trim(),
//       taille: taille.trim(),
//       couleur: couleur.trim(),
//     });

//     if (produitExistant) {
//       // Incrémenter la quantité
//       produitExistant.quantite += 1;
//       await produitExistant.save();

//       return res.status(200).json({
//         success: true,
//         message: 'Produit existant, quantité incrémentée.',
//         data: produitExistant,
//       });
//     }

//     // Créer un nouveau produit avec quantité = 1
//     const nouveauProduit = await Produit.create({
//       libelle: libelle.trim(),
//       taille: taille.trim(),
//       couleur: couleur.trim(),
//       quantite: 1,
//     });

//     res.status(201).json({
//       success: true,
//       message: 'Produit créé avec succès.',
//       data: nouveauProduit,
//     });
//   } catch (error) {
//     console.error('Erreur lors de la création/incrémentation du produit:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors du traitement du produit',
//       error: error.message,
//     });
//   }
// };

// /**
//  * @desc    Récupérer tous les produits
//  * @route   GET /api/produits
//  * @access  Public
//  */
// const obtenirProduits = async (req, res) => {
//   try {
//     const produits = await Produit.find().sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       count: produits.length,
//       data: produits,
//     });
//   } catch (error) {
//     console.error('Erreur lors de la récupération des produits:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la récupération des produits',
//       error: error.message,
//     });
//   }
// };

// /**
//  * @desc    Récupérer un produit spécifique
//  * @route   GET /api/produits/:id
//  * @access  Public
//  */
// const obtenirProduit = async (req, res) => {
//   try {
//     const produit = await Produit.findById(req.params.id);

//     if (!produit) {
//       return res.status(404).json({
//         success: false,
//         message: 'Produit non trouvé',
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: produit,
//     });
//   } catch (error) {
//     console.error('Erreur lors de la récupération du produit:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la récupération du produit',
//       error: error.message,
//     });
//   }
// };

// /**
//  * @desc    Supprimer un produit
//  * @route   DELETE /api/produits/:id
//  * @access  Public
//  */
// const supprimerProduit = async (req, res) => {
//   try {
//     const produit = await Produit.findByIdAndDelete(req.params.id);

//     if (!produit) {
//       return res.status(404).json({
//         success: false,
//         message: 'Produit non trouvé',
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: 'Produit supprimé avec succès',
//     });
//   } catch (error) {
//     console.error('Erreur lors de la suppression du produit:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la suppression du produit',
//       error: error.message,
//     });
//   }
// };

// module.exports = {
//   creerOuIncrementerProduit,
//   obtenirProduits,
//   obtenirProduit,
//   supprimerProduit,
// };

// ========================================
// 📁 controllers/produitController.js
// ========================================
const Produit = require('../models/produitModel');
const Libelle = require('../models/libelleModel');

/**
 * @desc    Créer un produit ou incrémenter sa quantité (après scan QR)
 * @route   POST /api/produits
 * @access  Public
 */
const creerOuIncrementerProduit = async (req, res) => {
  try {
    const { numeroUnique, taille, couleur } = req.body;

    // Validation des champs requis
    if (!numeroUnique || !taille || !couleur) {
      return res.status(400).json({
        success: false,
        message: 'Numéro unique, taille et couleur sont obligatoires',
      });
    }

    // Vérifier que le numéro unique existe dans les libellés
    const libelleExistant = await Libelle.findOne({ numeroUnique: numeroUnique.trim() });
    
    if (!libelleExistant) {
      return res.status(404).json({
        success: false,
        message: 'Numéro unique invalide. Le libellé n\'existe pas.',
      });
    }

    // Vérifier si le produit existe déjà (même numeroUnique, taille, couleur)
    const produitExistant = await Produit.findOne({
      numeroUnique: numeroUnique.trim(),
      taille: taille.trim(),
      couleur: couleur.trim(),
    });

    if (produitExistant) {
      // Incrémenter la quantité
      produitExistant.quantite += 1;
      await produitExistant.save();

      return res.status(200).json({
        success: true,
        message: 'Produit existant, quantité incrémentée.',
        data: produitExistant,
      });
    }

    // Créer un nouveau produit avec quantité = 1
    const nouveauProduit = await Produit.create({
      libelle: libelleExistant.libelle,
      numeroUnique: numeroUnique.trim(),
      taille: taille.trim(),
      couleur: couleur.trim(),
      quantite: 1,
    });

    res.status(201).json({
      success: true,
      message: 'Produit créé avec succès.',
      data: nouveauProduit,
    });
  } catch (error) {
    console.error('Erreur lors de la création/incrémentation du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors du traitement du produit',
      error: error.message,
    });
  }
};

/**
 * @desc    Récupérer tous les produits
 * @route   GET /api/produits
 * @access  Public
 */
const obtenirProduits = async (req, res) => {
  try {
    const produits = await Produit.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: produits.length,
      data: produits,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des produits:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la récupération des produits',
      error: error.message,
    });
  }
};

/**
 * @desc    Récupérer un produit spécifique
 * @route   GET /api/produits/:id
 * @access  Public
 */
const obtenirProduit = async (req, res) => {
  try {
    const produit = await Produit.findById(req.params.id);

    if (!produit) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    res.status(200).json({
      success: true,
      data: produit,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la récupération du produit',
      error: error.message,
    });
  }
};

/**
 * @desc    Supprimer un produit
 * @route   DELETE /api/produits/:id
 * @access  Public
 */
const supprimerProduit = async (req, res) => {
  try {
    const produit = await Produit.findByIdAndDelete(req.params.id);

    if (!produit) {
      return res.status(404).json({
        success: false,
        message: 'Produit non trouvé',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Produit supprimé avec succès',
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du produit:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la suppression du produit',
      error: error.message,
    });
  }
};

module.exports = {
  creerOuIncrementerProduit,
  obtenirProduits,
  obtenirProduit,
  supprimerProduit,
};