const express = require("express");
const container = require("../../shared/container");
const asyncHandler = require("../../shared/utils/asyncHandler");

const router = express.Router();

const timelineController = container.resolve("timelineController");

router.get("/", asyncHandler(timelineController.getGlobalTimeline));

module.exports = router;
