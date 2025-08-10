import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const CategoryFilter = ({ categories, categoryFilter, onCategoryChange }) => {
  const { isDarkMode } = useTheme();
  
  return (
    <div className="mb-3">
      <label className={`form-label fw-bold ${isDarkMode ? 'text-light' : ''}`}>
        Filter by Category:
      </label>
      <select
        className={`form-select ${isDarkMode ? 'bg-dark text-light border-secondary' : ''}`}
        value={categoryFilter}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="all">All Categories</option>
        {categories.map(category => (
          <option key={category} value={category}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
};