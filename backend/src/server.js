// main Express server file - configures and launches the application
// MongoDB connection and registration of all routes
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// import of routes for different entities
const patientRoutes = require('./routes/patient.routes');
const rendezvousRoutes = require('./routes/rendezvous.routes');
const medecinRoutes = require('./routes/medecin.routes');
const errorHandler = require('./middleware/errorHandler');

const path = require('path');
const app = express();

// middleware to accept cross-origin requests and JSON parsing
app.use(cors());
app.use(express.json());
// serve uploaded files from the uploads folder
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// MongoDB connection with mongoose
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => { console.error('MongoDB connection error:', err); process.exit(1); });

// register the routes for each API entity
app.use('/api/patients', patientRoutes);
app.use('/api/rendezvous', rendezvousRoutes);
app.use('/api/medecins', medecinRoutes);

// health check route to verify that the server is operational
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// middleware for handling errors globally
app.use(errorHandler);

// start the server on the defined port or 3000 by default
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
