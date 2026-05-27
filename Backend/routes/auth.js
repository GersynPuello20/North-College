// routes/auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, admin } = require('../firebase');

const router = express.Router();
const SECRET_KEY = process.env.JWT_SECRET || 'tu_clave_secreta_aqui';

function userCollection(role) {
    return db.collection(role === 'teacher' ? 'teachers' : 'students');
}

async function userExists(collectionRef, email, document, code) {
    const [byEmail, byDocument, byCode] = await Promise.all([
        collectionRef.where('email', '==', email).get(),
        collectionRef.where('document', '==', document).get(),
        collectionRef.where('code', '==', code).get()
    ]);
    return byEmail.size > 0 || byDocument.size > 0 || byCode.size > 0;
}

// Registro
router.post('/register', async (req, res) => {
    try {
        const { name, lastname, document, code, email, password, role } = req.body;

        if (!name || !lastname || !document || !code || !email || !password || !role) {
            return res.status(400).json({ message: 'Todos los campos son requeridos' });
        }

        const collectionRef = userCollection(role);
        const exists = await userExists(collectionRef, email, document, code);

        if (exists) {
            return res.status(400).json({ message: 'El usuario ya existe' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userData = {
            name,
            lastname,
            document,
            code,
            email,
            password: hashedPassword,
            role,
            created_at: admin.firestore.FieldValue.serverTimestamp(),
            updated_at: admin.firestore.FieldValue.serverTimestamp()
        };

        const userRef = await collectionRef.add(userData);
        res.status(201).json({ message: 'Usuario registrado exitosamente', id: userRef.id });
    } catch (error) {
        console.error('Error en registro:', error);
        res.status(500).json({ message: 'Error en el servidor' });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({ message: 'Email, contraseña y rol son requeridos' });
        }

        const collectionRef = userCollection(role);
        const snapshot = await collectionRef.where('email', '==', email).limit(1).get();

        if (snapshot.empty) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }

        const userDoc = snapshot.docs[0];
        const user = userDoc.data();

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }

        const token = jwt.sign(
            { id: userDoc.id, email: user.email, role },
            SECRET_KEY,
            { expiresIn: '24h' }
        );

        await db.collection('sessions').add({
            user_id: userDoc.id,
            user_type: role,
            login_time: admin.firestore.FieldValue.serverTimestamp(),
            ip_address: req.ip || null
        });

        res.status(200).json({
            message: 'Login exitoso',
            token,
            user: {
                id: userDoc.id,
                name: user.name,
                lastname: user.lastname,
                email: user.email,
                role
            }
        });
    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({ message: 'Error en el servidor' });
    }
});

// Verificar token
router.get('/verify', (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Token no proporcionado' });
        }
        const decoded = jwt.verify(token, SECRET_KEY);
        res.status(200).json({ message: 'Token válido', user: decoded });
    } catch (error) {
        res.status(401).json({ message: 'Token inválido' });
    }
});

module.exports = router;
