import { Router, Request, Response } from "express";
import bcrypt from "bcrypt"; // или 'bcryptjs', если ставила bcryptjs
import jwt from "jsonwebtoken";

const router = Router();

router.post("/login", async (req: Request, res: Response) => {
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ error: "Пароль обязателен" });
  }

  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (!hash) {
    return res
      .status(500)
      .json({ error: "Сервер не настроен: нет ADMIN_PASSWORD_HASH" });
  }

  // bcrypt сам сверит пароль с хешем из .env
  const isMatch = await bcrypt.compare(password, hash);
  if (!isMatch) {
    return res.status(401).json({ error: "Неверный пароль" });
  }

  // Выдаём токен на 12 часов
  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET as string, {
    expiresIn: "12h",
  });

  res.json({ token });
});

export default router;
