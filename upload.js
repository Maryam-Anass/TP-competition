const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = './public/uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage =  multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) =>{
        const uniqueSuffix = DataTransfer.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed!'), false);
  }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fieldSize: 10 * 1024 *1024 }
});

const fileFilter = (req, file, cb) => {
    const allowedMimeTypes = ['application/pdf', 'video/mp4', 'video/mkv', 'video/quicktime'];

    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else{
        cb(new Error('Only PDF documents and MP$/MKV videos are allowed!'), false);
    }
};

module.exports = upload;