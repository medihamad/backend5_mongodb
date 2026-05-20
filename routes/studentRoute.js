const { createStudent, getStudents } = require('../controllers/studentController');
const express = require('express');
const router = express.Router();

router.post('/students', createStudent);
router.get('/students', getStudents)


module.exports = router;