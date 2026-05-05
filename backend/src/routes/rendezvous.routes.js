// Routes pour l'API des rendez-vous - gere tout les operations sur les appointments
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/rendezvous.controller');

// GET - recupere tout les rendez-vous avec filtre optionel
router.get('/', ctrl.getAll);
// GET - verife la disponibilite d'un medecin a une date et heure
router.get('/check-availability', ctrl.checkAvailability);
// GET - recupere tout les rendez-vous d'un patient specifique
router.get('/patient/:patientId', ctrl.getByPatient);
// GET - recupere les details d'un rendez-vous specifique par ID
router.get('/:id', ctrl.getById);
// POST - creer un nouveau rendez-vous medical
router.post('/', ctrl.create);
// PUT - modifie un rendez-vous existant
router.put('/:id', ctrl.update);
// DELETE - suprimer un rendez-vous medical
router.delete('/:id', ctrl.remove);

module.exports = router;
