/* // ========================================
// 📁 models/libelleModel.js
// ========================================
const mongoose = require('mongoose');

const libelleSchema = new mongoose.Schema(
  {
    libelle: {
      type: String,
      required: [true, 'Le libellé est obligatoire'],
      unique: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Libelle', libelleSchema); */

// ========================================
// 📁 models/libelleModel.js
// ========================================
/* const mongoose = require('mongoose');

const libelleSchema = new mongoose.Schema(
  {
    libelle: {
      type: String,
      required: [true, 'Le libellé est obligatoire'],
      unique: true,
      trim: true,
    },
    numeroUnique: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Libelle', libelleSchema); */




/* const mongoose = require('mongoose');

const libelleSchema = new mongoose.Schema(
  {
    libelle: {
      type: String,
      required: [true, 'Le libellé est obligatoire'],
      unique: true,
      trim: true,
    },
    numeroUnique: {
      type: String,
      unique: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// 🎯 HOOK AVANT LA SAUVEGARDE
libelleSchema.pre('save', async function(next) {
  // Si numeroUnique n'existe pas, on le génère
  if (!this.numeroUnique) {
    let unique = false;
    let numeroUnique;
    
    while (!unique) {
      // Générer un numéro de 10 chiffres
      numeroUnique = Math.floor(1000000000 + Math.random() * 9000000000).toString();
      
      // Vérifier si ce numéro existe déjà
      const existe = await mongoose.model('Libelle').findOne({ numeroUnique });
      
      if (!existe) {
        unique = true;
      }
    }
    
    this.numeroUnique = numeroUnique;
    console.log('✅ numeroUnique généré automatiquement:', numeroUnique);
  }
  
  next();
});

module.exports = mongoose.model('Libelle', libelleSchema); */



















// const mongoose = require('mongoose');

// const libelleSchema = new mongoose.Schema(
//   {
//     libelle: {
//       type: String,
//       required: [true, 'Le libellé est obligatoire'],
//       trim: true,
//       index: true, // Index pour recherche rapide
//     },
//     numeroUnique: {
//       type: String,
//       //unique: true,
//       index: true,
//       required: true,
//     },
//     compteur: {
//       type: Number,
//       default: 1,
//       min: 1,
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// // 🎯 HOOK AVANT LA SAUVEGARDE
// libelleSchema.pre('save', async function(next) {
//   const Libelle = mongoose.model('Libelle');
  
//   // Vérifier si un libellé avec le même nom existe déjà
//   const libelleExistant = await Libelle.findOne({ 
//     libelle: this.libelle 
//   }).sort({ compteur: -1 }); // Récupérer celui avec le compteur le plus élevé
  
//   if (libelleExistant) {
//     // Si le libellé existe, incrémenter le compteur
//     this.compteur = libelleExistant.compteur + 1;
//     this.numeroUnique = libelleExistant.numeroUnique; // Garder le même numéro unique
//     console.log(`✅ Libellé existant trouvé. Compteur incrémenté à: ${this.compteur}`);
//   } else {
//     // Nouveau libellé : générer un numeroUnique
//     let unique = false;
//     let numeroUnique;
    
//     while (!unique) {
//       // Générer un numéro de 10 chiffres
//       numeroUnique = Math.floor(1000000000 + Math.random() * 9000000000).toString();
      
//       // Vérifier si ce numéro existe déjà
//       const existe = await Libelle.findOne({ numeroUnique });
      
//       if (!existe) {
//         unique = true;
//       }
//     }
    
//     this.numeroUnique = numeroUnique;
//     this.compteur = 1;
//     console.log('✅ Nouveau libellé. numeroUnique généré:', numeroUnique);
//   }
  
//   next();
// });

// // Index composé pour améliorer les performances
// libelleSchema.index({ libelle: 1, compteur: 1 });

// module.exports = mongoose.model('Libelle', libelleSchema);

















// const mongoose = require('mongoose');

// const libelleSchema = new mongoose.Schema(
//   {
//     libelle: {
//       type: String,
//       required: [true, 'Le libellé est obligatoire'],
//       trim: true,
//       index: true, // Index pour recherche rapide
//       // ⚠️ PAS de unique: true ici car on veut permettre les doublons
//     },
//     numeroUnique: {
//       type: String,
//       unique: true,
//       index: true,
//     },
//     compteur: {
//       type: Number,
//       default: 1,
//       min: 1,
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// // La logique de création/incrémentation est maintenant gérée dans le controller

// // Index composé pour améliorer les performances
// libelleSchema.index({ libelle: 1, compteur: 1 });

// module.exports = mongoose.model('Libelle', libelleSchema);










const mongoose = require('mongoose');

const libelleSchema = new mongoose.Schema(
  {
    libelle: {
      type: String,
      required: [true, 'Le libellé est obligatoire'],
      trim: true,
      index: true,
    },
    numeroUnique: {
      type: String,
      required: true,
      index: true, // ❌ PAS unique, car plusieurs occurrences partagent le même numéro
    },
    compteur: {
      type: Number,
      default: 1,
      min: 1,
    },
  },
  { timestamps: true }
);

// Index composé pour recherche rapide
libelleSchema.index({ libelle: 1, compteur: 1 });

module.exports = mongoose.model('Libelle', libelleSchema);
