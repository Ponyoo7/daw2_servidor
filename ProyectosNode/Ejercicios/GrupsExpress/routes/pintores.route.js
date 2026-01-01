import express from "express";
import Pintor from "../models/pintor.model.js";
import { body, validationResult } from "express-validator";
import { protegerRuta } from "../utils/auth.js";

// Creamos un router de Express para definir las rutas específicas de "pintores"
const router = express.Router();

// Validaciones para el formulario de pintores
const validacionesPintor = [
  body('nombre').notEmpty().withMessage('El nombre es obligatorio').trim().isLength({ min: 3 }).withMessage('El nombre debe tener al menos 3 caracteres'),
  body('estiloArtistico').notEmpty().withMessage('El estilo artístico es obligatorio').trim(),
  body('fechaNacimiento').notEmpty().withMessage('La fecha de nacimiento es obligatoria').trim()
];

// Listado de pintores (GET /)
// Esta ruta devuelve una lista de todos los pintores almacenados en la base de datos
router.get("/", async (_req, res) => {
  try {
    // Busca todos los pintores en la base de datos
    const pintores = await Pintor.find();
    res.status(200).json(pintores);
  } catch (error) {
    console.error(error);
    res.status(503).json({ error: "Error obteniendo pintores" });
  }
});

// Detalle de un pintor (GET /:id)
// Devuelve un pintor concreto según su ID
router.get("/:id", async (req, res) => {
  // Extraemos el parámetro 'id' de la URL
  const { id } = req.params;

  try {
    // Buscamos el pintor por su ID
    const pintor = await Pintor.findById(id);

    if (!pintor)
      return res.status(404).json({ error: "Pintor no encontrado" });

    res.status(200).json(pintor);
  } catch (error) {
    res.status(503).json({ error: "Error obteniendo pintor" });
  }
});

// Crear pintor (POST /)
// Crea un nuevo pintor en la base de datos
router.post("/", protegerRuta("admin"), validacionesPintor, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { body } = req;

    // Creamos una nueva instancia del modelo "Pintor" con los datos recibidos
    const pintorCreado = new Pintor({ ...body });
    // Guardamos el nuevo pintor en la base de datos
    const pintor = await pintorCreado.save();

    res.status(201).json(pintor);
  } catch (error) {
    console.error(error);
    res.status(503).json({ error: "Error creando pintor" });
  }
});

// Actualizar pintor (PUT /:id)
// Modifica un pintor existente (PUT)
router.put("/:id", protegerRuta("admin"), validacionesPintor, async (req, res) => {
  const { id } = req.params;
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { body } = req;

    // Comprobamos si el pintor existe
    const pintorFound = await Pintor.findById(id);

    if (!pintorFound)
      return res.status(404).json({ error: "Pintor no encontrado" });

    // Actualizamos el pintor con los nuevos datos y devolvemos el documento actualizado
    const pintor = await Pintor.findByIdAndUpdate(id, { ...body }, { new: true });

    res.status(200).json(pintor);
  } catch (error) {
    console.error(error);
    res.status(503).json({ error: "Error modificando el pintor" });
  }
});

// Eliminar pintor (DELETE /:id)
// Elimina un pintor por su ID
router.delete("/:id", protegerRuta("admin"), async (req, res) => {
  try {
    const { id } = req.params;

    // Comprobamos si el pintor existe antes de eliminarlo
    const pintorFound = await Pintor.findById(id);

    if (!pintorFound)
      return res.status(404).json({ error: "Pintor no encontrado" });

    // Eliminamos el pintor de la base de datos
    await Pintor.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: "Pintor eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(503).json({ error: "Error eliminando el pintor" });
  }
});

// Exportamos el router para usarlo en el archivo principal (index.js)
export default router;
