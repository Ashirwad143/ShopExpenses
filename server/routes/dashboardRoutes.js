const express = require("express");

const protect  = require("../middleware/authMiddleware");

const {
  getDashboard,
} = require("../controllers/dashboardController");

const router = express.Router();

// GET today's dashboard
router.get("/", protect, getDashboard);

module.exports = router;