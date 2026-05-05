const config = require('../config/config');
const mongoose = require('mongoose');

mongoose.Promise = global.Promise;
mongoose.set('strictQuery', false);

const db = {};
db.mongoose = mongoose;
db.url = config.DB_URL;
db.patients = require('../api/models/Patient')(mongoose);
db.medecins = require('../api/models/Medecin')(mongoose);
db.rendezvous = require('../api/models/Rendezvous')(mongoose);
db.users = require('../api/models/User')(mongoose);
    
module.exports = db;
