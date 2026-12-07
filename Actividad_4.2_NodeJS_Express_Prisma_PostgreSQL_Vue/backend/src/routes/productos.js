import { Router } from "express";
import { prisma } from "../prisma.js";

const router = Router();

function validarProducto(data) {
  const errores = [];
  if (!data.nombre || typeof data.nombre !== "string" || !data.nombre.trim()) {
    errores.push("El nombre es obligatorio.");
  }
  if (data.precio === undefined || !Number.isFinite(Number(data.precio)) || Number(data.precio) < 0) {
    errores.push("El precio debe ser un número mayor o igual a cero.");
  }
  if (data.stock === undefined || !Number.isInteger(Number(data.stock)) || Number(data.stock) < 0) {
    errores.push("El stock debe ser un entero mayor o igual a cero.");
  }
  return errores;
}

// GET /api/productos - consultar todos
router.get("/", async (_req, res, next) => {
  try {
    const productos = await prisma.producto.findMany({ orderBy: { id: "asc" } });
    res.json(productos);
  } catch (error) { next(error); }
});

// GET /api/productos/:id - consultar uno
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ mensaje: "ID inválido." });
    const producto = await prisma.producto.findUnique({ where: { id } });
    if (!producto) return res.status(404).json({ mensaje: "Producto no encontrado." });
    res.json(producto);
  } catch (error) { next(error); }
});

// POST /api/productos - crear
router.post("/", async (req, res, next) => {
  try {
    const errores = validarProducto(req.body);
    if (errores.length) return res.status(400).json({ errores });
    const producto = await prisma.producto.create({
      data: {
        nombre: req.body.nombre.trim(),
        descripcion: req.body.descripcion?.trim() || null,
        precio: Number(req.body.precio),
        stock: Number(req.body.stock)
      }
    });
    res.status(201).json(producto);
  } catch (error) { next(error); }
});

// PUT /api/productos/:id - actualizar
router.put("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ mensaje: "ID inválido." });
    const errores = validarProducto(req.body);
    if (errores.length) return res.status(400).json({ errores });
    const existe = await prisma.producto.findUnique({ where: { id } });
    if (!existe) return res.status(404).json({ mensaje: "Producto no encontrado." });
    const producto = await prisma.producto.update({
      where: { id },
      data: {
        nombre: req.body.nombre.trim(),
        descripcion: req.body.descripcion?.trim() || null,
        precio: Number(req.body.precio),
        stock: Number(req.body.stock)
      }
    });
    res.json(producto);
  } catch (error) { next(error); }
});

// DELETE /api/productos/:id - eliminar
router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ mensaje: "ID inválido." });
    const existe = await prisma.producto.findUnique({ where: { id } });
    if (!existe) return res.status(404).json({ mensaje: "Producto no encontrado." });
    await prisma.producto.delete({ where: { id } });
    res.json({ mensaje: "Producto eliminado correctamente." });
  } catch (error) { next(error); }
});

export default router;
