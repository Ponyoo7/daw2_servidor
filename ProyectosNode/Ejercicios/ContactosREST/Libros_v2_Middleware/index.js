// Librerias externas
import mongoose from "mongoose"
import express from 'express'
import nunjucks from 'nunjucks'
import { fileURLToPath } from 'url';
import path, { dirname } from 'path';
import methodOverride from 'method-override';

// Determinar __dirname para ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Imports del proyecto
import { Autor } from "./models/autor.js";
import { Comentario } from "./models/comentario.js";
import librosRouter from "./routes/libros.js"
import autoresRouter from "./routes/autores.js"


// Conexión a la BD
mongoose.connect('mongodb://localhost:27017/libros', {
  authSource: "admin",
  user: "root",
  pass: "root"
}).then(() => console.log('Conectado a bd'));

let app = express();

// ---------------------------------------------------------------------
// 1. CONFIGURACIÓN DE NUNJUCKS COMO MOTOR DE PLANTILLAS
// ---------------------------------------------------------------------
nunjucks.configure('views', { // 'views' es la carpeta donde están las plantillas
  autoescape: true,
  express: app
});

// Asignación del motor de plantillas
app.set('view engine', 'njk');


// ---------------------------------------------------------------------
// 2. MIDDLEWARES (Orden importante)
// ---------------------------------------------------------------------

// Middleware para peticiones POST y PUT (procesa JSON en el body)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'))

// Middleware de contenido estático: Carga Bootstrap desde node_modules
// Los archivos de Bootstrap estarán accesibles en la raíz (/)
app.use(express.static(path.join(__dirname, '/node_modules/bootstrap/dist')));


// Middleware para soportar PUT y DELETE vía formulario
app.use(methodOverride((req, res) => {
  if (req.body && typeof req.body === 'object' && '_method' in req.body) {
    const method = req.body._method;
    delete req.body._method;
    return method;
  }
}));

// Middleware para enrutadores
app.use("/libros", librosRouter)
app.use("/autores", autoresRouter)


// ---------------------------------------------------------------------
// 3. Puesta en marcha del servidor
// ---------------------------------------------------------------------
app.listen(8080);
console.log('App en puerto 8080')
