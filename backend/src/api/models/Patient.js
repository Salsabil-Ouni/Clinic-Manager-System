module.exports = (mongoose) => {
  const patientSchema = new mongoose.Schema({
    nom:           { type: String, required: [true, 'Nom requis'], trim: true },
    prenom:        { type: String, required: [true, 'Prénom requis'], trim: true },
    dateNaissance: { type: Date,   required: [true, 'Date de naissance requise'] },
    telephone:     { type: String, required: [true, 'Téléphone requis'], trim: true },
    email:         { type: String, trim: true, lowercase: true },
    adresse:       { type: String, trim: true },
    numeroDossier: { type: String, unique: true, trim: true },
    photo:         { type: String, default: null },
    notes:         { type: String, default: '' }
  }, { timestamps: true });

  patientSchema.pre('save', async function (next) {
    if (!this.numeroDossier) {
      const count = await mongoose.model('Patient').countDocuments();
      this.numeroDossier = `PAT-${String(count + 1).padStart(4, '0')}`;
    }
    next();
  });

  patientSchema.set('toJSON', {
    virtuals: true,
    transform: (doc, ret) => { delete ret.__v; return ret; }
  });

  return mongoose.model('Patient', patientSchema);
};
