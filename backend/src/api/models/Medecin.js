module.exports = (mongoose) => {
  const medecinSchema = new mongoose.Schema({
    nom:        { type: String, required: [true, 'Nom requis'], trim: true },
    prenom:     { type: String, required: [true, 'Prénom requis'], trim: true },
    specialite: { type: String, required: [true, 'Spécialité requise'], trim: true },
    telephone:  { type: String, trim: true },
    email:      { type: String, trim: true, lowercase: true },
    photo:      { type: String, default: null }
  }, { timestamps: true });

  medecinSchema.set('toJSON', {
    virtuals: true,
    transform: (doc, ret) => { delete ret.__v; return ret; }
  });

  return mongoose.model('Medecin', medecinSchema);
};
