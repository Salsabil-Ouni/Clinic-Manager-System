const path = require('path');
const fs = require('fs');
const db = require('../../database/db.config');

exports.getAll = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.specialite) filter.specialite = { $regex: req.query.specialite, $options: 'i' };
    const medecins = await db.medecins.find(filter).sort({ nom: 1 });
    res.json({ success: true, data: medecins });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const medecin = await db.medecins.findById(req.params.id);
    if (!medecin) return res.status(404).json({ success: false, message: 'Médecin non trouvé' });
    res.json({ success: true, data: medecin });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = `/uploads/${req.file.filename}`;
    const medecin = new db.medecins(data);
    await medecin.save();
    res.status(201).json({ success: true, data: medecin });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.photo = `/uploads/${req.file.filename}`;
      const old = await db.medecins.findById(req.params.id);
      if (old?.photo) {
        const oldPath = path.join(__dirname, '../../../', old.photo);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
    }
    const medecin = await db.medecins.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!medecin) return res.status(404).json({ success: false, message: 'Médecin non trouvé' });
    res.json({ success: true, data: medecin });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const medecin = await db.medecins.findByIdAndDelete(req.params.id);
    if (!medecin) return res.status(404).json({ success: false, message: 'Médecin non trouvé' });
    if (medecin.photo) {
      const filePath = path.join(__dirname, '../../../', medecin.photo);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    res.json({ success: true, message: 'Médecin supprimé' });
  } catch (err) { next(err); }
};
