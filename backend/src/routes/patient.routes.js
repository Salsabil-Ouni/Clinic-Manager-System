// routes for the patients API - defines all endpoints for managing patients
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/patient.controller');

// GET - retrieve all patients with pagination and search
router.get('/', ctrl.getAll);
// GET - retrieve details of a specific patient by ID
router.get('/:id', ctrl.getById);
// POST - create a new patient in the database
router.post('/', ctrl.create);
// PUT - modify the information of an existing patient
router.put('/:id', ctrl.update);
// DELETE - delete a patient from the database
router.delete('/:id', ctrl.remove);

module.exports = router;
