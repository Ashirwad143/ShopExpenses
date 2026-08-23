const express = require("express");

const {
  closeDay,
  getTodayClosingStatus,
  getClosingHistory,
} = require("../controllers/closingController");

const protect  = require("../middleware/authMiddleware");

const router = express.Router();

// Close a day
router.post("/", protect, closeDay);

// Today's closing status
router.get("/status", protect, getTodayClosingStatus);

// Closing history
router.get("/history", protect, getClosingHistory);

module.exports = router;