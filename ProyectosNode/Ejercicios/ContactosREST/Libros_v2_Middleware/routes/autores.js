import express from 'express'
import { Autor } from "../models/autor.js";

const router = express.Router();

router.get('/', async (_req, res) => {
    try {
        const autores = await Autor.find();

        res.status(200).send(autores)

    } catch (error) {
        res.status(503).send({ error: "Error obteniendo autores" });
    }
})

router.get('/:id', async (req, res) => {
    const { id } = req.params

    try {
        const autor = await Autor.findById(id)

        if (!autor)
            return res.status(404).send({ error: 'Autor no encontrado' })

        res.status(200).send(autor)

    } catch (error) {
        res.status(503).send({ error: "Error obteniendo autores" });
    }
});

router.post('/', async (req, res) => {
    try {
        const { body } = req

        if (!body)
            return res.status(403).send({ error: 'Se requieren datos para crear el autor' })

        const bodyIsValid = validateBody(body)

        if (!bodyIsValid)
            return res.status(403).send({ error: 'Datos no validos' })


        const libroCreado = new Autor({
            ...body
        })

        const autor = await libroCreado.save()

        res.status(200).send(autor)

    } catch {
        res.status(503).send({ error: "Error creando autor" });
    }
})

router.put('/:id', async (req, res) => {
    try {
        const { body } = req
        const { id } = req.params

        if (!body)
            return res.status(403).send({ error: 'Se requieren datos para modificar el autor' })

        const bodyIsValid = validateBody(body)

        if (!bodyIsValid)
            return res.status(403).send({ error: 'Datos no validos' })

        const libroFound = await Autor.findById(id)

        if (!libroFound)
            return res.status(404).send({ error: "Autor no encontrado" })

        const autor = await Autor.findByIdAndUpdate(id, { ...body })

        res.status(200).send(autor)

    } catch (error) {
        console.error(error)
        res.status(503).send({ error: "Error modificando el autor" });
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params

        const libroFound = await Autor.findById(id)

        if (!libroFound)
            return res.status(404).send({ error: "Autor no encontrado" })

        await Autor.findByIdAndDelete(id);

        res.status(200).send({ success: true })
    } catch (error) {
        console.error(error)
        res.status(503).send({ error: "Error modificando el autor" });
    }


})

const validateBody = (body) => {
    const properties = ['nombre', 'fecha']

    const bodyKeys = Object.keys(body)

    if (bodyKeys.length !== properties.length) return false

    for (const key of bodyKeys) {
        if (!properties.includes(key)) return false
    }

    return true
}

export default router
