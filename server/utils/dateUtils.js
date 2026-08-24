const getTodayIST = () => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
};

const getDayRange = (dateString) => {
  const date = dateString || getTodayIST();

  const start = new Date(
    `${date}T00:00:00+05:30`
  );

  const end = new Date(
    `${date}T23:59:59.999+05:30`
  );

  if (
    isNaN(start.getTime()) ||
    isNaN(end.getTime())
  ) {
    throw new Error("Invalid date");
  }

  return {
    start,
    end,
  };
};


const getWeekRange = (dateString) => {
  const date = dateString
    ? new Date(`${dateString}T00:00:00+05:30`)
    : new Date();

  if (isNaN(date.getTime())) {
    throw new Error("Invalid date");
  }

  const day = date.getDay();

  // Sunday = 0
  // Monday = 1
  // ...
  // Saturday = 6

  const diffToMonday = day === 0 ? -6 : 1 - day;

  const start = new Date(date);
  start.setDate(start.getDate() + diffToMonday);
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  return {
    start,
    end,
  };
};

const getMonthRange = (dateString) => {
  const date = dateString
    ? new Date(`${dateString}T00:00:00+05:30`)
    : new Date();

  if (isNaN(date.getTime())) {
    throw new Error("Invalid date");
  }

  // First day of month
  const start = new Date(date);
  start.setDate(1);
  start.setHours(0, 0, 0, 0);

  // Last day of month
  const end = new Date(date);
  end.setMonth(end.getMonth() + 1);
  end.setDate(0);
  end.setHours(23, 59, 59, 999);

  return {
    start,
    end,
  };
};

const getCustomRange = (startDateString, endDateString) => {
  if (!startDateString || !endDateString) {
    throw new Error("Start date and end date are required");
  }

  const start = new Date(`${startDateString}T00:00:00+05:30`);
  const end = new Date(`${endDateString}T00:00:00+05:30`);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new Error("Invalid date");
  }

  // Start of start date
  start.setHours(0, 0, 0, 0);

  // End of end date
  end.setHours(23, 59, 59, 999);

  if (start > end) {
    throw new Error("Start date cannot be after end date");
  }

  return {
    start,
    end,
  };
};

module.exports = {
  getDayRange,
    getWeekRange,
    getMonthRange,
    getCustomRange,
};