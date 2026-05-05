// MongoDB schema for doctors - defines the data structure
// each doctor has a name, first name, specialty, phone, email and photo
const mongoose = require('mongoose');

const medecinSchema = new mongoose.Schema({
  nom: { type: String, required: [true, 'Nom requis'], trim: true },
  prenom: { type: String, required: [true, 'Prénom requis'], trim: true },
  specialite: { type: String, required: [true, 'Spécialité requise'], trim: true },
  telephone: { type: String, trim: true },
  email: { type: String, trim: true, lowercase: true },
  photo: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Medecin', medecinSchema);
