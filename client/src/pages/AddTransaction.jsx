import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AddTransaction = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    amount: "",
    paymentMethod: "cash",
    note: "",
    transactionDate: new Date().toISOString().split("T")[0],
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const amount = Number(formData.amount);

    if (!formData.amount || amount <= 0) {
      setError("Enter a valid amount.");
      return;
    }

    if (!["cash", "upi"].includes(formData.paymentMethod)) {
      setError("Select a valid payment method.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/transactions", {
        amount,
        paymentMethod: formData.paymentMethod,
        note: formData.note.trim(),
        transactionDate: formData.transactionDate,
      });

      setSuccess("Transaction added successfully.");

      setFormData({
        amount: "",
        paymentMethod: "cash",
        note: "",
        transactionDate: new Date()
          .toISOString()
          .split("T")[0],
      });

      setTimeout(() => {
        navigate("/transactions");
      }, 700);

    } catch (error) {
      console.error("Add transaction error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to add transaction. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transaction-page">

      <div className="transaction-container">

        {/* Header */}
        <header className="transaction-header">

          <button
            type="button"
            className="back-button"
            onClick={() => navigate("/dashboard")}
            aria-label="Go back"
          >
            ←
          </button>

          <div>
            <p className="page-eyebrow">
              Transactions
            </p>

            <h1>Add transaction</h1>
          </div>

        </header>

        {/* Form */}
        <form
          className="transaction-form"
          onSubmit={handleSubmit}
        >

          {/* Amount */}
          <section className="amount-section">

            <label htmlFor="amount">
              Amount
            </label>

            <div className="amount-input-wrapper">

              <span className="currency-symbol">
                ₹
              </span>

              <input
                id="amount"
                type="number"
                name="amount"
                inputMode="decimal"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={handleChange}
                autoFocus
              />

            </div>

          </section>

          {/* Payment Method */}
          <section className="form-section">

            <label className="field-label">
              Payment method
            </label>

            <div className="payment-options">

              <button
                type="button"
                className={`payment-option ${
                  formData.paymentMethod === "cash"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    paymentMethod: "cash",
                  }))
                }
              >
                <span className="payment-option-icon">
                  ₹
                </span>

                <span className="payment-option-content">
                  <strong>Cash</strong>
                  <small>Physical payment</small>
                </span>

                <span className="payment-radio">
                  {formData.paymentMethod === "cash"
                    ? "✓"
                    : ""}
                </span>
              </button>

              <button
                type="button"
                className={`payment-option ${
                  formData.paymentMethod === "upi"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    paymentMethod: "upi",
                  }))
                }
              >
                <span className="payment-option-icon">
                  UPI
                </span>

                <span className="payment-option-content">
                  <strong>UPI</strong>
                  <small>Digital payment</small>
                </span>

                <span className="payment-radio">
                  {formData.paymentMethod === "upi"
                    ? "✓"
                    : ""}
                </span>
              </button>

            </div>

          </section>

          {/* Date */}
          <section className="form-section">

            <label
              htmlFor="transactionDate"
              className="field-label"
            >
              Transaction date
            </label>

            <input
              id="transactionDate"
              type="date"
              name="transactionDate"
              value={formData.transactionDate}
              onChange={handleChange}
              className="standard-input"
            />

          </section>

          {/* Note */}
          <section className="form-section">

            <div className="field-label-row">

              <label
                htmlFor="note"
                className="field-label"
              >
                Note
              </label>

              <span>
                Optional
              </span>

            </div>

            <textarea
              id="note"
              name="note"
              rows="3"
              maxLength="200"
              placeholder="Add a short note..."
              value={formData.note}
              onChange={handleChange}
              className="standard-input note-input"
            />

          </section>

          {/* Messages */}
          {error && (
            <div className="form-alert error">
              {error}
            </div>
          )}

          {success && (
            <div className="form-alert success">
              {success}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="save-transaction-button"
            disabled={loading}
          >
            {loading
              ? "Saving transaction..."
              : "Save transaction"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddTransaction;