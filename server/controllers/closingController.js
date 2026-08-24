const DailyClosing = require("../models/DailyClosing");
const Transaction = require("../models/Transaction");

const { getDayRange } = require("../utils/dateUtils");

// ==========================================
// CLOSE DAY
// POST /api/closing
// ==========================================
const closeDay = async (req, res) => {
  try {
    const { date } = req.body;

    console.log("========== CLOSE DAY ==========");
    console.log("DATE FROM FRONTEND:", date);

    const { start, end } = getDayRange(date);

    console.log("START:", start.toISOString());
    console.log("END:", end.toISOString());

    // Check if already closed
    const existingClosing = await DailyClosing.findOne({
      userId: req.user._id,
      date: start,
    });

    // ...remaining code

    if (existingClosing) {
      return res.status(409).json({
        success: false,
        message: "This day is already closed",
      });
    }

    // Get transactions for the day
    const transactions = await Transaction.find({
      userId: req.user._id,
      transactionDate: {
        $gte: start,
        $lte: end,
      },
    });

    // Calculate totals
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

    // Create closing record
    const closing = await DailyClosing.create({
      userId: req.user._id,
      date: start,
      totalCollection,
      cashTotal,
      upiTotal,
      netTotal: totalCollection,
      transactionCount: transactions.length,
    });

    res.status(201).json({
      success: true,
      message: "Day closed successfully",
      data: {
        closing,
      },
    });
  } catch (error) {
    console.error("Close day error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// GET TODAY CLOSING STATUS
// GET /api/closing/status
// ==========================================
const getTodayClosingStatus = async (req, res) => {
  try {
    // Get today's date range
    const { start } = getDayRange();

    // Check today's closing
    const closing = await DailyClosing.findOne({
      userId: req.user._id,
      date: start,
    });

    res.status(200).json({
      success: true,
      data: {
        isClosed: !!closing,
        closing: closing || null,
      },
    });
  } catch (error) {
    console.error("Get closing status error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// GET CLOSING HISTORY
// GET /api/closing/history
// ==========================================
const getClosingHistory = async (req, res) => {
  try {
    const closings = await DailyClosing.find({
      userId: req.user._id,
    }).sort({
      date: -1,
    });

    res.status(200).json({
      success: true,
      count: closings.length,
      data: {
        closings,
      },
    });
  } catch (error) {
    console.error("Get closing history error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = {
  closeDay,
  getTodayClosingStatus,
  getClosingHistory,

};