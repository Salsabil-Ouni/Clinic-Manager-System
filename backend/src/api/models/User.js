const bcrypt = require('bcryptjs');

module.exports = (mongoose) => {
  const userSchema = new mongoose.Schema({
    username: { type: String, required: [true, 'Username requis'], unique: true, trim: true, lowercase: true },
    password: { type: String, required: [true, 'Mot de passe requis'], minlength: 6 },
    role:     { type: String, enum: ['admin', 'secretaire'], default: 'secretaire' }
  }, { timestamps: true });

  userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
  });

  userSchema.methods.comparePassword = function (plain) {
    return bcrypt.compare(plain, this.password);
  };

  userSchema.set('toJSON', {
    transform: (doc, ret) => { delete ret.__v; delete ret.password; return ret; }
  });

  return mongoose.model('User', userSchema);
};
