import { Router } from "express";
import type { Request, Response } from "express";
const router: Router = Router();
import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma.js";
import "dotenv/config";
import { generateToken } from "../services/token.service.js";

const saltRounds = 10;

// Endpoint para crear usuario
router.post("/", async (req: Request, res: Response) => {
  try {
    const { username, name, email, password } = req.body;

    if (
      typeof username !== "string" ||
      username.trim().length < 3 ||
      username.trim().length > 30
    ) {
      return res.status(400).json({
        error: "El nombre de usuario debe tener entre 3 y 30 caracteres.",
      });
    }

    if (
      typeof password !== "string" ||
      password.trim().length < 3 ||
      password.trim().length > 30
    ) {
      return res.status(400).json({
        error: "La contraseña debe tener mas 8 caracteres.",
      });
    }

    const salt = await bcrypt.genSalt(saltRounds);
    const passwordHash = await bcrypt.hash(password, salt);

    const createdUser = await prisma.user.create({
      data: {
        email,
        username,
        name,
        passwordHash: passwordHash,
      },
      select: {
        id: true,
        email: true,
        username: true,
        isDemo: true,
        name: true,
      },
    });

    let token = generateToken({ userId: createdUser.id });

    res.cookie("recurrent", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(201).json(createdUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al crear el usuario" });
  }
});

// Endpoint para eliminar usuario

router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const userId = Number(req.params.id);
    if (!userId) {
      res.status(404).json({ error: "El usuario indicado no existe" });
    }
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });
    const deletedUser = await prisma.user.delete({
      where: {
        id: Number(user?.id),
      },
    });
    res.status(200).json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar el usuario" });
  }
});

export default router;
