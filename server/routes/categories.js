const router = require("express").Router();
const authorization = require("../middleware/authorization");
const controller = require("../controllers/category.controller");

// Get all categories
router.get("/", authorization, controller.getCategories);

// Create a new category
router.post("/", authorization, controller.createCategory);

// Update a category
router.put("/:id", authorization, controller.updateCategory);

// Delete a category
router.delete("/:id", authorization, controller.deleteCategory);

module.exports = router; 