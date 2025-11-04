// // ========================================
// // 📁 controllers/libelleController.js
// // ========================================
// const Libelle = require('../models/libelleModel');

// /**
//  * @desc    Créer un nouveau libellé
//  * @route   POST /api/libelles
//  * @access  Public
//  */
// const creerLibelle = async (req, res) => {
//   try {
//     const { libelle } = req.body;

//     // Validation des champs
//     if (!libelle || libelle.trim() === '') {
//       return res.status(400).json({
//         success: false,
//         message: 'Le libellé est obligatoire',
//       });
//     }

//     // Vérifier si le libellé existe déjà
//     const libelleExistant = await Libelle.findOne({ libelle: libelle.trim() });
    
//     if (libelleExistant) {
//       return res.status(409).json({
//         success: false,
//         message: 'Ce libellé existe déjà',
//       });
//     }

//     // Créer le nouveau libellé
//     const nouveauLibelle = await Libelle.create({ libelle: libelle.trim() });

//     res.status(201).json({
//       success: true,
//       message: 'Libellé enregistré avec succès.',
//       data: nouveauLibelle,
//     });
//   } catch (error) {
//     console.error('Erreur lors de la création du libellé:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la création du libellé',
//       error: error.message,
//     });
//   }
// };

// /**
//  * @desc    Récupérer tous les libellés
//  * @route   GET /api/libelles
//  * @access  Public
//  */
// const obtenirLibelles = async (req, res) => {
//   try {
//     const libelles = await Libelle.find().sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       count: libelles.length,
//       data: libelles,
//     });
//   } catch (error) {
//     console.error('Erreur lors de la récupération des libellés:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la récupération des libellés',
//       error: error.message,
//     });
//   }
// };

// /**
//  * @desc    Supprimer un libellé
//  * @route   DELETE /api/libelles/:id
//  * @access  Public
//  */
// const supprimerLibelle = async (req, res) => {
//   try {
//     const libelle = await Libelle.findByIdAndDelete(req.params.id);

//     if (!libelle) {
//       return res.status(404).json({
//         success: false,
//         message: 'Libellé non trouvé',
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: 'Libellé supprimé avec succès',
//     });
//   } catch (error) {
//     console.error('Erreur lors de la suppression du libellé:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la suppression du libellé',
//       error: error.message,
//     });
//   }
// };

// module.exports = {
//   creerLibelle,
//   obtenirLibelles,
//   supprimerLibelle,
// };


// ========================================
// 📁 controllers/libelleController.js
// ========================================



const Libelle = require('../models/libelleModel');

/**
 * Génère un numéro aléatoire unique à 10 chiffres
 */
const genererNumeroUnique = async () => {
  let numeroUnique;
  let existe = true;

  while (existe) {
    // Générer un numéro de 10 chiffres
    numeroUnique = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    
    // Vérifier si le numéro existe déjà
    const libelleExistant = await Libelle.findOne({ numeroUnique });
    existe = !!libelleExistant;
  }

  return numeroUnique;
};

/**
 * @desc    Créer un nouveau libellé avec numéro unique
 * @route   POST /api/libelles
 * @access  Public
 */
/* const creerLibelle = async (req, res) => {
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

    // Générer un numéro unique
    let numeroUnique = await genererNumeroUnique();

    // Créer le nouveau libellé avec son numéro unique
    let nouveauLibelle;
    try {
      nouveauLibelle = await Libelle.create({
        libelle: libelle.trim(),
        numeroUnique,
      });
    } catch (err) {
      // Gestion d'une éventuelle duplication de numeroUnique rare
      if (err.code === 11000 && err.keyPattern && err.keyPattern.numeroUnique) {
        numeroUnique = await genererNumeroUnique();
        nouveauLibelle = await Libelle.create({
          libelle: libelle.trim(),
          numeroUnique,
        });
      } else {
        throw err;
      }
    }

    res.status(201).json({
      success: true,
      message: 'Libellé enregistré avec succès.',
      data: nouveauLibelle,
    });

    console.log('Libellé créé avec numéro unique:', numeroUnique);
    console.log('Libellé complet:', nouveauLibelle);

  } catch (error) {
    console.error('Erreur lors de la création du libellé:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la création du libellé',
      error: error.message,
    });
  }
}; */

/**
 * @desc    Créer un nouveau libellé
 * @route   POST /api/libelles
 * @access  Public
 */
const creerLibelle = async (req, res) => {
  try {
    const { libelle } = req.body;

    // Validation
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

    // Créer le libellé (le numeroUnique sera généré automatiquement par le hook)
    const nouveauLibelle = await Libelle.create({
      libelle: libelle.trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Libellé enregistré avec succès.',
      data: nouveauLibelle,
    });

    console.log('✅ Libellé créé:', nouveauLibelle);

  } catch (error) {
    console.error('❌ Erreur:', error);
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
 * @desc    Récupérer un libellé par son numéro unique
 * @route   GET /api/libelles/numero/:numeroUnique
 * @access  Public
 */
const obtenirLibelleParNumero = async (req, res) => {
  try {
    const libelle = await Libelle.findOne({ numeroUnique: req.params.numeroUnique });

    if (!libelle) {
      return res.status(404).json({
        success: false,
        message: 'Libellé non trouvé',
      });
    }

    res.status(200).json({
      success: true,
      data: libelle,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du libellé:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la récupération du libellé',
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

/**
 * @desc    Récupérer un libellé par son nom
 * @route   GET /api/libelles/nom/:nom
 * @access  Public
 */
const obtenirLibelleParNom = async (req, res) => {
  try {
    const nomLibelle = req.params.nom; // Récupère le nom dans l’URL
    const libelle = await Libelle.findOne({ libelle: nomLibelle }); // Recherche dans MongoDB

    if (!libelle) {
      return res.status(404).json({
        success: false,
        message: `Libellé "${nomLibelle}" non trouvé`,
      });
    }

    // ✅ Réponse uniformisée avec structure { success, data, message }
    res.status(200).json({
      success: true,
      message: 'Libellé trouvé avec succès',
      data: {
        numeroUnique: libelle.numeroUnique,
        libelle: libelle.libelle,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du libellé:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la récupération du libellé',
      error: error.message,
    });
  }
};


module.exports = {
  genererNumeroUnique,
  creerLibelle,
  obtenirLibelles,
  obtenirLibelleParNumero,
  obtenirLibelleParNom,
  supprimerLibelle,
};