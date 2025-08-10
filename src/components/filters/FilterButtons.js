import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const FilterButtons = ({ filter, onFilterChange, stats }) => {
  const { isDarkMode } = useTheme();
  
  const filters = [
    { key: 'all', label: 'All', count: stats.total },
    { key: 'active', label: 'Active', count: stats.active },
    { key: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <div className="btn-group w-100 mb-3" role="group">
      {filters.map(f => (
        <button
          key={f.key}
          type="button"
          className={`btn ${filter === f.key ? 'btn-primary' : `btn-outline-${isDarkMode ? 'light' : 'primary'}`}`}
          onClick={() => onFilterChange(f.key)}
        >
          {f.label} ({f.count})
        </button>
      ))}
    </div>
  );
};