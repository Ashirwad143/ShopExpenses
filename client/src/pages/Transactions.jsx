import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Transactions = () => {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/transactions");

      setTransactions(
        response.data?.data?.transactions || []
      );
    } catch (error) {
      console.error("Get transactions error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load transactions."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesFilter =
        filter === "all" ||
        transaction.paymentMethod === filter;

      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        transaction.note
          ?.toLowerCase()
          .includes(searchText) ||
        transaction.paymentMethod
          ?.toLowerCase()
          .includes(searchText) ||
        String(transaction.amount).includes(searchText);

      return matchesFilter && matchesSearch;
    });
  }, [transactions, filter, search]);

  const totalAmount = useMemo(() => {
    return filteredTransactions.reduce(
      (total, transaction) =>
        total + Number(transaction.amount || 0),
      0
    );
  }, [filteredTransactions]);

  const formatAmount = (amount) => {
    return `₹${Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="transactions-loading-page">
        <div className="transactions-loading-card">
          <div className="loading-logo">₹</div>

          <div className="loading-lines">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>Loading transactions</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="transactions-loading-page">
        <div className="transaction-error-card">
          <div className="error-symbol">!</div>

          <h2>Something went wrong</h2>

          <p>{error}</p>

          <button
            onClick={fetchTransactions}
            className="retry-button-modern"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="transactions-page-modern">
      <div className="transactions-container-modern">

        {/* HEADER */}

        <header className="transactions-topbar">

          <div className="transactions-title-area">
            <span className="section-label">
              ACTIVITY
            </span>

            <h1>Transactions</h1>

            <p>
              Track every payment in one place
            </p>
          </div>

          <button
            className="modern-add-button"
            onClick={() =>
              navigate("/transactions/add")
            }
          >
            <span>+</span>
            <b>Add transaction</b>
          </button>

        </header>

        {/* SUMMARY */}

        <section className="transactions-summary">

          <div className="summary-main">

            <span>Total shown</span>

            <strong>
              {formatAmount(totalAmount)}
            </strong>

          </div>

          <div className="summary-count">

            <span>Transactions</span>

            <strong>
              {filteredTransactions.length}
            </strong>

          </div>

        </section>

        {/* SEARCH */}

        <div className="transaction-search">

          <span className="search-icon">
            ⌕
          </span>

          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}

        </div>

        {/* FILTER */}

        <div className="transaction-filters">

          {["all", "cash", "upi"].map((item) => (
            <button
              key={item}
              className={
                filter === item
                  ? "filter-button active"
                  : "filter-button"
              }
              onClick={() => setFilter(item)}
            >
              {item === "all"
                ? "All"
                : item === "cash"
                ? "Cash"
                : "UPI"}
            </button>
          ))}

        </div>

        {/* LIST */}

        {filteredTransactions.length === 0 ? (
          <div className="modern-empty-state">

            <div className="empty-circle">
              <span>₹</span>
            </div>

            <h2>
              {search || filter !== "all"
                ? "No matching transactions"
                : "No transactions yet"}
            </h2>

            <p>
              {search || filter !== "all"
                ? "Try changing your search or filter."
                : "Start recording your shop transactions to keep your finances organized."}
            </p>

            {!search && filter === "all" && (
              <button
                onClick={() =>
                  navigate("/transactions/add")
                }
                className="empty-primary-button"
              >
                Add transaction
              </button>
            )}

          </div>
        ) : (

          <div className="modern-transaction-list">

            {filteredTransactions.map(
              (transaction, index) => (

                <article
                  key={transaction._id}
                  className="modern-transaction-card"
                  style={{
                    animationDelay: `${index * 45}ms`,
                  }}
                >

                  <div className="modern-transaction-left">

                    <div
                      className={`modern-method ${
                        transaction.paymentMethod
                      }`}
                    >
                      {transaction.paymentMethod ===
                      "cash"
                        ? "₹"
                        : "U"}
                    </div>

                    <div className="modern-transaction-info">

                      <h3>
                        {transaction.note?.trim() ||
                          "Transaction"}
                      </h3>

                      <div className="transaction-details">

                        <span>
                          {transaction.paymentMethod ===
                          "cash"
                            ? "Cash"
                            : "UPI"}
                        </span>

                        <i></i>

                        <span>
                          {formatDate(
                            transaction.transactionDate
                          )}
                        </span>

                        <i></i>

                        <span>
                          {formatTime(
                            transaction.transactionDate
                          )}
                        </span>

                      </div>

                    </div>

                  </div>

                  <div className="modern-transaction-right">

                    <strong>
                      {formatAmount(
                        transaction.amount
                      )}
                    </strong>

                    <button
                      className="transaction-more"
                      onClick={() =>
                        navigate(
                          `/transactions/${transaction._id}/edit`
                        )
                      }
                    >
                      <span></span>
                      <span></span>
                      <span></span>
                    </button>

                  </div>

                </article>

              )
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default Transactions;