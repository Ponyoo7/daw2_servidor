import mongoose from "mongoose"

const comentariosSchema = new mongoose.Schema({
    fecha: {
        type: Date,
        required: true,
        default: Date.now
    },
    nick: {
        type: String,
        required: true,
        minlength: 3,
    },
    comentario: {
        type: String,
        required: true,
        minlength: 3,
    }
})

export const Comentario = mongoose.model('comentarios', comentariosSchema);