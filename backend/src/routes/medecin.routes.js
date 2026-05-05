// routes for the doctors API - defines all available endpoints
// each route calls a corresponding controller function
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/medecin.controller');
const upload = require('../middleware/upload');

// GET - retrieve all doctors from the database
router.get('/', ctrl.getAll);
// GET - retrieve a specific doctor by their ID
router.get('/:id', ctrl.getById);
// POST - create a new doctor with optional photo upload
router.post('/', upload.single('photo'), ctrl.create);
// PUT - modify an existing doctor and can replace the photo
router.put('/:id', upload.single('photo'), ctrl.update);
// DELETE - delete a doctor and their photo if it exists
router.delete('/:id', ctrl.remove);

module.exports = router;
