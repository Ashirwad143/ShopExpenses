const DailyClosing = require("../models/DailyClosing");

const checkDayClosed = async (userId, transactionDate) => {
  const date = new Date(transactionDate);

  if (isNaN(date.getTime())) {
    throw new Error("Invalid transaction date");
  }

  // Get only the date part
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  const closing = await DailyClosing.findOne({
    userId,
    date: start,
  });

  return !!closing;
};

module.exports = {
  checkDayClosed,
};