const Sentry = require("./instrument");

const express = require("express");
const sequelize = require("./config/db");
require("./models");
const logger = require("./shared/logger/logger");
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

app.use((req, res, next) => {
  logger.info("HTTP request", {
    method: req.method,
    url: req.originalUrl,
  });

  next();
});

app.use("/api/scenes", sceneRoutes);
app.use("/api/characters", characterRoutes);
app.use("/api/timeline", timelineRoutes);
app.use("/api/glossary", glossaryRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/exports", exportRoutes);

app.get("/debug-error", (req, res, next) => {
  next(new Error("Test logger error from Wild Rose API"));
});

app.get("/debug-sentry", (req, res) => {
  throw new Error("Test Sentry error from Wild Rose API");
});

Sentry.setupExpressErrorHandler(app);

app.use((err, req, res, next) => {
  logger.error("Request error", {
    method: req.method,
    url: req.originalUrl,
    message: err.message,
    stack: err.stack,
    sentryId: res.sentry || null,
  });

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message: err.message || "Внутрішня помилка сервера.",
    sentryId: res.sentry || null,
  });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await sequelize.authenticate();
    logger.info("Зв’язок з PostgreSQL успішно встановлено.");

    await sequelize.sync({ alter: true });
    logger.info("Моделі синхронізовано.");

    app.listen(PORT, () => {
      logger.info(`Сервер: http://localhost:${PORT}`);
    });
  } catch (error) {
    logger.info("Помилка:", error);
    process.exit(1);
  }
}

startServer();
