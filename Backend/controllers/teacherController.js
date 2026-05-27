// controllers/teacherController.js
const { db } = require('../firebase');

// Obtener lista de maestros (con paginación)
async function getTeachers(page = 1, limit = 10) {
    const pageInt = Number(page);
    const limitInt = Number(limit);
    const snapshot = await db.collection('teachers').orderBy('created_at', 'desc').get();
    const teachers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const total = teachers.length;
    const start = (pageInt - 1) * limitInt;
    const data = teachers.slice(start, start + limitInt);

    return {
        data,
        total,
        page: pageInt,
        pages: Math.ceil(total / limitInt)
    };
}

// Obtener maestro por ID
async function getTeacherById(id) {
    const doc = await db.collection('teachers').doc(id).get();
    if (!doc.exists) {
        return null;
    }
    return { id: doc.id, ...doc.data() };
}

// Buscar maestros
async function searchTeachers(searchTerm) {
    const lowerTerm = searchTerm.toLowerCase();
    const snapshot = await db.collection('teachers').get();
    const results = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(teacher => {
            const values = [teacher.name, teacher.lastname, teacher.email, teacher.code, teacher.document];
            return values.some(value => value && value.toLowerCase().includes(lowerTerm));
        })
        .slice(0, 50);
    return results;
}

module.exports = {
    getTeachers,
    getTeacherById,
    searchTeachers
};
