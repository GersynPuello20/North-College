// controllers/studentController.js
const { db } = require('../firebase');

// Obtener lista de estudiantes (con paginación)
async function getStudents(page = 1, limit = 10) {
    const pageInt = Number(page);
    const limitInt = Number(limit);
    const snapshot = await db.collection('students').orderBy('created_at', 'desc').get();
    const students = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const total = students.length;
    const start = (pageInt - 1) * limitInt;
    const data = students.slice(start, start + limitInt);

    return {
        data,
        total,
        page: pageInt,
        pages: Math.ceil(total / limitInt)
    };
}

// Obtener estudiante por ID
async function getStudentById(id) {
    const doc = await db.collection('students').doc(id).get();
    if (!doc.exists) {
        return null;
    }
    return { id: doc.id, ...doc.data() };
}

// Buscar estudiantes
async function searchStudents(searchTerm) {
    const lowerTerm = searchTerm.toLowerCase();
    const snapshot = await db.collection('students').get();
    const results = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(student => {
            const values = [student.name, student.lastname, student.email, student.code, student.document];
            return values.some(value => value && value.toLowerCase().includes(lowerTerm));
        })
        .slice(0, 50);
    return results;
}

module.exports = {
    getStudents,
    getStudentById,
    searchStudents
};
