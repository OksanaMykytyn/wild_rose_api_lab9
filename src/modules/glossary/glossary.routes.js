const express = require("express");
const container = require("../../shared/container");
const asyncHandler = require("../../shared/utils/asyncHandler");

const router = express.Router();

const glossaryController = container.resolve("glossaryController");

router.get("/categories", asyncHandler(glossaryController.getAllCategories));

router.post("/terms", asyncHandler(glossaryController.createTerm));
router.get("/terms", asyncHandler(glossaryController.getAllTerms));
router.get("/terms/:id", asyncHandler(glossaryController.getTermById));
router.patch("/terms/:id", asyncHandler(glossaryController.updateTerm));
router.delete("/terms/:id", asyncHandler(glossaryController.deleteTerm));

module.exports = router;
