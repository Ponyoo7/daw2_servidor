import express from "express";
import Cuadro from "../models/cuadro.model.js";
import { body, validationResult } from "express-validator";
import { protegerRuta } from "../utils/auth.js";

// Inicialización del router de Express
const router = express.Router();

// Validaciones para el formulario de cuadros
const validacionesCuadro = [
  body('titulo').notEmpty().withMessage('El título es obligatorio').trim().isLength({ min: 2 }).withMessage('El título debe tener al menos 2 caracteres'),
  body('anyoCreacion').notEmpty().withMessage('El año de creación es obligatorio').isInt({ min: 1000, max: 2100 }).withMessage('El año debe ser válido (1000-2100)'),
  body('tecnica').notEmpty().withMessage('La técnica es obligatoria'),
  body('pintor').notEmpty().withMessage('El pintor es obligatorio')
];

// Listado de cuadros (GET /)
router.get("/", async (_req, res) => {
  try {
    // Obtener todos los cuadros y poblar la referencia al pintor
    const cuadros = await Cuadro.find().populate('pintor');
    res.status(200).json(cuadros);
  } catch (error) {
    console.error(error);
    res.status(503).json({ error: "Error obteniendo cuadros" });
  }
});

// Detalle de un cuadro específico (GET /:id)
router.get("/:id", async (req, res) => {
  try {
    // Buscar cuadro por ID y poblar datos del pintor
    const cuadro = await Cuadro.findById(req.params.id).populate('pintor');
    if (!cuadro) return res.status(404).json({ error: "Cuadro no encontrado" });
    res.status(200).json(cuadro);
  } catch (error) {
    res.status(503).json({ error: "Error obteniendo cuadro" });
  }
});

// Crear un nuevo cuadro (POST /)
router.post("/", protegerRuta(""), validacionesCuadro, async (req, res) => {
  // Verificar errores de validación
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    // Crear y guardar el nuevo cuadro
    const nuevoCuadro = new Cuadro(req.body);
    const cuadro = await nuevoCuadro.save();
    res.status(201).json(cuadro);
  } catch (error) {
    console.error(error);
    res.status(503).json({ error: "Error creando cuadro" });
  }
});

// Actualizar un cuadro existente (PUT /:id)
router.put("/:id", protegerRuta(""), validacionesCuadro, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    // Actualizar cuadro por ID
    const cuadro = await Cuadro.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cuadro) return res.status(404).json({ error: "Cuadro no encontrado" });
    res.status(200).json(cuadro);
  } catch (error) {
    console.error(error);
    res.status(503).json({ error: "Error actualizando cuadro" });
  }
});

// Eliminar un cuadro (DELETE /:id)
router.delete("/:id", protegerRuta(""), async (req, res) => {
  try {
    const cuadro = await Cuadro.findByIdAndDelete(req.params.id);
    if (!cuadro) return res.status(404).json({ error: "Cuadro no encontrado" });
    res.status(200).json({ success: true, message: "Cuadro eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(503).json({ error: "Error eliminando cuadro" });
  }
});

export default router;
