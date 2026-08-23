import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AppLayout = () => {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    {
      path: "/dashboard",
      label: "Home",
      icon: "⌂",
    },
    {
      path: "/transactions",
      label: "Transactions",
      icon: "₹",
    },
    {
      path: "/reports",
      label: "Reports",
      icon: "▥",
    },
    {
      path: "/closing",
      label: "Closing",
      icon: "✓",
    },
  ];

  return (
    <div className="app-shell">

      {/* Header */}
      <header className="app-header">

        <div
          className="app-brand"
          onClick={() => navigate("/dashboard")}
        >
          <div className="app-brand-mark">
            ₹
          </div>

          <div>
            <h1>ShopExpenses</h1>
            <span>Business tracker</span>
          </div>
        </div>

        <div className="app-header-right">

          <div className="app-user">

            <div className="app-user-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="app-user-info">
              <strong>
                {user?.name || "User"}
              </strong>

              <span>
                {user?.email || ""}
              </span>
            </div>

          </div>

          <button
            className="app-logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </header>

      {/* Page Content */}
      <main className="app-main">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav">

        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `mobile-nav-item ${
                isActive ? "active" : ""
              }`
            }
          >
            <span className="mobile-nav-icon">
              {item.icon}
            </span>

            <span className="mobile-nav-label">
              {item.label}
            </span>
          </NavLink>
        ))}

      </nav>

    </div>
  );
};

export default AppLayout;