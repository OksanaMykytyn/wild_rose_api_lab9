const express = require("express");
const container = require("../../shared/container");
const asyncHandler = require("../../shared/utils/asyncHandler");

const router = express.Router();

const sceneController = container.resolve("sceneController");

router.post("/", asyncHandler(sceneController.create));
router.get("/", asyncHandler(sceneController.getAll));

router.patch("/:id/status", asyncHandler(sceneController.updateStatus));

router.post("/:sceneId/characters", asyncHandler(sceneController.addCharacter));

router.get("/:sceneId/characters", asyncHandler(sceneController.getCharacters));

router.delete(
  "/:sceneId/characters/:characterId",
  asyncHandler(sceneController.removeCharacter),
);

module.exports = router;
