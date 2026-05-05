// controller for managing doctors - CRUD operations
// imports for file manipulation and accessing the model
const path = require('path');
const fs = require('fs');
const Medecin = require('../models/Medecin');

// function to retrieve all doctors with optional filter by specialty
// returns an array of doctors sorted by name
exports.getAll = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.specialite) filter.specialite = { $regex: req.query.specialite, $options: 'i' };
    const medecins = await Medecin.find(filter).sort({ nom: 1 });
    res.json({ success: true, data: medecins });
  } catch (err) { next(err); }
};

// function to find a doctor by their unique ID
// returns the complete doctor details or 404 error if not found
exports.getById = async (req, res, next) => {
  try {
    const medecin = await Medecin.findById(req.params.id);
    if (!medecin) return res.status(404).json({ success: false, message: 'Médecin non trouvé' });
    res.json({ success: true, data: medecin });
  } catch (err) { next(err); }
};

// function to create a new doctor with optional photo upload
// validates the data and saves to MongoDB database
exports.create = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = `/uploads/${req.file.filename}`;
    const medecin = new Medecin(data);
    await medecin.save();
    res.status(201).json({ success: true, data: medecin });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

// function to modify information of an existing doctor
// can replace the photo and delete the old one from the folder if it exists
exports.update = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.photo = `/uploads/${req.file.filename}`;
      const old = await Medecin.findById(req.params.id);
      if (old?.photo) {
        const oldPath = path.join(__dirname, '../../', old.photo);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
    }
    const medecin = await Medecin.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!medecin) return res.status(404).json({ success: false, message: 'Médecin non trouvé' });
    res.json({ success: true, data: medecin });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

// function to delete a doctor from the database
// also delete the photo from server if it exists
exports.remove = async (req, res, next) => {
  try {
    const medecin = await Medecin.findByIdAndDelete(req.params.id);
    if (!medecin) return res.status(404).json({ success: false, message: 'Médecin non trouvé' });
    if (medecin.photo) {
      const filePath = path.join(__dirname, '../../', medecin.photo);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    res.json({ success: true, message: 'Médecin supprimé' });
  } catch (err) { next(err); }
};
