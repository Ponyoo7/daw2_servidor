//Librerias externas
import mongoose from "mongoose"
import express from 'express'
//Imports del proyecto(externo)
import { Autor } from "./models/autor.js";
import { Comentario } from "./models/comentario.js";
import librosRouter from "./routes/libros.js"
import autoresRouter from "./routes/autores.js"


//Conexión
mongoose.connect('mongodb://localhost:27017/libros', {
    authSource: "admin",
    user: "root",
    pass: "root"
}).then(() => console.log('Conectado a bd'));

let app = express();
app.use(express.json());
app.listen(8080);
console.log('App en puerto 8080')


app.use("/libros", librosRouter)
app.use("/autores", autoresRouter)
