require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');

const usuarios = [
    { usuario: 'nacho', password: '12345' },
    { usuario: 'pepe', password: 'pepe111' }
];

let app = express();

app.get('/', (req, res) => {
    res.send({ ok: true, resultado: "Bienvenido a la ruta de inicio" });
});

app.get('/protegido', (req, res) => {
    res.send({ ok: true, resultado: "Bienvenido a la zona protegida" });
});

app.get('/protegido', protegerRuta, (req, res) => {
    res.send({ ok: true, resultado: "Bienvenido a la zona protegida" });
});

app.post('/login', (req, res) => {
    let usuario = req.body.usuario;
    let password = req.body.password;

    let existeUsuario = usuarios.filter(u =>
        u.usuario == usuario && u.password == password);

    if (existeUsuario.length == 1)
        res.send({ ok: true, token: generarToken(usuario) });
    else
        res.send({ ok: false });
});

let protegerRuta = (req, res, next) => {
    let token = req.headers['authorization'];
    if (validarToken(token))
        next();
    else
        res.send({ ok: false, error: "Usuario no autorizado" });
};

let validarToken = (token) => {
    try {
        let resultado = jwt.verify(token.substring(7), secreto);
        return resultado;
    } catch (e) { }
};

let generarToken = login => {
    return jwt.sign({ login: login }, process.env.SECRETO, { expiresIn: "2 hours" });
};

app.listen(8080);