// MongoDB schema for medical appointments - links a patient to a doctor
// records the date, time, reason and status of each appointment
const mongoose = require('mongoose');

const rendezvousSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: [true, 'Patient requis'] },
  medecin: { type: mongoose.Schema.Types.ObjectId, ref: 'Medecin', required: [true, 'Médecin requis'] },
  date: { type: Date, required: [true, 'Date requise'] },
  heure: { type: String, required: [true, 'Heure requise'] },
  motif: { type: String, required: [true, 'Motif requis'], trim: true },
  statut: {
    type: String,
    enum: ['planifié', 'confirmé', 'annulé', 'terminé'],
    default: 'planifié'
  },
  notes: { type: String, default: '' }
}, { timestamps: true });

rendezvousSchema.index({ date: 1 });
rendezvousSchema.index({ patient: 1 });
rendezvousSchema.index({ medecin: 1 });

module.exports = mongoose.model('Rendezvous', rendezvousSchema);
