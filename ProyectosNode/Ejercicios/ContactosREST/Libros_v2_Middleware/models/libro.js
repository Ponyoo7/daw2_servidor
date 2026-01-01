import mongoose from "mongoose"

const librosSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: [true, 'El título es obligatorio'],
        minlength: [3, 'El título debe tener al menos 3 caracteres'],
        trim: true
    },
    editorial: {
        type: String,
        required: [true, 'La editorial es obligatoria'],
        minlength: [3, 'La editorial debe tener al menos 3 caracteres'],
        trim: true
    },
    precio: {
        type: Number,
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio no puede ser negativo']
    },
    autor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'autores',
        required: [true]
    },
    comentario: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'comentarios'
    },
    portada: {
        type: String,
        default: null
    }
})

export const Libro = mongoose.model('libros', librosSchema)
