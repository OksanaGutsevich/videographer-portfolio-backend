//videographer-portfolio-backend\src\app.ts
import express from "express";
import { cspMiddleware } from "./middleware/csp";
import portfolioRouter from "./routes/portfolio";
import servicesRouter from "./routes/services";
import settingsRouter from "./routes/settings";
import authRouter from "./routes/auth";
import { authMiddleware } from "./middleware/auth";

const app = express();

app.use(cspMiddleware);
app.use(express.json());

// Вход — публичный
app.use("/api/v1/auth", authRouter);

// Защита: на все POST/PUT/DELETE/PATCH нужна авторизация
app.use("/api/v1", (req, res, next) => {
  if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    return authMiddleware(req, res, next);
  }
  next();
});

app.use("/api/v1/portfolio", portfolioRouter);
app.use("/api/v1/services", servicesRouter);
app.use("/api/v1/settings", settingsRouter);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

export default app;
