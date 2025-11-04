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

const mongoose = require('mongoose');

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

module.exports = mongoose.model('Libelle', libelleSchema);