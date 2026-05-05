const express = require('express');
const cors = require('cors');
const path = require('path');
const config = require('./src/config/config');
const db = require('./src/database/db.config');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

db.mongoose.connect(db.url)
  .then(() => console.log('MongoDB connected'))
  .catch(err => { console.error('MongoDB connection error:', err); process.exit(1); });

require('./src/api/routes/routes')(app);

app.use(errorHandler);

app.listen(config.PORT, () => console.log(`Server running on port ${config.PORT}`));
