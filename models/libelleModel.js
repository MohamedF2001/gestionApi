// ========================================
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

module.exports = mongoose.model('Libelle', libelleSchema);