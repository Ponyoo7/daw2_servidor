import express from 'express'
import { Libro } from "../models/libro.js";

const router = express.Router();

router.get('/', async (_req, res) => {
    try {
        const libros = await Libro.find();

        res.status(200).send(libros)
        
    } catch (error) {
        res.status(503).send({ error: "Error obteniendo libros" });
    }
})

//Buscar libros por editorial
router.get('/editorial/:editorial', async (req, res) => {
    const { editorial } = req.params

    try {
        const libros = await Libro.find({ editorial }).select("titulo editorial");

        res.status(200).send(libros)
        
    } catch (error) {
        res.status(503).send({ error: "Error obteniendo libros" });
    }
})


router.get('/:id', async (req, res) => {
    const { id } = req.params
    console.log('gdfdf')

    try {
        const libro = await Libro.findById(id)

        if (!libro) 
            return res.status(404).send({ error: 'Libro no encontrado'})

        res.status(200).send(libro)

    } catch (error) {
        res.status(503).send({ error: "Error obteniendo libros" });
    }
});

router.post('/', async (req, res) => {
    try {
        const { body } = req

        if (!body)
            return res.status(403).send({ error: 'Se requieren datos para crear el libro'})

        const bodyIsValid = validateBody(body)

        if (!bodyIsValid)
            return res.status(403).send({ error: 'Datos no validos'})


        const libroCreado = new Libro({
          ...body
        })

        const libro = await libroCreado.save()

        res.status(200).send(libro)

    } catch {
        res.status(503).send({ error: "Error creando libro" });
    }
})

router.put('/:id', async (req, res) => {
    try {
        const { body } = req
        const { id } = req.params

        if (!body)
            return res.status(403).send({ error: 'Se requieren datos para modificar el libro'})

        const bodyIsValid = validateBody(body)

        if (!bodyIsValid)
            return res.status(403).send({ error: 'Datos no validos'})

        const libroFound = await Libro.findById(id)

        if(!libroFound)
            return res.status(404).send({ error: "Libro no encontrado" })

        const libro = await Libro.findByIdAndUpdate(id, { ...body })

        res.status(200).send(libro)

    } catch(error) {
        console.error(error)
        res.status(503).send({ error: "Error modificando el libro" });
    }
})

router.delete('/:id', async (req, res) => {
   try {
        const { id } = req.params

        const libroFound = await Libro.findById(id)

        if(!libroFound)
            return res.status(404).send({ error: "Libro no encontrado" })

        await Libro.findByIdAndDelete(id);

        res.status(200).send({ success: true })
    } catch(error){
       console.error(error)
        res.status(503).send({ error: "Error modificando el libro" }); 
    }
    

})

const validateBody = (body) => {
    const properties = ['titulo', 'editorial', 'precio', 'autor']

    const bodyKeys = Object.keys(body)

    if (bodyKeys.length !== properties.length) return false

    for (const key of bodyKeys) {
        if (!properties.includes(key)) return false
    }

    return true
}

export default router
