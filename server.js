require("dotenv").config();

const express = require("express");
const path = require("path");
const evaluacionesRoutes = require("./routes/evaluaciones");
const { inicializarBaseDeDatos } = require("./database/init");

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => {
  res.status(200).json({ estado: "ok" });
});

app.use("/api/evaluaciones", evaluacionesRoutes);

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Ruta no encontrada." });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.status || 500).json({
    error: error.status ? error.message : "Ocurrió un error en el servidor."
  });
});

async function iniciarServidor() {
  try {
    await inicializarBaseDeDatos();
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Servidor iniciado en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error("No fue posible iniciar la aplicación:", error);
    process.exit(1);
  }
}

if (require.main === module) {
  iniciarServidor();
}

module.exports = { app, iniciarServidor };
