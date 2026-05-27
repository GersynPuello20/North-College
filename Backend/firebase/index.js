const admin = require('firebase-admin');
const path = require('path');
require('dotenv').config();

const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || path.join(__dirname, '../firebase-service-account.json');
let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
} else {
    try {
        serviceAccount = require(path.resolve(serviceAccountPath));
    } catch (error) {
        throw new Error(`No se pudo cargar el service account de Firebase. Revisa FIREBASE_SERVICE_ACCOUNT_PATH en .env y coloca el archivo JSON en la ruta correcta: ${serviceAccountPath}`);
    }
}

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

const db = admin.firestore();

module.exports = {
    admin,
    db
};
