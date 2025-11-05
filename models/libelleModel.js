// // ========================================
// // 📁 models/libelleModel.js
// // ========================================
// const mongoose = require('mongoose');

// const libelleSchema = new mongoose.Schema(
//   {
//     libelle: {
//       type: String,
//       required: [true, 'Le libellé est obligatoire'],
//       unique: true,
//       trim: true,
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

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