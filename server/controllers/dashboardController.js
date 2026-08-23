const Transaction = require("../models/Transaction");
const DailyClosing = require("../models/DailyClosing");

const { getDayRange } = require("../utils/dateUtils");

// ==========================================
// GET TODAY'S DASHBOARD
// GET /api/dashboard
// ==========================================
const getDashboard = async (req, res) => {
  try {
    // Get today's date range
    const { start, end } = getDayRange();

    // Get today's transactions
    const transactions = await Transaction.find({
      userId: req.user._id,
      transactionDate: {
        $gte: start,
        $lte: end,
      },
    }).sort({
      transactionDate: -1,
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

    // Check today's closing
    const closing = await DailyClosing.findOne({
      userId: req.user._id,
      date: start,
    });

    res.status(200).json({
      success: true,

      data: {
        date: start,

        summary: {
          totalCollection,
          cashTotal,
          upiTotal,
          transactionCount: transactions.length,
        },

        closing: {
          isClosed: !!closing,
          details: closing || null,
        },

        transactions,
      },
    });
  } catch (error) {
    console.error("Dashboard error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = {
  getDashboard,
};