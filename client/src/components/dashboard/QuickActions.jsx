import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="quick-actions">

      <h3>Quick Actions</h3>

      <div className="quick-actions-grid">

        <button
          onClick={() => navigate("/transactions/add")}
        >
          <span>➕</span>
          Add Transaction
        </button>

        <button
          onClick={() => navigate("/transactions")}
        >
          <span>💰</span>
          Transactions
        </button>

        <button
          onClick={() => navigate("/reports")}
        >
          <span>📊</span>
          Reports
        </button>

        <button
          onClick={() => navigate("/closing")}
        >
          <span>🔒</span>
          Close Day
        </button>

      </div>

    </div>
  );
};

export default QuickActions;