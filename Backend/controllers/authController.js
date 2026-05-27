// controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../database/config');

const SECRET_KEY = process.env.JWT_SECRET || 'tu_clave_secreta_aqui';

// Obtener información del usuario
async function getUserInfo(userId, role) {
    const connection = await pool.getConnection();
    try {
        const table = role === 'teacher' ? 'teachers' : 'students';
        const query = `SELECT id, name, lastname, email, code, document FROM ${table} WHERE id = ?`;
        const [result] = await connection.execute(query, [userId]);
        return result[0] || null;
    } finally {
        connection.release();
    }
}

// Actualizar perfil de usuario
async function updateUserProfile(userId, role, updateData) {
    const connection = await pool.getConnection();
    try {
        const table = role === 'teacher' ? 'teachers' : 'students';
        const fields = Object.keys(updateData).map(key => `${key} = ?`).join(', ');
        const values = Object.values(updateData);
        
        const query = `UPDATE ${table} SET ${fields} WHERE id = ?`;
        await connection.execute(query, [...values, userId]);
        
        return await getUserInfo(userId, role);
    } finally {
        connection.release();
    }
}

// Cambiar contraseña
async function changePassword(userId, role, oldPassword, newPassword) {
    const connection = await pool.getConnection();
    try {
        const table = role === 'teacher' ? 'teachers' : 'students';
        const query = `SELECT password FROM ${table} WHERE id = ?`;
        const [users] = await connection.execute(query, [userId]);
        
        if (users.length === 0) {
            throw new Error('Usuario no encontrado');
        }

        const isValid = await bcrypt.compare(oldPassword, users[0].password);
        if (!isValid) {
            throw new Error('Contraseña actual incorrecta');
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const updateQuery = `UPDATE ${table} SET password = ? WHERE id = ?`;
        await connection.execute(updateQuery, [hashedPassword, userId]);

        return { message: 'Contraseña actualizada exitosamente' };
    } finally {
        connection.release();
    }
}

module.exports = {
    getUserInfo,
    updateUserProfile,
    changePassword
};
