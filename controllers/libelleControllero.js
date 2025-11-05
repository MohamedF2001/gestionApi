// ========================================
// 📁 controllers/libelleController.js
// ========================================
const Libelle = require('../models/libelleModel');

/**
 * @desc    Créer un nouveau libellé
 * @route   POST /api/libelles
 * @access  Public
 */
const creerLibelle = async (req, res) => {
  try {
    const { libelle } = req.body;

    // Validation des champs
    if (!libelle || libelle.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Le libellé est obligatoire',
      });
    }

    // Vérifier si le libellé existe déjà
    const libelleExistant = await Libelle.findOne({ libelle: libelle.trim() });
    
    if (libelleExistant) {
      return res.status(409).json({
        success: false,
        message: 'Ce libellé existe déjà',
      });
    }

    // Créer le nouveau libellé
    const nouveauLibelle = await Libelle.create({ libelle: libelle.trim() });

    res.status(201).json({
      success: true,
      message: 'Libellé enregistré avec succès.',
      data: nouveauLibelle,
    });
  } catch (error) {
    console.error('Erreur lors de la création du libellé:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la création du libellé',
      error: error.message,
    });
  }
};

/**
 * @desc    Récupérer tous les libellés
 * @route   GET /api/libelles
 * @access  Public
 */
const obtenirLibelles = async (req, res) => {
  try {
    const libelles = await Libelle.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: libelles.length,
      data: libelles,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des libellés:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la récupération des libellés',
      error: error.message,
    });
  }
};

/**
 * @desc    Supprimer un libellé
 * @route   DELETE /api/libelles/:id
 * @access  Public
 */
const supprimerLibelle = async (req, res) => {
  try {
    const libelle = await Libelle.findByIdAndDelete(req.params.id);

    if (!libelle) {
      return res.status(404).json({
        success: false,
        message: 'Libellé non trouvé',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Libellé supprimé avec succès',
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du libellé:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la suppression du libellé',
      error: error.message,
    });
  }
};

module.exports = {
  creerLibelle,
  obtenirLibelles,
  supprimerLibelle,
};