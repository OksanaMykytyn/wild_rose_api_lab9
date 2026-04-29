const express = require("express");
const container = require("../../shared/container");
const asyncHandler = require("../../shared/utils/asyncHandler");

const router = express.Router();

const characterExportController = container.resolve(
  "characterExportController",
);
const scenesExportController = container.resolve("scenesExportController");

router.get(
  "/characters/:id",
  asyncHandler(characterExportController.exportCharacterProfile),
);

router.get("/scenes", asyncHandler(scenesExportController.exportScenesList));

module.exports = router;
