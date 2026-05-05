// controller for managing patients - CRUD operations for patients
const Patient = require('../models/Patient');

// function to retrieve all patients with pagination and search
// can filter by name, first name, file number or phone
exports.getAll = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    const query = {};
    if (search) {
      query.$or = [
        { nom: { $regex: search, $options: 'i' } },
        { prenom: { $regex: search, $options: 'i' } },
        { numeroDossier: { $regex: search, $options: 'i' } },
        { telephone: { $regex: search, $options: 'i' } }
      ];
    }
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [patients, total] = await Promise.all([
      Patient.find(query).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      Patient.countDocuments(query)
    ]);
    res.json({ success: true, data: patients, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
  } catch (err) { next(err); }
};

// function to find a specific patient by ID
// returns all patient information or 404 error
exports.getById = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return res.status(404).json({ success: false, message: 'Patient non trouvé' });
    res.json({ success: true, data: patient });
  } catch (err) { next(err); }
};

// function to create a new patient in the database
// validates the data with the Patient model schema
exports.create = async (req, res, next) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json({ success: true, data: patient });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

// function to modify information of an existing patient
// returns the updated data
exports.update = async (req, res, next) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!patient) return res.status(404).json({ success: false, message: 'Patient non trouvé' });
    res.json({ success: true, data: patient });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

// function to delete a patient from the database
// verifies that the patient exists before deleting it
exports.remove = async (req, res, next) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) return res.status(404).json({ success: false, message: 'Patient non trouvé' });
    res.json({ success: true, message: 'Patient supprimé' });
  } catch (err) { next(err); }
};
