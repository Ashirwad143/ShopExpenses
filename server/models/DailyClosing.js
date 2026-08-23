const mongoose = require("mongoose");

const dailyClosingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    date: {
      type: Date,
      required: true,
    },

    totalCollection: {
      type: Number,
      required: true,
      min: 0,
    },

    cashTotal: {
      type: Number,
      required: true,
      min: 0,
    },

    upiTotal: {
      type: Number,
      required: true,
      min: 0,
    },


    netTotal: {
      type: Number,
      required: true,
    },

    transactionCount: {
      type: Number,
      required: true,
      min: 0,
    },

    closedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// One closing per user per day
dailyClosingSchema.index(
  {
    userId: 1,
    date: 1,
  },
  {
    unique: true,
  }
);

const DailyClosing = mongoose.model(
  "DailyClosing",
  dailyClosingSchema
);

module.exports = DailyClosing;