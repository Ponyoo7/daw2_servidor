import express from 'express';
import { generarToken } from '../utils/auth.js';

const router = express.Router();

// Array estático de usuarios registrados
// En producción, estos datos estarían en una base de datos con contraseñas hasheadas
const usuarios = [
    { usuario: 'admin', password: 'admin123', rol: 'admin' },
    { usuario: 'editor', password: 'editor123', rol: 'editor' }
];

router.post('/login', (req, res) => {
    const { usuario, password } = req.body;

    // Buscar si existe un usuario con esas credenciales
    const usuarioEncontrado = usuarios.find(u =>
        u.usuario === usuario && u.password === password
    );

    if (usuarioEncontrado) {
        // Credenciales válidas: devolver token JWT
        res.status(200).json({
            token: generarToken(usuarioEncontrado.usuario, usuarioEncontrado.rol)
        });
    } else {
        // Credenciales incorrectas
        res.status(401).json({
            error: 'Usuario o contraseña incorrectos'
        });
    }
});

export default router;
