const RecentTransactions = ({ transactions = [] }) => {
  return (
    <div className="recent-transactions">

      <div className="section-header">
        <h3>Recent Transactions</h3>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-transactions">
          <div className="empty-icon">
            💸
          </div>

          <p>No transactions yet</p>

          <span>
            Your recent transactions will appear here.
          </span>
        </div>
      ) : (
        <div className="transaction-list">

          {transactions.map((transaction) => (
            <div
              className="transaction-item"
              key={transaction._id}
            >

              <div className="transaction-info">

                <div className="transaction-icon">
                  {transaction.paymentMethod === "cash"
                    ? "💵"
                    : "📱"}
                </div>

                <div>
                  <h4>
                    {transaction.note ||
                      "Transaction"}
                  </h4>

                  <p>
                    {transaction.paymentMethod
                      .toUpperCase()}
                  </p>
                </div>

              </div>

              <strong>
                ₹{Number(transaction.amount).toLocaleString("en-IN")}
              </strong>

            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default RecentTransactions;