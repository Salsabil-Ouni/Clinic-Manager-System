// controller for managing medical appointments
const Rendezvous = require('../models/Rendezvous');

// function to retrieve all appointments with filter by date, patient or doctor
// populate brings the info of the patient and doctor associated with the appointment
exports.getAll = async (req, res, next) => {
  try {
    const { dateDebut, dateFin, patientId, medecinId, statut } = req.query;
    const query = {};
    if (dateDebut || dateFin) {
      query.date = {};
      if (dateDebut) query.date.$gte = new Date(dateDebut);
      if (dateFin) query.date.$lte = new Date(new Date(dateFin).setHours(23, 59, 59));
    }
    if (patientId) query.patient = patientId;
    if (medecinId) query.medecin = medecinId;
    if (statut) query.statut = statut;

    const rendezvous = await Rendezvous.find(query)
      .populate('patient', 'nom prenom numeroDossier telephone')
      .populate('medecin', 'nom prenom specialite')
      .sort({ date: 1, heure: 1 });
    res.json({ success: true, data: rendezvous });
  } catch (err) { next(err); }
};

// function to find an appointment by ID with patient and doctor details
// populate loads the complete information of the associated patient and doctor
exports.getById = async (req, res, next) => {
  try {
    const rdv = await Rendezvous.findById(req.params.id)
      .populate('patient')
      .populate('medecin');
    if (!rdv) return res.status(404).json({ success: false, message: 'Rendez-vous non trouvé' });
    res.json({ success: true, data: rdv });
  } catch (err) { next(err); }
};

// function to retrieve all appointments of a specific patient
// useful for displaying the patient's appointment history
exports.getByPatient = async (req, res, next) => {
  try {
    const rdvs = await Rendezvous.find({ patient: req.params.patientId })
      .populate('medecin', 'nom prenom specialite')
      .sort({ date: -1 });
    res.json({ success: true, data: rdvs });
  } catch (err) { next(err); }
};

// function to create a new medical appointment
// validates that the date is not in the past before saving
exports.create = async (req, res, next) => {
  try {
    if (new Date(req.body.date) < new Date().setHours(0, 0, 0, 0)) {
      return res.status(400).json({ success: false, message: 'La date du rendez-vous ne peut pas être dans le passé' });
    }
    const rdv = new Rendezvous(req.body);
    await rdv.save();
    await rdv.populate('patient', 'nom prenom numeroDossier');
    await rdv.populate('medecin', 'nom prenom specialite');
    res.status(201).json({ success: true, data: rdv });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

// function to modify an existing appointment
// returns the updated data with patient and doctor information
exports.update = async (req, res, next) => {
  try {
    const rdv = await Rendezvous.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate('patient', 'nom prenom numeroDossier')
      .populate('medecin', 'nom prenom specialite');
    if (!rdv) return res.status(404).json({ success: false, message: 'Rendez-vous non trouvé' });
    res.json({ success: true, data: rdv });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
    next(err);
  }
};

// function to check if a doctor is available at a specific date and time
// checks for appointment conflicts before allowing a reservation
exports.checkAvailability = async (req, res, next) => {
  try {
    const { medecinId, date, heure, excludeId } = req.query;
    if (!medecinId || !date || !heure) {
      return res.status(400).json({ success: false, message: 'medecinId, date et heure requis' });
    }
    const query = {
      medecin: medecinId,
      date: new Date(date),
      heure,
      statut: { $nin: ['annulé'] }
    };
    if (excludeId) query._id = { $ne: excludeId };
    const conflict = await Rendezvous.findOne(query).populate('patient', 'nom prenom');
    res.json({ success: true, available: !conflict, conflict: conflict || null });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const rdv = await Rendezvous.findByIdAndDelete(req.params.id);
    if (!rdv) return res.status(404).json({ success: false, message: 'Rendez-vous non trouvé' });
    res.json({ success: true, message: 'Rendez-vous supprimé' });
  } catch (err) { next(err); }
};
