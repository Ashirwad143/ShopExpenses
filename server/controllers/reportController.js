const Transaction = require("../models/Transaction");
const { getDayRange,getWeekRange,getMonthRange} = require("../utils/dateUtils");

// ==========================================
// GET DAILY / SPECIFIC DATE REPORT
// GET /api/reports/daily
// GET /api/reports/daily?date=2026-08-18
// ==========================================
const getDailyReport = async (req, res) => {
  try {
    const { date } = req.query;

    const { start, end } = getDayRange(date);

    const transactions = await Transaction.find({
      userId: req.user._id,
      transactionDate: {
        $gte: start,
        $lte: end,
      },
    }).sort({
      transactionDate: -1,
    });

    let cashTotal = 0;
    let upiTotal = 0;

    transactions.forEach((transaction) => {
      if (transaction.paymentMethod === "cash") {
        cashTotal += transaction.amount;
      }

      if (transaction.paymentMethod === "upi") {
        upiTotal += transaction.amount;
      }
    });

    const totalCollection = cashTotal + upiTotal;

    res.status(200).json({
      success: true,
      data: {
        date: date || "today",
        totalCollection,
        cashTotal,
        upiTotal,
        transactionCount: transactions.length,
      },
    });
  } catch (error) {
    console.error("Daily report error:", error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET WEEKLY REPORT
// GET /api/reports/weekly
// GET /api/reports/weekly?date=2026-08-19
// ==========================================
const getWeeklyReport = async (req, res) => {
  try {
    const { date } = req.query;

    const { start, end } = getWeekRange(date);

    const transactions = await Transaction.find({
      userId: req.user._id,
      transactionDate: {
        $gte: start,
        $lte: end,
      },
    }).sort({
      transactionDate: 1,
    });

    let cashTotal = 0;
    let upiTotal = 0;

    transactions.forEach((transaction) => {
      if (transaction.paymentMethod === "cash") {
        cashTotal += transaction.amount;
      }

      if (transaction.paymentMethod === "upi") {
        upiTotal += transaction.amount;
      }
    });

    const totalCollection = cashTotal + upiTotal;

    res.status(200).json({
      success: true,
      data: {
        weekStart: start,
        weekEnd: end,
        totalCollection,
        cashTotal,
        upiTotal,
        transactionCount: transactions.length,
      },
    });
  } catch (error) {
    console.error("Weekly report error:", error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET MONTHLY REPORT
// GET /api/reports/monthly
// GET /api/reports/monthly?date=2026-08-19
// ==========================================
const getMonthlyReport = async (req, res) => {
  try {
    const { date } = req.query;

    const { start, end } = getMonthRange(date);

    const transactions = await Transaction.find({
      userId: req.user._id,
      transactionDate: {
        $gte: start,
        $lte: end,
      },
    }).sort({
      transactionDate: 1,
    });

    let cashTotal = 0;
    let upiTotal = 0;

    transactions.forEach((transaction) => {
      if (transaction.paymentMethod === "cash") {
        cashTotal += transaction.amount;
      }

      if (transaction.paymentMethod === "upi") {
        upiTotal += transaction.amount;
      }
    });

    const totalCollection = cashTotal + upiTotal;

    res.status(200).json({
      success: true,
      data: {
        monthStart: start,
        monthEnd: end,
        totalCollection,
        cashTotal,
        upiTotal,
        transactionCount: transactions.length,
      },
    });
  } catch (error) {
    console.error("Monthly report error:", error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET CUSTOM DATE RANGE REPORT
// GET /api/reports/custom
// GET /api/reports/custom?startDate=2026-08-10&endDate=2026-08-18
// ==========================================
const getCustomReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    // Get date range
    const { start, end } = getCustomRange(
      startDate,
      endDate
    );

    // Find transactions
    const transactions = await Transaction.find({
      userId: req.user._id,
      transactionDate: {
        $gte: start,
        $lte: end,
      },
    }).sort({
      transactionDate: 1,
    });

    // Calculate cash and UPI
    let cashTotal = 0;
    let upiTotal = 0;

    transactions.forEach((transaction) => {
      if (transaction.paymentMethod === "cash") {
        cashTotal += transaction.amount;
      }

      if (transaction.paymentMethod === "upi") {
        upiTotal += transaction.amount;
      }
    });

    // Calculate total
    const totalCollection = cashTotal + upiTotal;

    res.status(200).json({
      success: true,
      data: {
        startDate: start,
        endDate: end,
        totalCollection,
        cashTotal,
        upiTotal,
        transactionCount: transactions.length,
      },
    });
  } catch (error) {
    console.error("Custom report error:", error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDailyReport,
  getWeeklyReport,
  getMonthlyReport,
    getCustomReport,
};