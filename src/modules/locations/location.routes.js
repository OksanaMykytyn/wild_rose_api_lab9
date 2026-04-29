const express = require("express");
const container = require("../../shared/container");
const asyncHandler = require("../../shared/utils/asyncHandler");

const router = express.Router();

const locationController = container.resolve("locationController");

router.post("/", asyncHandler(locationController.create));
router.get("/", asyncHandler(locationController.getAll));
router.get("/:id", asyncHandler(locationController.getById));
router.patch("/:id", asyncHandler(locationController.update));
router.delete("/:id", asyncHandler(locationController.delete));

module.exports = router;
