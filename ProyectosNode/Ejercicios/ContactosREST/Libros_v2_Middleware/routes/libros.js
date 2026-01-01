import express from 'express'
import { Libro } from "../models/libro.js";
import { Autor } from "../models/autor.js";
import multer from 'multer';
import path from 'path';
// const validator = require('validator') // <-- YA NO ES NECESARIO

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });
const router = express.Router();


// FORMULARIO DE NUEVO LIBRO
router.get('/nuevo', async (req, res) => {
    try {
        const autores = await Autor.find();
        res.render('libros_nuevo', { autores });
    } catch (error) {
        console.error(error);
        res.render('error', { error: "Error cargando formulario de libro" });
    }
});

// LISTADO DE LIBROS 
router.get('/', async (_req, res) => {
    try {
        const libros = await Libro.find().populate('autor');
        res.render('libros_listado', { libros });
    } catch (error) {
        console.error(error);
        res.status(503).render('error', { error: "Error obteniendo el listado de libros" });
    }
});

// FICHA DE LIBRO 
router.get('/:id', async (req, res) => {
    try {
        const libro = await Libro.findById(req.params.id).populate('autor');
        if (!libro) return res.status(404).render('error', { error: 'Libro no encontrado' });
        res.render('libros_ficha', { libro });
    } catch (error) {
        console.error(error);
        res.status(503).render('error', { error: "Error buscando el libro por ID" });
    }
});

// FORMULARIO DE EDICIÓN 
router.get('/editar/:id', async (req, res) => {
    try {
        const libro = await Libro.findById(req.params.id).populate('autor');

        if (!libro) return res.status(404).render('error', { error: "Libro no encontrado" });

        const autores = await Autor.find();

        console.log(autores, libro)

        res.render('libros_editar', { libro, autores });

    } catch (error) {
        console.error(error);
        res.status(503).render('error', { error: "Error cargando formulario de edición" });
    }
});

// CREAR LIBRO (con portada) =
router.post('/nuevo', upload.single('portada'), async (req, res) => {
    const { body, file } = req;
    if (!body || Object.keys(body).length === 0)
        return res.status(403).render('error', { error: 'Se requieren datos para crear el libro' });

    const libroData = { ...body };
    if (file) libroData.portada = file.filename; // asignamos portada si se sube

    const libroCreado = new Libro(libroData);

    libroCreado.save().then(() => {
        res.redirect('/libros');
    }).catch(async (error) => {
        console.error(error)

        let errores = Object.keys(error.errors || {});
        let erroresFormulario = {};

        if (errores.length > 0) {
            errores.forEach(clave => {
                erroresFormulario[clave] = error.errors[clave].message
            });

            console.log(erroresFormulario)

            const autores = await Autor.find();
            return res.render('libros_nuevo', { autores, erroresFormulario, valores: body });
        } else {
            return res.status(503).render('error', { error: 'Unexpected' });
        }
    })

});

// ACTUALIZAR LIBRO (POST con portada, en lugar de PUT) 
router.post('/:id', upload.single('portada'), async (req, res) => {
    try {
        const { body, file } = req;

        const libroFound = await Libro.findById(req.params.id);
        if (!libroFound)
            return res.status(404).render('error', { error: 'Libro no encontrado' });

        const libroData = { ...body };
        if (file) libroData.portada = file.filename; // actualizamos portada si se sube

        // Agregamos { runValidators: true } para que Mongoose ejecute las validaciones
        await Libro.findByIdAndUpdate(req.params.id, libroData, { runValidators: true });

        res.redirect('/libros');
    } catch (error) {
        console.error(error);

        let errores = Object.keys(error.errors || {});
        let mensaje = "";

        // Manejo de errores de validación de Mongoose
        if (errores.length > 0) {
            errores.forEach(clave => {
                mensaje += `<p>${error.errors[clave].message}</p>`;
            });
            // 400 Bad Request: Error de validación del cliente
            return res.status(400).render('error', { error: mensaje });
        } else {
            // Error genérico
            return res.status(503).render('error', { error: 'Error modificando libro' });
        }
    }
});

// BORRAR LIBRO 
router.delete('/:id', async (req, res) => {
    try {
        const libroFound = await Libro.findById(req.params.id);
        if (!libroFound) return res.status(404).render('error', { error: "Libro no encontrado" });

        await Libro.findByIdAndDelete(req.params.id);
        res.redirect('/libros');
    } catch (error) {
        console.error(error);
        res.status(503).render('error', { error: "Error eliminando el libro" });
    }
});

// ELIMINAMOS LA FUNCIÓN validateBody

export default router;