import { useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

import SummaryCard from "../components/dashboard/SummaryCard";
import QuickActions from "../components/dashboard/QuickActions";
import RecentTransactions from "../components/dashboard/RecentTransactions";

const Dashboard = () => {
  const { user } = useAuth();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDailyReport();
  }, []);

  const fetchDailyReport = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "/reports/daily"
      );

      setReport(response.data.data);

    } catch (error) {
      console.error(
        "Dashboard report error:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Failed to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        {error}
      </div>
    );
  }

  return (
    <div className="dashboard-page">

      {/* Header */}
      <header className="dashboard-header">

        <div>
          <p className="dashboard-greeting">
            Welcome back 👋
          </p>

          <h1>
            {user?.name || "User"}
          </h1>
        </div>

        <div className="dashboard-date">
          {new Date().toLocaleDateString(
            "en-IN",
            {
              day: "numeric",
              month: "short",
              year: "numeric",
            }
          )}
        </div>

      </header>

      {/* Summary */}
      <section className="summary-grid">

        <SummaryCard
          title="Today's Collection"
          value={`₹${Number(
            report?.totalCollection || 0
          ).toLocaleString("en-IN")}`}
          subtitle="Total collection today"
          icon="💰"
        />

        <SummaryCard
          title="Cash"
          value={`₹${Number(
            report?.cashTotal || 0
          ).toLocaleString("en-IN")}`}
          subtitle="Cash payments"
          icon="💵"
        />

        <SummaryCard
          title="UPI"
          value={`₹${Number(
            report?.upiTotal || 0
          ).toLocaleString("en-IN")}`}
          subtitle="UPI payments"
          icon="📱"
        />

        <SummaryCard
          title="Transactions"
          value={
            report?.transactionCount || 0
          }
          subtitle="Today's transactions"
          icon="🧾"
        />

      </section>

      {/* Quick Actions */}
      <QuickActions />

      {/* Recent Transactions */}
      <RecentTransactions
        transactions={
          report?.transactions || []
        }
      />

    </div>
  );
};

export default Dashboard;