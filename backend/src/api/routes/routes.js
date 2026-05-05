const upload = require('../../middleware/upload');
const protect = require('../../middleware/protect');
const authCtrl = require('../controllers/auth.controller');
const patientCtrl = require('../controllers/patient.controller');
const medecinCtrl = require('../controllers/medecin.controller');
const rendezvousCtrl = require('../controllers/rendezvous.controller');

module.exports = (app) => {
  app.post('/api/auth/register', authCtrl.register);
  app.post('/api/auth/login', authCtrl.login);
  app.get('/api/auth/me', protect, authCtrl.me);

  app.get('/api/patients', protect, patientCtrl.getAll);
  app.get('/api/patients/:id', protect, patientCtrl.getById);
  app.post('/api/patients', protect, upload.single('photo'), patientCtrl.create);
  app.put('/api/patients/:id', protect, upload.single('photo'), patientCtrl.update);
  app.delete('/api/patients/:id', protect, patientCtrl.remove);

  app.get('/api/medecins', protect, medecinCtrl.getAll);
  app.get('/api/medecins/:id', protect, medecinCtrl.getById);
  app.post('/api/medecins', protect, upload.single('photo'), medecinCtrl.create);
  app.put('/api/medecins/:id', protect, upload.single('photo'), medecinCtrl.update);
  app.delete('/api/medecins/:id', protect, medecinCtrl.remove);

  app.get('/api/rendezvous', protect, rendezvousCtrl.getAll);
  app.get('/api/rendezvous/check-availability', protect, rendezvousCtrl.checkAvailability);
  app.get('/api/rendezvous/patient/:patientId', protect, rendezvousCtrl.getByPatient);
  app.get('/api/rendezvous/:id', protect, rendezvousCtrl.getById);
  app.post('/api/rendezvous', protect, rendezvousCtrl.create);
  app.put('/api/rendezvous/:id', protect, rendezvousCtrl.update);
  app.delete('/api/rendezvous/:id', protect, rendezvousCtrl.remove);

  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
};
