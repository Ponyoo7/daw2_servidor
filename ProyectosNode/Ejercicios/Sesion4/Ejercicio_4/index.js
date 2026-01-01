//Librerias externas
import mongoose from "mongoose"
//Imports del proyecto(externo)
import { Libro } from "./models/libro.js";
import { Autor } from "./models/autor.js";
import { Comentario } from "./models/comentario.js";


//Conexión
mongoose.connect('mongodb://localhost:27017/libros', {
    authSource: "admin",
    user: "root",
    pass: "root"
});

//definir

const libros = [
    {
        titulo: "El capitan Alatriste",
        editorial: "Alfaguara",
        precio: 15,
        autor: "68e4001a9ef2ecf149ea57d5"
    },
    {
        titulo: "El juego de Ender",
        editorial: "Ediciones B",
        precio: 8.95,
        autor: "68e4001a9ef2ecf149ea57d5"
    },
]

Libro.create(libros).then(res => {
    console.log(res)
}).catch(error => {
    console.error(error)
})

//Método genérico
Libro.find({ precio: { $gte: 10, $lte: 20 }})
    .then(console.log).catch(console.error);

//findById
Libro.findById('68e3f4dbf1922a9b95b153c9')
.then(console.log).catch(console.error);

//findByIdRemove
Libro.findByIdAndDelete('68e3f4dbf1922a9b95b153c9')
.then(console.log).catch(console.error);

//Modificar
Libro.findByIdAndUpdate('68e3f7a8c8e045cde6c52f58',{$set: {precio: 20}})
.then(console.log).catch(console.error);

//Añadir autor
const autores = [
    {
        nombre: "Gabriel García Márquez",
        fecha: new Date("1927-03-06")
    },
    {
        nombre: "Jorge Luis Borges",
        fecha: new Date("1899-08-02")
    },
]


Autor.create(autores).then(res => {
    console.log(res)
}).catch(error => {
    console.error(error)
}) 

//Añadir comentarios 

const comentarios = [
    {
        nick: "lectorFan87",
        comentario: "Una historia apasionante, llena de honor y aventura.",
        libro: "68e405b53428a6b47e8d7963" 
    },
    {
        nick: "ana_books",
        comentario: "El ritmo es excelente y los personajes están muy bien construidos.",
        libro: "68e405b53428a6b47e8d7962"
    },
]

Comentario.create(comentarios).then(res => {
    console.log(res)
}).catch(error => {
    console.error(error)
}) 

//Consultas

Libro.find()
    .select('id titulo precio')
    .sort({ precio: 1 })
    .limit(3)
    .exec()
    .then(libros => {
        console.log("=== Tres libros más baratos ===");
        console.log(libros);
    })
    .catch(console.error);

Libro.find({ precio: { $lte: 10 }})
.populate({ path: "autor", select: 'nombre' }).select("autor").lean().exec()
.then(console.log)
