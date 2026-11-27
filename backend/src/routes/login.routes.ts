import { Router } from "express";
import type { Request, Response } from "express";
const router: Router = Router();
import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma.js";
import { generateToken } from "../services/token.service.js";
import jwt from "jsonwebtoken";
const INVALID = { error: "Email o contraseña incorrectos" };
const DUMMY_HASH =
  "$2b$10$CwTycUXWue0Thq9StjUM0uJ8DJ9kFh2Q8yP8cJmL2C8Ql8C5bqJ1e";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

// Endpoint para logear usuario
router.post("/login", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "Los campos email y contraseña son obligatorios." });
    }

    let userEmail = email.trim().toLowerCase();

    const user = await prisma.user.findUnique({
      where: {
        email: userEmail,
      },
      select: {
        id: true,
        username: true,
        email: true,
        passwordHash: true,
        isDemo: true,
      },
    });

    const ok = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);

    if (!user || !ok) return res.status(401).json(INVALID);

    let token = generateToken({ userId: user.id });

    res.cookie("recurrent", token, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email,
      isDemo: user.isDemo,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al acceder el usuario" });
  }
});

router.post("/logout", (req: Request, res: Response) => {
  res.clearCookie("recurrent", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  return res.status(200).json({ message: "Sesión cerrada" });
});

// LOgin con user demo

router.post("/demo", async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findFirst({
      where: {
        isDemo: true,
      },
      select: {
        id: true,
        username: true,
        email: true,
        passwordHash: true,
        isDemo: true,
      },
    });

    if (!user)
      return res
        .status(401)
        .json({ error: "La cuenta demo no está disponible." });

    let token = generateToken({ userId: user.id });

    res.cookie("recurrent", token, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email,
      isDemo: user.isDemo,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al acceder all usuario demo" });
  }
});

export default router;
