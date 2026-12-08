import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Нет токена" });
  }

  try {
    jwt.verify(header.split(" ")[1], process.env.JWT_SECRET as string);
    next();
  } catch {
    return res.status(401).json({ error: "Токен недействителен" });
  }
};
