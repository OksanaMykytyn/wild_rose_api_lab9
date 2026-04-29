const express = require("express");
const sequelize = require("./config/db");
require("./models");

const bootstrap = require("./bootstrap");

bootstrap();

const characterRoutes = require("./modules/characters/character.routes");
const sceneRoutes = require("./modules/scenes/scene.routes");
const timelineRoutes = require("./modules/timeline/timeline.routes");
const glossaryRoutes = require("./modules/glossary/glossary.routes");
const locationRoutes = require("./modules/locations/location.routes");
const exportRoutes = require("./modules/exports/export.routes");

const app = express();

app.use(express.json());

app.use("/api/scenes", sceneRoutes);
app.use("/api/characters", characterRoutes);
app.use("/api/timeline", timelineRoutes);
app.use("/api/glossary", glossaryRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/exports", exportRoutes);

app.use((err, req, res, next) => {
  console.error("❌ Помилка:", err);

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message: err.message || "Внутрішня помилка сервера.",
  });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("✅ Зв’язок з PostgreSQL успішно встановлено.");

    await sequelize.sync({ alter: true });
    console.log("✅ Моделі синхронізовано.");

    app.listen(PORT, () => {
      console.log(`🚀 Сервер: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Помилка:", error);
    process.exit(1);
  }
}

startServer();
