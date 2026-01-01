import mongoose from "mongoose"

const librosSchema = new mongoose.Schema({
    titulo:{
        type: String,
        required: true,
        minlength: 3,
        trim: true
    },
    editorial:{
        type: String,
        required: true,
        minlength: 3,
        trim: true
    },
    precio:{
        type: Number,
        required: true,
        min: 0,
    },
    autor:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'autores',
    },
    comentario:{
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'comentarios',
    }
})

export const Libro = mongoose.model('libros', librosSchema);
