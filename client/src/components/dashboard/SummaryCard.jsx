const SummaryCard = ({
  title,
  value,
  subtitle,
  icon,
}) => {
  return (
    <div className="summary-card">

      <div className="summary-card-top">

        <div>
          <p className="summary-title">
            {title}
          </p>

          <h2 className="summary-value">
            {value}
          </h2>
        </div>

        <div className="summary-icon">
          {icon}
        </div>

      </div>

      {subtitle && (
        <p className="summary-subtitle">
          {subtitle}
        </p>
      )}

    </div>
  );
};

export default SummaryCard;