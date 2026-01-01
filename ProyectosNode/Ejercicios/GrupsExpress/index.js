// Librerías externas
import mongoose from "mongoose"; // Librería para modelar objetos de MongoDB
import express from 'express'; // Framework web para Node.js

// Imports de rutas del proyecto
import cuadrosRouter from "./routes/cuadros.route.js";
import exposicionesRouter from "./routes/exposiciones.route.js";
import museosRouter from "./routes/museos.route.js";
import pintoresRouter from "./routes/pintores.route.js";
import authRouter from "./routes/auth.js";

// Conexión a la base de datos MongoDB
mongoose.connect('mongodb://localhost:27017/exposiciones', {
    authSource: "admin",
    user: "root",
    pass: "root"
}).then(() => console.log('Conectado a la base de datos'));

// Inicialización de la aplicación Express
let app = express();

// Middleware para parsear JSON y datos de formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Iniciar el servidor en el puerto 8080
app.listen(8080);
console.log('Aplicación escuchando en el puerto 8080');

// Asociación de rutas a la aplicación
app.use("/cuadros", cuadrosRouter);
app.use("/exposiciones", exposicionesRouter);
app.use("/museos", museosRouter);
app.use("/pintores", pintoresRouter);
app.use("/auth", authRouter);
