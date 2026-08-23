const express = require("express");

const {
  getDailyReport,
  getWeeklyReport,
  getMonthlyReport,
    getCustomReport,
} = require("../controllers/reportController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/daily", protect, getDailyReport);

router.get("/weekly", protect, getWeeklyReport);
router.get("/monthly", protect, getMonthlyReport);
router.get("/custom", protect, getCustomReport);

module.exports = router;