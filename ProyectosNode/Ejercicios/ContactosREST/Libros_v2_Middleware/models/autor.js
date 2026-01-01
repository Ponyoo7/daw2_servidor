import mongoose from "mongoose"

const autorSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        minlength: 3,
        trim: true
    },
    fecha: {
        type: Date,
        required: true,
        min: 0,
        max: 2000,
    }
})

export const Autor = mongoose.model('autores', autorSchema);