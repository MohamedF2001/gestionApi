// const Libelle = require('../models/libelleModel');

// /**
//  * Génère un numéro aléatoire unique à 10 chiffres
//  */
// const genererNumeroUnique = async () => {
//   let numeroUnique;
//   let existe = true;

//   while (existe) {
//     // Générer un numéro de 10 chiffres
//     numeroUnique = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    
//     // Vérifier si le numéro existe déjà
//     const libelleExistant = await Libelle.findOne({ numeroUnique });
//     existe = !!libelleExistant;
//   }

//   return numeroUnique;
// };

// /**
//  * @desc    Créer un nouveau libellé
//  * @route   POST /api/libelles
//  * @access  Public
//  */
// const creerLibelle = async (req, res) => {
//   try {
//     const { libelle } = req.body;

//     // Validation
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

//     // Créer le libellé (le numeroUnique sera généré automatiquement par le hook)
//     const nouveauLibelle = await Libelle.create({
//       libelle: libelle.trim(),
//     });

//     res.status(201).json({
//       success: true,
//       message: 'Libellé enregistré avec succès.',
//       data: nouveauLibelle,
//     });

//     console.log('✅ Libellé créé:', nouveauLibelle);

//   } catch (error) {
//     console.error('❌ Erreur:', error);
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
//  * @desc    Récupérer un libellé par son numéro unique
//  * @route   GET /api/libelles/numero/:numeroUnique
//  * @access  Public
//  */
// const obtenirLibelleParNumero = async (req, res) => {
//   try {
//     const libelle = await Libelle.findOne({ numeroUnique: req.params.numeroUnique });

//     if (!libelle) {
//       return res.status(404).json({
//         success: false,
//         message: 'Libellé non trouvé',
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: libelle,
//     });
//   } catch (error) {
//     console.error('Erreur lors de la récupération du libellé:', error);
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

// /**
//  * @desc    Récupérer un libellé par son nom
//  * @route   GET /api/libelles/nom/:nom
//  * @access  Public
//  */
// const obtenirLibelleParNom = async (req, res) => {
//   try {
//     const nomLibelle = req.params.nom; // Récupère le nom dans l’URL
//     const libelle = await Libelle.findOne({ libelle: nomLibelle }); // Recherche dans MongoDB

//     if (!libelle) {
//       return res.status(404).json({
//         success: false,
//         message: `Libellé "${nomLibelle}" non trouvé`,
//       });
//     }

//     // ✅ Réponse uniformisée avec structure { success, data, message }
//     res.status(200).json({
//       success: true,
//       message: 'Libellé trouvé avec succès',
//       data: {
//         numeroUnique: libelle.numeroUnique,
//         libelle: libelle.libelle,
//       },
//     });
//   } catch (error) {
//     console.error('Erreur lors de la récupération du libellé:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la récupération du libellé',
//       error: error.message,
//     });
//   }
// };


// module.exports = {
//   genererNumeroUnique,
//   creerLibelle,
//   obtenirLibelles,
//   obtenirLibelleParNumero,
//   obtenirLibelleParNom,
//   supprimerLibelle,
// };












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

//     // Validation
//     if (!libelle || libelle.trim() === '') {
//       return res.status(400).json({
//         success: false,
//         message: 'Le libellé est obligatoire',
//       });
//     }

//     // Créer le libellé (le hook gère le numeroUnique et le compteur automatiquement)
//     const nouveauLibelle = await Libelle.create({
//       libelle: libelle.trim(),
//     });

//     res.status(201).json({
//       success: true,
//       message: 'Libellé enregistré avec succès.',
//       data: nouveauLibelle,
//     });

//     console.log('✅ Libellé créé:', nouveauLibelle);

//   } catch (error) {
//     console.error('❌ Erreur:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Erreur serveur lors de la création du libellé',
//       error: error.message,
//     });
//   }
// };

// /**
//  * @desc    Récupérer tous les libellés (groupés par nom)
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
//  * @desc    Récupérer un libellé par son numéro unique
//  * @route   GET /api/libelles/numero/:numeroUnique
//  * @access  Public
//  */
// const obtenirLibelleParNumero = async (req, res) => {
//   try {
//     // Retourne TOUS les libellés avec ce numeroUnique
//     const libelles = await Libelle.find({ numeroUnique: req.params.numeroUnique })
//       .sort({ compteur: 1 });

//     if (libelles.length === 0) {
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
//     console.error('Erreur lors de la récupération du libellé:', error);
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
//  * @access  Public
//  */
// const obtenirLibelleParNom = async (req, res) => {
//   try {
//     const nomLibelle = req.params.nom;
//     // Retourne TOUS les libellés avec ce nom
//     const libelles = await Libelle.find({ libelle: nomLibelle })
//       .sort({ compteur: 1 });

//     if (libelles.length === 0) {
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
//     console.error('Erreur lors de la récupération du libellé:', error);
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
//   obtenirLibelleParNumero,
//   obtenirLibelleParNom,
//   supprimerLibelle,
// };








// ========================================
// 📁 models/libelleModel.js
// ========================================

// const Libelle = require('../models/libelleModel');

// /**
//  * @desc    Créer un nouveau libellé ou incrémenter si existant
//  * @route   POST /api/libelles
//  * @access  Public
//  */
// const creerLibelle = async (req, res) => {
//   try {
//     const { libelle } = req.body;

//     // Validation
//     if (!libelle || libelle.trim() === '') {
//       return res.status(400).json({
//         success: false,
//         message: 'Le libellé est obligatoire',
//       });
//     }

//     // Vérifier si le libellé existe déjà
//     const libelleExistant = await Libelle.findOne({ 
//       libelle: libelle.trim() 
//     }).sort({ compteur: -1 });

//     let resultat;

//     if (libelleExistant) {
//       // 🔄 INCRÉMENTER le compteur du libellé existant
//       const nouveauCompteur = libelleExistant.compteur + 1;
      
//       // Créer une nouvelle entrée avec le même numeroUnique mais compteur incrémenté
//       resultat = await Libelle.create({
//         libelle: libelle.trim(),
//         numeroUnique: libelleExistant.numeroUnique,
//         compteur: nouveauCompteur,
//       });

//       console.log(`✅ Libellé incrémenté (compteur: ${nouveauCompteur}):`, resultat);

//       res.status(201).json({
//         success: true,
//         message: `Libellé enregistré avec succès (occurrence #${nouveauCompteur})`,
//         data: resultat,
//       });
//     } else {
//       // 🆕 CRÉER un nouveau libellé avec numeroUnique généré
//       let unique = false;
//       let numeroUnique;
      
//       while (!unique) {
//         numeroUnique = Math.floor(1000000000 + Math.random() * 9000000000).toString();
//         const existe = await Libelle.findOne({ numeroUnique });
//         if (!existe) unique = true;
//       }

//       resultat = await Libelle.create({
//         libelle: libelle.trim(),
//         numeroUnique: numeroUnique,
//         compteur: 1,
//       });

//       console.log('✅ Nouveau libellé créé:', resultat);

//       res.status(201).json({
//         success: true,
//         message: 'Nouveau libellé enregistré avec succès',
//         data: resultat,
//       });
//     }

//   } catch (error) {
//     console.error('❌ Erreur:', error);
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
//  * @desc    Récupérer un libellé par son numéro unique
//  * @route   GET /api/libelles/numero/:numeroUnique
//  * @access  Public
//  */
// const obtenirLibelleParNumero = async (req, res) => {
//   try {
//     const libelles = await Libelle.find({ numeroUnique: req.params.numeroUnique })
//       .sort({ compteur: 1 });

//     if (libelles.length === 0) {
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
//     console.error('Erreur lors de la récupération du libellé:', error);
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
//  * @access  Public
//  */
// const obtenirLibelleParNom = async (req, res) => {
//   try {
//     const nomLibelle = req.params.nom;
//     const libelles = await Libelle.find({ libelle: nomLibelle })
//       .sort({ compteur: 1 });

//     if (libelles.length === 0) {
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
//     console.error('Erreur lors de la récupération du libellé:', error);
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

    // Chercher le libellé le plus récent pour ce nom
    const libelleExistant = await Libelle.findOne({ libelle: libelleNettoye })
      .sort({ compteur: -1 });

    let resultat;

    if (libelleExistant) {
      // 🔁 Si le libellé existe → incrémenter le compteur
      const nouveauCompteur = libelleExistant.compteur + 1;

      resultat = await Libelle.create({
        libelle: libelleNettoye,
        numeroUnique: libelleExistant.numeroUnique,
        compteur: nouveauCompteur,
      });

      console.log(`✅ Libellé incrémenté (${libelleNettoye} - #${nouveauCompteur})`);

      return res.status(201).json({
        success: true,
        message: `Libellé déjà existant, quantité incrémentée (#${nouveauCompteur})`,
        data: resultat,
      });
    }

    // 🆕 Sinon, création d’un nouveau libellé
    // Pour éviter l'erreur E11000 due à une race condition (vérifier puis insérer),
    // on tente plusieurs insertions en cas de duplication sur `numeroUnique`.
    const maxAttempts = 6;
    let attempt = 0;
    let created = null;

    while (attempt < maxAttempts && !created) {
      attempt += 1;
      const candidate = Math.floor(1000000000 + Math.random() * 9000000000).toString();
      try {
        created = await Libelle.create({
          libelle: libelleNettoye,
          numeroUnique: candidate,
          compteur: 1,
        });
        // réussite
        console.log(`✅ Nouveau libellé créé : ${libelleNettoye} (numeroUnique: ${candidate})`);
      } catch (err) {
        // Détecter une duplication de clé sur numeroUnique
        const isDuplicateNumero = err && (
          err.code === 11000 ||
          (err.name === 'MongoServerError' && err.code === 11000)
        ) && (
          (err.keyPattern && err.keyPattern.numeroUnique) ||
          (err.keyValue && err.keyValue.numeroUnique) ||
          (err.message && err.message.includes('numeroUnique'))
        );

        if (isDuplicateNumero) {
          console.warn(`⚠️ Tentative ${attempt}/${maxAttempts} - numeroUnique ${candidate} déjà utilisé, nouvelle tentative.`);
          // si encore des tentatives, on continue la boucle; sinon on retourne une erreur contrôlée
          if (attempt >= maxAttempts) {
            console.error('❌ Impossible de générer un numeroUnique unique après plusieurs tentatives.');
            return res.status(500).json({
              success: false,
              message: "Impossible de générer un numeroUnique unique après plusieurs tentatives",
            });
          }
          continue;
        }

        // autre erreur -> remonter
        throw err;
      }
    }

    resultat = created;

    return res.status(201).json({
      success: true,
      message: 'Nouveau libellé créé avec succès',
      data: resultat,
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
    const libelles = await Libelle.find({ numeroUnique: req.params.numeroUnique })
      .sort({ compteur: 1 });

    if (!libelles.length) {
      return res.status(404).json({
        success: false,
        message: 'Aucun libellé trouvé avec ce numéro',
      });
    }

    res.status(200).json({
      success: true,
      count: libelles.length,
      data: libelles,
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
    const libelles = await Libelle.find({ libelle: nomLibelle })
      .sort({ compteur: 1 });

    if (!libelles.length) {
      return res.status(404).json({
        success: false,
        message: `Libellé "${nomLibelle}" non trouvé`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Libellé(s) trouvé(s) avec succès',
      count: libelles.length,
      data: libelles,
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


