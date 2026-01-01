import mongoose from "mongoose"

import { Libro } from "./models/libro.js";
import { Autor } from "./models/autor.js";
import { Comentario } from "./models/comentario.js";


mongoose.connect('mongodb://localhost:27017/libros', {
    authSource: "admin",
    user: "root",
    pass: "root"
}).then(() => console.log('Conectado a bd'));


const busquedaPorEditorial = async (editorial) => {
  try {
    return await Libro.find({ editorial }).select("titulo editorial");
  } catch (error) {
    console.error(error)
  }
}

const rangoPrecios = async (precioMin, precioMax) => {
  try{
    return await Libro.find({ precio : {$gte: precioMin, $lte: precioMax}} )
      .sort({precio : -1})
  } catch(error){
    console.error(error)
  }
}

const librosComentarios = async () => {
  try{
    return await Libro.find({
      $or: [
        { comentarios: { $exists: false }},    
        { comentarios: { $size: 0 }}
      ]
    })  
  } catch(error){
    console.error(error)
  }
}

const actualizarPrecio = async (editorial) => {
  try{
     await Libro.updateMany({ editorial }, {
      $mul: {
        precio: 1.10
      }
    })

    return await Libro.find({ editorial })
  } catch (error){
    console.log(error)
  }
}

const anyoAutor = async (anyoMin, anyoMax) => {
  try {
    const autores = await Autor.find({
      fecha: { $gte: anyoMin, $lte: anyoMax }
    }).select('_id');

    const autorIds = autores.map(a => a._id);

    return await Libro.find({ autor: { $in: autorIds } }).populate('autor');

  } catch (error) {
    console.log(error)
  }
}

const comentariosLibro = async (libroId) => {
  try {
    return await Libro.findById(libroId).populate('comentarios').select('titulo')
  } catch (error) {
    console.log(error)
  }
}


