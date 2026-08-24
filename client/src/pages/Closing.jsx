import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Closing = () => {
  const navigate = useNavigate();

  const [report, setReport] = useState(null);
  const [closing, setClosing] = useState(null);

  const [loading, setLoading] = useState(true);
  const [closingDay, setClosingDay] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showConfirm, setShowConfirm] = useState(false);

  // ==========================================
  // GET TODAY'S REPORT
  // ==========================================

  const fetchTodayReport = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/reports/daily");

      setReport(response.data.data);
    } catch (error) {
      console.error("Today's report error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load today's report."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // CHECK TODAY'S CLOSING
  // ==========================================

  const fetchTodayClosing = async () => {
    try {
      const response = await api.get(
        "/closing/status"
      );

      if (response.data.success) {
        setClosing(response.data.data?.closing || null);
      }
    } catch (error) {
      console.error(
        "Today's closing status error:",
        error
      );

      // If closing doesn't exist yet, that's okay.
      setClosing(null);
    }
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {
    const loadClosingPage = async () => {
      await Promise.all([
        fetchTodayReport(),
        fetchTodayClosing(),
      ]);
    };

    loadClosingPage();
  }, []);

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
  // FORMAT TIME
  // ==========================================

  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  // ==========================================
  // CLOSE DAY
  // ==========================================

  const handleCloseDay = async () => {
  try {
    setClosingDay(true);
    setError("");
    setSuccess("");

    const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
      }).format(new Date());

    console.log("Closing date being sent:", today);

    const response = await api.post("/closing", {
        date: today,
  });
  


    if (response.data.success) {
      setSuccess(
        "Today's business day has been closed successfully."
      );

      setClosing(
        response.data.data?.closing || null
      );

      setShowConfirm(false);
    }
  } catch (error) {
    console.error("Close day error:", error);

    setError(
      error.response?.data?.message ||
        "Unable to close today's business day."
    );
  } finally {
    setClosingDay(false);
  }
};

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="closing-page">

        <div className="closing-loading">

          <div className="closing-spinner"></div>

          <p>
            Preparing today's closing...
          </p>

        </div>

      </div>
    );
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className="closing-page">

      <div className="closing-container">

        {/* =====================================
            HEADER
        ====================================== */}

        <header className="closing-header">

          <button
            type="button"
            className="closing-back-button"
            onClick={() => navigate("/dashboard")}
          >
            ←
          </button>

          <div>

            <span className="closing-eyebrow">
              BUSINESS OPERATIONS
            </span>

            <h1>
              Day Closing
            </h1>

            <p>
              Review today's collection before
              closing the business day.
            </p>

          </div>

        </header>

        {/* =====================================
            DATE
        ====================================== */}

        <section className="closing-date-card">

          <div className="closing-date-icon">
            ◷
          </div>

          <div>

            <span>
              TODAY
            </span>

            <strong>
              {new Date().toLocaleDateString(
                "en-IN",
                {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              )}
            </strong>

          </div>

        </section>

        {/* =====================================
            ERROR
        ====================================== */}

        {error && (
          <div className="closing-alert error">

            <span>!</span>

            <p>
              {error}
            </p>

          </div>
        )}

        {/* =====================================
            SUCCESS
        ====================================== */}

        {success && (
          <div className="closing-alert success">

            <span>✓</span>

            <p>
              {success}
            </p>

          </div>
        )}

        {/* =====================================
            CLOSED STATE
        ====================================== */}

        {closing ? (

          <section className="day-closed-card">

            <div className="closed-icon">
              ✓
            </div>

            <span className="closed-eyebrow">
              DAY CLOSED
            </span>

            <h2>
              Today's business day is closed
            </h2>

            <p>
              No more transactions should be
              recorded for this business day.
            </p>

            <div className="closed-time">

              <span>
                Closed at
              </span>

              <strong>
                {formatTime(closing.closedAt)}
              </strong>

            </div>

            <button
              type="button"
              className="history-button"
              onClick={() =>
                navigate("/closing-history")
              }
            >
              View Closing History →
            </button>

          </section>

        ) : (

          <>

            {/* =================================
                TOTAL COLLECTION
            ================================== */}

            <section className="closing-total-card">

              <div>

                <span>
                  TODAY'S COLLECTION
                </span>

                <h2>
                  {formatAmount(
                    report?.totalCollection
                  )}
                </h2>

              </div>

              <div className="closing-total-icon">
                ₹
              </div>

            </section>

            {/* =================================
                SUMMARY
            ================================== */}

            <section className="closing-summary">

              <div className="closing-summary-header">

                <div>

                  <span>
                    CLOSING SUMMARY
                  </span>

                  <h2>
                    Today's numbers
                  </h2>

                </div>

              </div>

              {/* CASH */}

              <div className="closing-summary-row">

                <div className="closing-summary-left">

                  <div className="closing-summary-icon">
                    ₹
                  </div>

                  <div>

                    <strong>
                      Cash collection
                    </strong>

                    <span>
                      Physical payments
                    </span>

                  </div>

                </div>

                <strong>
                  {formatAmount(
                    report?.cashTotal
                  )}
                </strong>

              </div>

              {/* UPI */}

              <div className="closing-summary-row">

                <div className="closing-summary-left">

                  <div className="closing-summary-icon">
                    U
                  </div>

                  <div>

                    <strong>
                      UPI collection
                    </strong>

                    <span>
                      Digital payments
                    </span>

                  </div>

                </div>

                <strong>
                  {formatAmount(
                    report?.upiTotal
                  )}
                </strong>

              </div>

              {/* TRANSACTIONS */}

              <div className="closing-summary-row">

                <div className="closing-summary-left">

                  <div className="closing-summary-icon">
                    #
                  </div>

                  <div>

                    <strong>
                      Transactions
                    </strong>

                    <span>
                      Total transactions today
                    </span>

                  </div>

                </div>

                <strong>
                  {report?.transactionCount || 0}
                </strong>

              </div>

            </section>

            {/* =================================
                WARNING
            ================================== */}

            <div className="closing-warning">

              <div className="closing-warning-icon">
                !
              </div>

              <div>

                <strong>
                  Before you close
                </strong>

                <p>
                  Make sure today's cash and UPI
                  collections are correct. Once the
                  day is closed, it should not be
                  changed.
                </p>

              </div>

            </div>

            {/* =================================
                CLOSE BUTTON
            ================================== */}

            <button
              type="button"
              className="close-day-button"
              onClick={() => setShowConfirm(true)}
            >
              <span>
                Close Day
              </span>

              <span>
                🔒
              </span>

            </button>

            <button
              type="button"
              className="closing-history-link"
              onClick={() =>
                navigate("/closing-history")
              }
            >
              View closing history
            </button>

          </>

        )}

        {/* =====================================
            CONFIRMATION MODAL
        ====================================== */}

        {showConfirm && (

          <div className="closing-modal-overlay">

            <div className="closing-modal">

              <div className="modal-lock-icon">
                🔒
              </div>

              <span className="modal-eyebrow">
                CONFIRM DAY CLOSING
              </span>

              <h2>
                Close today's business day?
              </h2>

              <p>
                You're about to close today's
                transactions. This action should
                only be performed after verifying
                your collection totals.
              </p>

              <div className="modal-total">

                <span>
                  Today's collection
                </span>

                <strong>
                  {formatAmount(
                    report?.totalCollection
                  )}
                </strong>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="modal-cancel"
                  onClick={() =>
                    setShowConfirm(false)
                  }
                  disabled={closingDay}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="modal-confirm"
                  onClick={handleCloseDay}
                  disabled={closingDay}
                >
                  {closingDay
                    ? "Closing..."
                    : "Confirm & Close"}
                </button>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
};

export default Closing;