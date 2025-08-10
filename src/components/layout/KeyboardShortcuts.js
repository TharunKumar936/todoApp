import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const KeyboardShortcuts = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`card ${isDarkMode ? 'bg-dark border-secondary' : ''}`}>
      <div className="card-body">
        <h6 className={`card-title ${isDarkMode ? 'text-light' : ''}`}>
          <i className="fas fa-keyboard me-2 text-success"></i>
          Keyboard Shortcuts
        </h6>
        <ul className={`list-unstyled mb-0 small ${isDarkMode ? 'text-light-50' : 'text-muted'}`}>
          <li><kbd>Alt + T</kbd> Toggle dark mode</li>
          <li><kbd>Alt + N</kbd> Focus new todo input</li>
          <li><kbd>Enter</kbd> Save edit</li>
          <li><kbd>Escape</kbd> Cancel edit</li>
        </ul>
      </div>
    </div>
  );
};