import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const EmptyState = ({ searchTerm, categoryFilter }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`text-center py-5 ${isDarkMode ? 'text-light' : ''}`}>
      <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
      <h4>No todos found</h4>
      <p className="text-muted">
        {searchTerm || categoryFilter !== 'all' 
          ? 'Try adjusting your search or filters'
          : 'Add your first todo to get started!'}
      </p>
    </div>
  );
};