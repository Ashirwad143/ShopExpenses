import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const ClosingHistory = () => {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchClosingHistory();
  }, []);

  const fetchClosingHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/closing/history");

      console.log("Closing history:", response.data);

      if (response.data.success) {
        setHistory(response.data.data?.closings || []);
      }
    } catch (error) {
      console.error("Closing history error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load closing history."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  if (loading) {
    return (
      <div className="closing-history-page">
        <div className="closing-history-loading">
          <div className="closing-history-spinner"></div>
          <p>Loading closing history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="closing-history-page">
      <div className="closing-history-container">

        {/* Header */}
        <header className="closing-history-header">

          <button
            type="button"
            className="closing-history-back"
            onClick={() => navigate("/closing")}
          >
            ←
          </button>

          <div>
            <span className="closing-history-eyebrow">
              BUSINESS RECORDS
            </span>

            <h1>Closing history</h1>

            <p>
              Review your previously closed business days.
            </p>
          </div>

        </header>

        {/* Error */}
        {error && (
          <div className="closing-history-error">
            <span>!</span>
            <p>{error}</p>

            <button onClick={fetchClosingHistory}>
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!error && history.length === 0 && (
          <div className="closing-history-empty">

            <div className="closing-empty-icon">
              ◷
            </div>

            <span className="closing-history-eyebrow">
              NO RECORDS
            </span>

            <h2>No closing history yet</h2>

            <p>
              Once you close a business day, its
              summary will appear here.
            </p>

            <button
              onClick={() => navigate("/closing")}
              className="closing-empty-button"
            >
              Go to Day Closing
            </button>

          </div>
        )}

        {/* History */}
        {!error && history.length > 0 && (
          <div className="closing-history-list">

            <div className="closing-history-count">
              <span>PREVIOUS CLOSINGS</span>

              <strong>
                {history.length}
              </strong>
            </div>

            {history.map((closing) => (
              <article
                className="closing-history-card"
                key={closing._id}
              >

                {/* Card Header */}
                <div className="closing-history-card-header">

                  <div>
                    <span className="closing-history-date-label">
                      BUSINESS DAY
                    </span>

                    <h2>
                      {formatDate(
                        closing.date ||
                        closing.closingDate ||
                        closing.createdAt
                      )}
                    </h2>
                  </div>

                  <div className="closing-history-lock">
                    🔒
                  </div>

                </div>

                {/* Closed Time */}
                <div className="closing-history-time">
                  Closed at{" "}
                  <strong>
                    {formatTime(
                      closing.closedAt ||
                      closing.createdAt
                    )}
                  </strong>
                </div>

                {/* Total */}
                <div className="closing-history-total">

                  <div>
                    <span>Total collection</span>

                    <strong>
                      ₹
                      {formatAmount(
                        closing.totalCollection
                      )}
                    </strong>
                  </div>

                  <div className="closing-history-total-icon">
                    ₹
                  </div>

                </div>

                {/* Breakdown */}
                <div className="closing-history-breakdown">

                  <div className="closing-history-row">

                    <div className="closing-history-row-left">
                      <span className="history-row-icon">
                        ₹
                      </span>

                      <div>
                        <strong>Cash</strong>
                        <small>
                          Cash collection
                        </small>
                      </div>
                    </div>

                    <strong>
                      ₹
                      {formatAmount(
                        closing.cashTotal
                      )}
                    </strong>

                  </div>

                  <div className="closing-history-row">

                    <div className="closing-history-row-left">
                      <span className="history-row-icon upi">
                        U
                      </span>

                      <div>
                        <strong>UPI</strong>
                        <small>
                          Digital collection
                        </small>
                      </div>
                    </div>

                    <strong>
                      ₹
                      {formatAmount(
                        closing.upiTotal
                      )}
                    </strong>

                  </div>

                  <div className="closing-history-row">

                    <div className="closing-history-row-left">
                      <span className="history-row-icon count">
                        #
                      </span>

                      <div>
                        <strong>Transactions</strong>
                        <small>
                          Total transactions
                        </small>
                      </div>
                    </div>

                    <strong>
                      {closing.transactionCount || 0}
                    </strong>

                  </div>

                </div>

              </article>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default ClosingHistory;