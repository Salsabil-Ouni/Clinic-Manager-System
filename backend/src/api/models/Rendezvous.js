module.exports = (mongoose) => {
  const rendezvousSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: [true, 'Patient requis'] },
    medecin: { type: mongoose.Schema.Types.ObjectId, ref: 'Medecin', required: [true, 'Médecin requis'] },
    date:    { type: Date,   required: [true, 'Date requise'] },
    heure:   { type: String, required: [true, 'Heure requise'] },
    motif:   { type: String, required: [true, 'Motif requis'], trim: true },
    statut:  { type: String, enum: ['planifié', 'confirmé', 'annulé', 'terminé'], default: 'planifié' },
    notes:   { type: String, default: '' }
  }, { timestamps: true });

  rendezvousSchema.index({ date: 1 });
  rendezvousSchema.index({ patient: 1 });
  rendezvousSchema.index({ medecin: 1 });

  rendezvousSchema.set('toJSON', {
    virtuals: true,
    transform: (doc, ret) => { delete ret.__v; return ret; }
  });

  return mongoose.model('Rendezvous', rendezvousSchema);
};
