import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const Header = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  
  return (
    <header className={`py-4 mb-4 border-bottom ${isDarkMode ? 'border-secondary' : ''}`}>
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h1 className={`h2 mb-0 ${isDarkMode ? 'text-light' : ''}`}>
            <i className="fas fa-tasks me-3 text-primary"></i>
            Enhanced Todo List
          </h1>
          <p className={`text-muted mb-0 ${isDarkMode ? 'text-light-50' : ''}`}>
            Stay organized and productive
          </p>
        </div>
        <button
          className={`btn btn-outline-${isDarkMode ? 'light' : 'dark'}`}
          onClick={toggleTheme}
          title="Toggle Dark Mode (Alt+T)"
        >
          <i className={`fas fa-${isDarkMode ? 'sun' : 'moon'} me-2`}></i>
          {isDarkMode ? 'Light' : 'Dark'} Mode
        </button>
      </div>
    </header>
  );
};