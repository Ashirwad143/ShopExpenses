const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than 0"],
    },

    paymentMethod: {
      type: String,
      enum: ["cash", "upi"],
      required: [true, "Payment method is required"],
    },

    note: {
      type: String,
      trim: true,
      maxlength: 200,
      default: "",
    },

    transactionDate: {
      type: Date,
      required: true,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

transactionSchema.index({
  userId: 1,
  transactionDate: -1,
});

const Transaction = mongoose.model(
  "Transaction",
  transactionSchema
);

module.exports = Transaction;