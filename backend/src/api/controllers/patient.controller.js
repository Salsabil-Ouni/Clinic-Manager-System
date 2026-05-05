const db = require('../../database/db.config');

exports.getAll = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    const query = {};
    if (search) {
      query.$or = [
        { nom:           { $regex: search, $options: 'i' } },
        { prenom:        { $regex: search, $options: 'i' } },
        { numeroDossier: { $regex: search, $options: 'i' } },
        { telephone:     { $regex: search, $options: 'i' } }
      ];
    }
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [patients, total] = await Promise.all([
      db.patients.find(query).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      db.patients.countDocuments(query)
    ]);
    res.json({ success: true, data: patients, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const patient = await db.patients.findById(req.params.id);
    if (!patient) return res.status(404).json({ success: false, message: 'Patient non trouvé' });
    res.json({ success: true, data: patient });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const patient = new db.patients(req.body);
    await patient.save();
    res.status(201).json({ success: true, data: patient });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const patient = await db.patients.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!patient) return res.status(404).json({ success: false, message: 'Patient non trouvé' });
    res.json({ success: true, data: patient });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const patient = await db.patients.findByIdAndDelete(req.params.id);
    if (!patient) return res.status(404).json({ success: false, message: 'Patient non trouvé' });
    res.json({ success: true, message: 'Patient supprimé' });
  } catch (err) { next(err); }
};
