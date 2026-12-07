import "dotenv/config";
import express from "express";
import cors from "cors";
import productosRouter from "./routes/productos.js";
import { prisma } from "./prisma.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    mensaje: "API de productos funcionando con Node.js, Express, Prisma y PostgreSQL",
    endpoints: "/api/productos"
  });
});

app.use("/api/productos", productosRouter);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ mensaje: "Error interno del servidor." });
});

const PORT = Number(process.env.PORT) || 3000;
const server = app.listen(PORT, () => {
  console.log(`API lista en http://localhost:${PORT}`);
});

async function cerrar() {
  await prisma.$disconnect();
  server.close();
}
process.on("SIGINT", cerrar);
process.on("SIGTERM", cerrar);
