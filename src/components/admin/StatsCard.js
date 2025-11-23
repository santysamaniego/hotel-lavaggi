import React from 'react';

const StatsCard = ({ title, value, subtitle, icon, color = 'primary' }) => {
  return (
    <div className={`stats-card ${color}`}>
      <h3>{title}</h3>
      <div className="value">{value}</div>
      <div className="subtitle">{subtitle}</div>
      <div className="icon">{icon}</div>
    </div>
  );
};

export default StatsCard;