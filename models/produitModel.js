// // ========================================
// // 📁 models/produitModel.js
// // ========================================
// const mongoose = require('mongoose');

// const produitSchema = new mongoose.Schema(
//   {
//     libelle: {
//       type: String,
//       required: [true, 'Le libellé est obligatoire'],
//       trim: true,
//     },
//     taille: {
//       type: String,
//       required: [true, 'La taille est obligatoire'],
//       trim: true,
//     },
//     couleur: {
//       type: String,
//       required: [true, 'La couleur est obligatoire'],
//       trim: true,
//     },
//     quantite: {
//       type: Number,
//       default: 1,
//       min: [0, 'La quantité ne peut pas être négative'],
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// // Index unique composé pour éviter les doublons (libelle + taille + couleur)
// produitSchema.index({ libelle: 1, taille: 1, couleur: 1 }, { unique: true });

// module.exports = mongoose.model('Produit', produitSchema);

// ========================================
// 📁 models/produitModel.js
// ========================================
const mongoose = require('mongoose');

const produitSchema = new mongoose.Schema(
  {
    libelle: {
      type: String,
      required: [true, 'Le libellé est obligatoire'],
      trim: true,
    },
    numeroUnique: {
      type: String,
      required: [true, 'Le numéro unique est obligatoire'],
      trim: true,
      index: true,
    },
    taille: {
      type: String,
      required: [true, 'La taille est obligatoire'],
      trim: true,
    },
    couleur: {
      type: String,
      required: [true, 'La couleur est obligatoire'],
      trim: true,
    },
    quantite: {
      type: Number,
      default: 1,
      min: [0, 'La quantité ne peut pas être négative'],
    },
  },
  {
    timestamps: true,
  }
);

// Index unique composé pour éviter les doublons (numeroUnique + taille + couleur)
produitSchema.index({ numeroUnique: 1, taille: 1, couleur: 1 }, { unique: true });

module.exports = mongoose.model('Produit', produitSchema);