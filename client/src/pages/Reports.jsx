import { useEffect, useState } from "react";
import api from "../services/api";

const Reports = () => {
  const [period, setPeriod] = useState("daily");
  const [report, setReport] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");

  // ==========================================
  // FETCH DAILY / WEEKLY / MONTHLY REPORT
  // ==========================================
  const fetchReport = async (selectedPeriod) => {
    try {
      setLoading(true);
      setError("");

      let endpoint = "";

      if (selectedPeriod === "daily") {
        endpoint = "/reports/daily";
      }

      if (selectedPeriod === "weekly") {
        endpoint = "/reports/weekly";
      }

      if (selectedPeriod === "monthly") {
        endpoint = "/reports/monthly";
      }

      const response = await api.get(endpoint);

      setReport(response.data.data);
    } catch (error) {
      console.error("Report error:", error);

      setReport(null);

      setError(
        error.response?.data?.message ||
          "Unable to load report."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOAD REPORT WHEN PERIOD CHANGES
  // ==========================================
  useEffect(() => {
    if (period !== "custom") {
      fetchReport(period);
    }
  }, [period]);

  // ==========================================
  // CUSTOM REPORT
  // ==========================================
  const fetchCustomReport = async () => {
    if (!customStart || !customEnd) {
      setError("Please select both start and end dates.");
      return;
    }

    if (customStart > customEnd) {
      setError("Start date cannot be after end date.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/reports/custom?startDate=${customStart}&endDate=${customEnd}`
      );

      setReport(response.data.data);
      setPeriod("custom");
    } catch (error) {
      console.error("Custom report error:", error);

      setReport(null);

      setError(
        error.response?.data?.message ||
          "Unable to load custom report."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // FORMAT MONEY
  // ==========================================
  const formatAmount = (amount = 0) => {
    return `₹${Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // ==========================================
  // PERIOD TITLE
  // ==========================================
  const getPeriodTitle = () => {
    if (period === "daily") {
      return "Today's Report";
    }

    if (period === "weekly") {
      return "This Week";
    }

    if (period === "monthly") {
      return "This Month";
    }

    return "Custom Report";
  };

  // ==========================================
  // DATE RANGE TEXT
  // ==========================================
  const getDateRangeText = () => {
    if (!report) return "";

    if (period === "daily") {
      if (report.date === "today") {
        return "Transactions recorded today";
      }

      return `Report for ${report.date}`;
    }

    if (period === "weekly") {
      return `${new Date(
        report.weekStart
      ).toLocaleDateString("en-IN")} - ${new Date(
        report.weekEnd
      ).toLocaleDateString("en-IN")}`;
    }

    if (period === "monthly") {
      return `${new Date(
        report.monthStart
      ).toLocaleDateString("en-IN")} - ${new Date(
        report.monthEnd
      ).toLocaleDateString("en-IN")}`;
    }

    if (period === "custom") {
      return `${new Date(
        report.startDate
      ).toLocaleDateString("en-IN")} - ${new Date(
        report.endDate
      ).toLocaleDateString("en-IN")}`;
    }

    return "";
  };

  return (
    <div className="reports-page">

      <div className="reports-container">

        {/* =====================================
            HEADER
        ====================================== */}

        <header className="reports-header">

          <div className="reports-header-content">

            <span className="reports-eyebrow">
              FINANCIAL OVERVIEW
            </span>

            <h1>Reports</h1>

            <p>
              Track your business performance
              across different time periods.
            </p>

          </div>

        </header>

        {/* =====================================
            PERIOD TABS
        ====================================== */}

        <div className="report-tabs">

          <button
            type="button"
            className={
              period === "daily"
                ? "report-tab active"
                : "report-tab"
            }
            onClick={() => setPeriod("daily")}
          >
            Today
          </button>

          <button
            type="button"
            className={
              period === "weekly"
                ? "report-tab active"
                : "report-tab"
            }
            onClick={() => setPeriod("weekly")}
          >
            This Week
          </button>

          <button
            type="button"
            className={
              period === "monthly"
                ? "report-tab active"
                : "report-tab"
            }
            onClick={() => setPeriod("monthly")}
          >
            This Month
          </button>

        </div>

        {/* =====================================
            CUSTOM DATE RANGE
        ====================================== */}

        <section className="custom-report-card">

          <div className="custom-report-header">

            <span className="section-eyebrow">
              CUSTOM RANGE
            </span>

            <h2>Select dates</h2>

            <p>
              Generate a report for any period.
            </p>

          </div>

          <div className="custom-date-grid">

            <div className="date-field">

              <label htmlFor="startDate">
                From
              </label>

              <input
                id="startDate"
                type="date"
                value={customStart}
                onChange={(e) =>
                  setCustomStart(e.target.value)
                }
              />

            </div>

            <div className="date-field">

              <label htmlFor="endDate">
                To
              </label>

              <input
                id="endDate"
                type="date"
                value={customEnd}
                onChange={(e) =>
                  setCustomEnd(e.target.value)
                }
              />

            </div>

            <button
              type="button"
              className="generate-report-button"
              onClick={fetchCustomReport}
              disabled={loading}
            >
              {loading
                ? "Loading..."
                : "Generate Report"}
            </button>

          </div>

        </section>

        {/* =====================================
            ERROR
        ====================================== */}

        {error && (
          <div className="report-alert">

            <span>!</span>

            {error}

          </div>
        )}

        {/* =====================================
            LOADING
        ====================================== */}

        {loading ? (

          <div className="report-loading">

            <div className="report-spinner"></div>

            <p>
              Preparing your report...
            </p>

          </div>

        ) : report ? (

          <>

            {/* =================================
                REPORT HEADING
            ================================== */}

            <section className="report-heading">

              <div>

                <span className="section-eyebrow">
                  {period === "custom"
                    ? "CUSTOM PERIOD"
                    : "CURRENT PERIOD"}
                </span>

                <h2>
                  {getPeriodTitle()}
                </h2>

                <p>
                  {getDateRangeText()}
                </p>

              </div>

            </section>

            {/* =================================
                TOTAL COLLECTION
            ================================== */}

            <section className="total-collection-card">

              <div className="collection-top">

                <div>

                  <span className="collection-label">
                    TOTAL COLLECTION
                  </span>

                  <h2>
                    {formatAmount(
                      report.totalCollection
                    )}
                  </h2>

                </div>

                <div className="collection-icon">
                  ₹
                </div>

              </div>

              {/* PAYMENT BREAKDOWN */}

              <div className="payment-breakdown">

                <div className="payment-breakdown-item">

                  <div className="payment-info">

                    <span className="payment-dot cash-dot"></span>

                    <span>Cash</span>

                  </div>

                  <strong>
                    {formatAmount(
                      report.cashTotal
                    )}
                  </strong>

                </div>

                <div className="payment-breakdown-item">

                  <div className="payment-info">

                    <span className="payment-dot upi-dot"></span>

                    <span>UPI</span>

                  </div>

                  <strong>
                    {formatAmount(
                      report.upiTotal
                    )}
                  </strong>

                </div>

              </div>

            </section>

            {/* =================================
                TRANSACTION COUNT
            ================================== */}

            <div className="report-stat-grid single-stat">

              <div className="report-stat-card">

                <div className="stat-card-top">

                  <span className="stat-label">
                    TRANSACTIONS
                  </span>

                  <span className="stat-icon">
                    #
                  </span>

                </div>

                <strong>
                  {report.transactionCount || 0}
                </strong>

                <p>
                  Total transactions
                </p>

              </div>

            </div>

            {/* =================================
                PAYMENT SUMMARY
            ================================== */}

            <section className="payment-summary">

              <div className="summary-header">

                <span className="section-eyebrow">
                  PAYMENT SUMMARY
                </span>

                <h2>
                  Collection breakdown
                </h2>

              </div>

              {/* CASH */}

              <div className="summary-row">

                <div className="summary-row-left">

                  <div className="summary-icon cash-icon">
                    ₹
                  </div>

                  <div>

                    <strong>
                      Cash
                    </strong>

                    <span>
                      Physical payments
                    </span>

                  </div>

                </div>

                <div className="summary-row-right">

                  <strong>
                    {formatAmount(
                      report.cashTotal
                    )}
                  </strong>

                  <span>
                    {report.totalCollection
                      ? (
                          (Number(
                            report.cashTotal
                          ) /
                            Number(
                              report.totalCollection
                            )) *
                          100
                        ).toFixed(1)
                      : 0}
                    %
                  </span>

                </div>

              </div>

              {/* UPI */}

              <div className="summary-row">

                <div className="summary-row-left">

                  <div className="summary-icon upi-icon">
                    U
                  </div>

                  <div>

                    <strong>
                      UPI
                    </strong>

                    <span>
                      Digital payments
                    </span>

                  </div>

                </div>

                <div className="summary-row-right">

                  <strong>
                    {formatAmount(
                      report.upiTotal
                    )}
                  </strong>

                  <span>
                    {report.totalCollection
                      ? (
                          (Number(
                            report.upiTotal
                          ) /
                            Number(
                              report.totalCollection
                            )) *
                          100
                        ).toFixed(1)
                      : 0}
                    %
                  </span>

                </div>

              </div>

            </section>

          </>

        ) : (

          <div className="empty-report">

            <div className="empty-report-icon">
              ₹
            </div>

            <h2>
              No report available
            </h2>

            <p>
              There is no transaction data
              available for this period.
            </p>

          </div>

        )}

      </div>

    </div>
  );
};

export default Reports;