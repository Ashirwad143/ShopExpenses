const express = require("express");

const {
  createTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// All transaction routes are protected
router.use(protect);

// Create
router.post("/", createTransaction);

// Get all
router.get("/", getTransactions);

// Get single
router.get("/:id", getTransaction);

// Update
router.put("/:id", updateTransaction);

// Delete
router.delete("/:id", deleteTransaction);

module.exports = router;