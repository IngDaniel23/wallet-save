const router = require("express").Router();
const authorization = require("../middleware/authorization");
const controller = require("../controllers/transaction.controller");

// Get all transactions with pagination
router.get("/", authorization, controller.getTransactions);

// Get balance and statistics
router.get("/balance", authorization, controller.getBalance);

// Create a new transaction
router.post("/", authorization, controller.createTransaction);

// Update a transaction
router.put("/:id", authorization, controller.updateTransaction);

// Delete a transaction
router.delete("/:id", authorization, controller.deleteTransaction);

module.exports = router; 