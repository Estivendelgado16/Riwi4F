const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const migrationController = require('../controllers/migrationController');


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'src/uploads/'); 
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });


router.post('/upload-clients', upload.single('archivo'), migrationController.uploadClientes);

module.exports = router;
