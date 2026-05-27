// routes/students.js
const express = require('express');
const studentController = require('../controllers/studentController');
const router = express.Router();

// Middleware para verificar autenticación (básico)
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Token no proporcionado' });
    }
    // Aquí iría la lógica de verificación del token
    next();
};

// Obtener lista de estudiantes
router.get('/', async (req, res) => {
    try {
        const page = req.query.page || 1;
        const limit = req.query.limit || 10;
        const result = await studentController.getStudents(page, limit);
        res.status(200).json(result);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Error al obtener estudiantes' });
    }
});

// Obtener estudiante por ID
router.get('/:id', async (req, res) => {
    try {
        const student = await studentController.getStudentById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Estudiante no encontrado' });
        }
        res.status(200).json(student);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Error al obtener estudiante' });
    }
});

// Buscar estudiantes
router.get('/search/:term', async (req, res) => {
    try {
        const results = await studentController.searchStudents(req.params.term);
        res.status(200).json(results);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Error en la búsqueda' });
    }
});

module.exports = router;
