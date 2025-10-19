const express = require('express');
const router = express.Router();
const { listarEstudiantes } = require('../controllers/estudiantesController');

router.get('/', listarEstudiantes);

module.exports = router;
