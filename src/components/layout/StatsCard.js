import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const StatsCard = ({ stats }) => {
  const { isDarkMode } = useTheme();
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className={`card mb-4 ${isDarkMode ? 'bg-dark border-secondary' : 'bg-light'}`}>
      <div className="card-body">
        <h6 className={`card-title ${isDarkMode ? 'text-light' : ''}`}>
          <i className="fas fa-chart-pie me-2 text-info"></i>
          Statistics
        </h6>
        <div className="row text-center">
          <div className="col-4">
            <h5 className="text-primary">{stats.total}</h5>
            <small className={isDarkMode ? 'text-light-50' : 'text-muted'}>Total</small>
          </div>
          <div className="col-4">
            <h5 className="text-success">{stats.completed}</h5>
            <small className={isDarkMode ? 'text-light-50' : 'text-muted'}>Completed</small>
          </div>
          <div className="col-4">
            <h5 className="text-warning">{completionRate}%</h5>
            <small className={isDarkMode ? 'text-light-50' : 'text-muted'}>Progress</small>
          </div>
        </div>
        {stats.total > 0 && (
          <div className="progress mt-2" style={{ height: '8px' }}>
            <div
              className="progress-bar bg-success"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        )}
      </div>
    </div>
  );
};