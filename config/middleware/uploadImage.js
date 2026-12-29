const multer = require('multer');

// Vercel rejects requests over 4.5 MB, so larger photos are turned away here.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Invalid image file'));
  },
}).single('image');

// Puts an uploaded image in req.file, or answers with what was wrong with it.
module.exports = (req, res, next) => {
  upload(req, res, (err) => {
    if (err) {
      const tooLarge = err.code === 'LIMIT_FILE_SIZE';
      res.status(400).json({
        message: tooLarge ? 'Image is too large' : 'Invalid image file',
      });
      return;
    }
    next();
  });
};
