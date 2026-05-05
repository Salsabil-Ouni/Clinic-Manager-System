// middleware for handling file uploads (photos)
// uses multer to manage files sent by clients
const multer = require('multer');
const path = require('path');

// configuration of file storage on disk
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    // generates a unique name with the current timestamp
    cb(null, `medecin-${Date.now()}${ext}`);
  }
});

// filter to only accept image files
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) cb(null, true);
  else cb(new Error('Only images are accepted'), false);
};

// export the multer configuration with 2MB size limit
module.exports = multer({ storage, fileFilter, limits: { fileSize: 2 * 1024 * 1024 } });
