// routes/teachers.js
const express = require('express');
const teacherController = require('../controllers/teacherController');
const router = express.Router();

// Obtener lista de maestros
router.get('/', async (req, res) => {
    try {
        const page = req.query.page || 1;
        const limit = req.query.limit || 10;
        const result = await teacherController.getTeachers(page, limit);
        res.status(200).json(result);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Error al obtener maestros' });
    }
});

// Obtener maestro por ID
router.get('/:id', async (req, res) => {
    try {
        const teacher = await teacherController.getTeacherById(req.params.id);
        if (!teacher) {
            return res.status(404).json({ message: 'Maestro no encontrado' });
        }
        res.status(200).json(teacher);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Error al obtener maestro' });
    }
});

// Buscar maestros
router.get('/search/:term', async (req, res) => {
    try {
        const results = await teacherController.searchTeachers(req.params.term);
        res.status(200).json(results);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Error en la búsqueda' });
    }
});

module.exports = router;
