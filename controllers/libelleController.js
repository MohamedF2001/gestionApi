// const Libelle = require('../models/libelleModel');

// /**
//  * @desc    Créer un nouveau libellé ou incrémenter si existant
//  * @route   POST /api/libelles
//  * @access  Public
//  */
// const creerLibelle = async (req, res) => {
//   try {
//     const { libelle } = req.body;

//     // Vérification de la donnée
//     if (!libelle || libelle.trim() === '') {
//       return res.status(400).json({
//         success: false,
//         message: 'Le libellé est obligatoire',
//       });
//     }

//     const libelleNettoye = libelle.trim();

//     // Chercher le libellé le plus récent pour ce nom
//     const libelleExistant = await Libelle.findOne({ libelle: libelleNettoye })
//       .sort({ compteur: -1 });

//     let resultat;

//     if (libelleExistant) {
//       // 🔁 Si le libellé existe → incrémenter le compteur
//       const nouveauCompteur = libelleExistant.compteur + 1;

//       resultat = await Libelle.create({
//         libelle: libelleNettoye,
//         numeroUnique: libelleExistant.numeroUnique,
//         compteur: nouveauCompteur,
//       });

//       console.log(`✅ Libellé incrémenté (${libelleNettoye} - #${nouveauCompteur})`);

//       return res.status(201).json({
//         success: true,
//         message: `Libellé déjà existant, quantité incrémentée (#${nouveauCompteur})`,
//         data: resultat,
//       });
//     }

//     // 🆕 Sinon, création d’un nouveau libellé
//     let numeroUnique;
//     let unique = false;

//     while (!unique) {
//       numeroUnique = Math.floor(1000000000 + Math.random() * 9000000000).toString();
//       const existe = await Libelle.findOne({ numeroUnique });
//       if (!existe) unique = true;
//     }

//     resultat = await Libelle.create({
//       libelle: libelleNettoye,
//       numeroUnique,
//       compteur: 1,
//     });

//     console.log(`✅ Nouveau libellé créé : ${libelleNettoye}`);

//     return res.status(201).json({
//       success: true,
//       message: 'Nouveau libellé créé avec succès',
//       data: resultat,
//     });
//   } catch (error) {
//     console.error('❌ Erreur lors de la création du libellé:', error);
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
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la récupération des libellés',
//       error: error.message,
//     });
//   }
// };

// /**
//  * @desc    Récupérer un libellé par son numéro unique
//  * @route   GET /api/libelles/numero/:numeroUnique
//  */
// const obtenirLibelleParNumero = async (req, res) => {
//   try {
//     const libelles = await Libelle.find({ numeroUnique: req.params.numeroUnique })
//       .sort({ compteur: 1 });

//     if (!libelles.length) {
//       return res.status(404).json({
//         success: false,
//         message: 'Aucun libellé trouvé avec ce numéro',
//       });
//     }

//     res.status(200).json({
//       success: true,
//       count: libelles.length,
//       data: libelles,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la récupération du libellé',
//       error: error.message,
//     });
//   }
// };

// /**
//  * @desc    Récupérer un libellé par son nom
//  * @route   GET /api/libelles/nom/:nom
//  */
// const obtenirLibelleParNom = async (req, res) => {
//   try {
//     const nomLibelle = req.params.nom;
//     const libelles = await Libelle.find({ libelle: nomLibelle })
//       .sort({ compteur: 1 });

//     if (!libelles.length) {
//       return res.status(404).json({
//         success: false,
//         message: `Libellé "${nomLibelle}" non trouvé`,
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: 'Libellé(s) trouvé(s) avec succès',
//       count: libelles.length,
//       data: libelles,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la récupération du libellé',
//       error: error.message,
//     });
//   }
// };

// /**
//  * @desc    Supprimer un libellé
//  * @route   DELETE /api/libelles/:id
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
//   obtenirLibelleParNumero,
//   obtenirLibelleParNom,
//   supprimerLibelle,
// };


const Libelle = require('../models/libelleModel');

/**
 * @desc    Créer un nouveau libellé ou incrémenter si existant
 * @route   POST /api/libelles
 * @access  Public
 */
const creerLibelle = async (req, res) => {
  try {
    const { libelle } = req.body;

    // Vérification de la donnée
    if (!libelle || libelle.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Le libellé est obligatoire',
      });
    }

    const libelleNettoye = libelle.trim();

    // Chercher si le libellé existe déjà
    const libelleExistant = await Libelle.findOne({ libelle: libelleNettoye });

    if (libelleExistant) {
      // 🔁 Si le libellé existe → METTRE À JOUR le compteur
      libelleExistant.compteur += 1;
      await libelleExistant.save();

      console.log(`✅ Libellé incrémenté (${libelleNettoye} - #${libelleExistant.compteur})`);

      return res.status(200).json({
        success: true,
        message: `Libellé déjà existant, quantité incrémentée (#${libelleExistant.compteur})`,
        data: libelleExistant,
      });
    }

    // 🆕 Sinon, création d'un nouveau libellé
    let numeroUnique;
    let unique = false;

    while (!unique) {
      numeroUnique = Math.floor(1000000000 + Math.random() * 9000000000).toString();
      const existe = await Libelle.findOne({ numeroUnique });
      if (!existe) unique = true;
    }

    const nouveauLibelle = await Libelle.create({
      libelle: libelleNettoye,
      numeroUnique,
      compteur: 1,
    });

    console.log(`✅ Nouveau libellé créé : ${libelleNettoye}`);

    return res.status(201).json({
      success: true,
      message: 'Nouveau libellé créé avec succès',
      data: nouveauLibelle,
    });
  } catch (error) {
    console.error('❌ Erreur lors de la création du libellé:', error);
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
 */
const obtenirLibelleParNumero = async (req, res) => {
  try {
    const libelle = await Libelle.findOne({ numeroUnique: req.params.numeroUnique });

    if (!libelle) {
      return res.status(404).json({
        success: false,
        message: 'Aucun libellé trouvé avec ce numéro',
      });
    }

    res.status(200).json({
      success: true,
      data: libelle,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la récupération du libellé',
      error: error.message,
    });
  }
};

/**
 * @desc    Récupérer un libellé par son nom
 * @route   GET /api/libelles/nom/:nom
 */
const obtenirLibelleParNom = async (req, res) => {
  try {
    const nomLibelle = req.params.nom;
    const libelle = await Libelle.findOne({ libelle: nomLibelle });

    if (!libelle) {
      return res.status(404).json({
        success: false,
        message: `Libellé "${nomLibelle}" non trouvé`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Libellé trouvé avec succès',
      data: libelle,
    });
  } catch (error) {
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
  obtenirLibelleParNumero,
  obtenirLibelleParNom,
  supprimerLibelle,
};


