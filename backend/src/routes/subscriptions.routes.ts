import { Router } from "express";
import type { Request, Response } from "express";
const router: Router = Router();
import { prisma } from "../lib/prisma.js";
import authProtection from "../middlewares/auth.middleware.js";
import { Categoria } from "../generated/prisma/client.js";

const secret = process.env.JWT_SECRET;

function esCategoria(valor: unknown): valor is Categoria {
  return Object.values(Categoria).includes(valor as Categoria);
}

router.get("/categorias", authProtection, (req: Request, res: Response) => {
  return res.json(Object.values(Categoria));
});

// Obtener subscripcione del usuario
router.get("/", authProtection, async (req: Request, res: Response) => {
  try {
    const suscripciones = await prisma.subscriptions.findMany({
      where: {
        userId: req.userId!,
      },
      orderBy: { name: "asc" },
    });
    res.status(200).json({ suscripciones });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno" });
  }
});

router.post("/", authProtection, async (req: Request, res: Response) => {
  try {
    const { name, descripcion, precio, tipo, categoria, fechaInicio } =
      req.body ?? {};

    // validar que el precio este
    if (!precio) {
      return res.status(400).json({ error: "El precio es obligatorio." });
    }

    if (
      typeof precio !== "number" ||
      !Number.isFinite(precio) ||
      precio <= 0 ||
      precio > 99999999.99
    ) {
      return res
        .status(400)
        .json({ error: "El precio debe ser un número mayor que 0." });
    }

    // validar tipo
    if (tipo && tipo !== "mensual" && tipo !== "anual") {
      return res
        .status(400)
        .json({ error: "El tipo debe ser mensual o anual." });
    }

    // validar fecha
    let fecha: Date | undefined;
    if (fechaInicio !== undefined) {
      if (typeof fechaInicio !== "string") {
        return res
          .status(400)
          .json({ error: "La fecha de inicio no es válida." });
      }

      fecha = new Date(fechaInicio);

      if (Number.isNaN(fecha.getTime())) {
        return res
          .status(400)
          .json({ error: "La fecha de inicio no es válida." });
      }

      const minimo = new Date("2000-01-01");
      const maximo = new Date();

      maximo.setFullYear(maximo.getFullYear() + 1);

      if (fecha < minimo || fecha > maximo) {
        return res
          .status(400)
          .json({ error: "La fecha de inicio no es válida." });
      }
    }
    // Validar nombre de la suscripción
    if (
      typeof name !== "string" ||
      name.trim().length < 1 ||
      name.trim().length > 60
    ) {
      return res.status(400).json({
        error: "El nombre debe tener entre 1 y 60 caracteres.",
      });
    }

    // Validar categoría de la suscripción
    if (categoria != undefined && !esCategoria(categoria)) {
      return res.status(400).json({ error: "Categoría no válida" });
    }

    // Validar descripción de la suscripción
    if (
      descripcion &&
      (typeof descripcion !== "string" ||
        descripcion.trim().length < 1 ||
        descripcion.trim().length > 200)
    ) {
      return res.status(400).json({
        error: "La descripción debe tener entre 1 y 200 caracteres.",
      });
    }
    const createdSuscripciones = await prisma.subscriptions.create({
      data: {
        name: name.trim(),
        categoria: categoria.trim(),
        descripcion: descripcion ? descripcion.trim() : null,
        precio: precio,
        userId: req.userId!,
        ...(tipo ? { tipo } : {}),
        ...(fecha ? { fechaInicio: fecha } : {}),
      },
    });
    res.status(201).json({ createdSuscripciones });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno" });
  }
});

export default router;
