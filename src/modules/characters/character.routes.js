const express = require("express");
const container = require("../../shared/container");
const asyncHandler = require("../../shared/utils/asyncHandler");

const router = express.Router();

const characterController = container.resolve("characterController");

router.post("/", asyncHandler(characterController.create));
router.get("/", asyncHandler(characterController.getAll));

router.get("/:id/scenes", asyncHandler(characterController.getScenes));

router.get("/:id", asyncHandler(characterController.getById));
router.patch("/:id", asyncHandler(characterController.update));
router.delete("/:id", asyncHandler(characterController.delete));

module.exports = router;
