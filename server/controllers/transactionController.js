const Transaction = require("../models/Transaction");
const { checkDayClosed } = require("../utils/transactionLock");

// ==========================================
// CREATE TRANSACTION
// POST /api/transactions
// ==========================================
const createTransaction = async (req, res) => {
  try {
    const { amount, paymentMethod, note, transactionDate } = req.body;

    // Validate amount
    if (amount === undefined || amount === null || Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than 0",
      });
    }

    // Validate payment method
    if (!["cash", "upi"].includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Payment method must be cash or upi",
      });
    }

    // Decide transaction date
    const dateToUse = transactionDate || new Date();

    // Validate transaction date
    const parsedDate = new Date(dateToUse);

    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction date",
      });
    }

    // Check if the day is already closed
    const isClosed = await checkDayClosed(
      req.user._id,
      parsedDate
    );

    if (isClosed) {
      return res.status(403).json({
        success: false,
        message:
          "This day is closed. New transactions cannot be added.",
      });
    }

    // Create transaction
    const transaction = await Transaction.create({
      userId: req.user._id,
      amount: Number(amount),
      paymentMethod,
      note: note || "",
      transactionDate: parsedDate,
    });

    res.status(201).json({
      success: true,
      message: "Transaction added successfully",
      data: {
        transaction,
      },
    });
  } catch (error) {
    console.error("Create transaction error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// GET ALL TRANSACTIONS
// GET /api/transactions
// ==========================================
const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      userId: req.user._id,
    }).sort({
      transactionDate: -1,
    });

    res.status(200).json({
      success: true,
      count: transactions.length,
      data: {
        transactions,
      },
    });
  } catch (error) {
    console.error("Get transactions error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// GET SINGLE TRANSACTION
// GET /api/transactions/:id
// ==========================================
const getTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    res.status(200).json({
      success: true,
      data: {
        transaction,
      },
    });
  } catch (error) {
    console.error("Get transaction error:", error);

    // Invalid MongoDB ObjectId
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction ID",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// UPDATE TRANSACTION
// PUT /api/transactions/:id
// ==========================================
const updateTransaction = async (req, res) => {
  try {
    const {
      amount,
      paymentMethod,
      note,
      transactionDate,
    } = req.body;

    // Find transaction belonging to logged-in user
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    // ------------------------------------------
    // Check CURRENT transaction date
    // ------------------------------------------
    const isCurrentDateClosed = await checkDayClosed(
      req.user._id,
      transaction.transactionDate
    );

    if (isCurrentDateClosed) {
      return res.status(403).json({
        success: false,
        message:
          "This day is closed. Transaction cannot be updated.",
      });
    }

    // Validate amount if provided
    if (
      amount !== undefined &&
      (amount === null || Number(amount) <= 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than 0",
      });
    }

    // Validate payment method if provided
    if (
      paymentMethod !== undefined &&
      !["cash", "upi"].includes(paymentMethod)
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment method must be cash or upi",
      });
    }

    // ------------------------------------------
    // If changing transaction date,
    // check the NEW date also
    // ------------------------------------------
    if (transactionDate !== undefined) {
      const newDate = new Date(transactionDate);

      if (isNaN(newDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: "Invalid transaction date",
        });
      }

      const isNewDateClosed = await checkDayClosed(
        req.user._id,
        newDate
      );

      if (isNewDateClosed) {
        return res.status(403).json({
          success: false,
          message:
            "The new transaction date is closed. Transaction cannot be moved to this date.",
        });
      }

      transaction.transactionDate = newDate;
    }

    // Update only provided fields
    if (amount !== undefined) {
      transaction.amount = Number(amount);
    }

    if (paymentMethod !== undefined) {
      transaction.paymentMethod = paymentMethod;
    }

    if (note !== undefined) {
      transaction.note = note;
    }

    await transaction.save();

    res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      data: {
        transaction,
      },
    });
  } catch (error) {
    console.error("Update transaction error:", error);

    // Invalid MongoDB ObjectId
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction ID",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ==========================================
// DELETE TRANSACTION
// DELETE /api/transactions/:id
// ==========================================
const deleteTransaction = async (req, res) => {
  try {
    // Find transaction belonging to logged-in user
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    // Check if transaction's day is closed
    const isClosed = await checkDayClosed(
      req.user._id,
      transaction.transactionDate
    );

    if (isClosed) {
      return res.status(403).json({
        success: false,
        message:
          "This day is closed. Transaction cannot be deleted.",
      });
    }

    // Delete transaction
    await transaction.deleteOne();

    res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
      data: {
        transaction,
      },
    });
  } catch (error) {
    console.error("Delete transaction error:", error);

    // Invalid MongoDB ObjectId
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction ID",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = {
  createTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction,
};