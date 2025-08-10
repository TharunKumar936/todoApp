import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const SearchBar = ({ searchTerm, onSearch }) => {
  const { isDarkMode } = useTheme();
  
  return (
    <div className="mb-3">
      <div className="input-group">
        <span className={`input-group-text ${isDarkMode ? 'bg-dark text-light border-secondary' : ''}`}>
          <i className="fas fa-search"></i>
        </span>
        <input
          type="text"
          className={`form-control ${isDarkMode ? 'bg-dark text-light border-secondary' : ''}`}
          placeholder="Search todos..."
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
    </div>
  );
};