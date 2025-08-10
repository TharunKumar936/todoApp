import React, { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const { isDarkMode } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const getCategoryColor = (category) => {
    const colors = {
      work: 'primary',
      personal: 'info',
      shopping: 'warning',
      health: 'success',
      education: 'secondary',
      other: 'dark'
    };
    return colors[category] || 'secondary';
  };

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      onEdit(todo.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;
  const isDueSoon = todo.dueDate && 
    new Date(todo.dueDate) <= new Date(Date.now() + 24 * 60 * 60 * 1000) && 
    !todo.completed;

  return (
    <div className={`card mb-2 ${isDarkMode ? 'bg-dark border-secondary' : ''} 
      ${todo.completed ? 'opacity-75' : ''} 
      ${isOverdue ? 'border-danger' : isDueSoon ? 'border-warning' : ''}`}>
      <div className="card-body p-3">
        <div className="d-flex align-items-center justify-content-between">
          <div className="flex-grow-1 me-3">
            <div className="d-flex align-items-center mb-2">
              <input
                type="checkbox"
                className="form-check-input me-2"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
              />
              {isEditing ? (
                <input
                  type="text"
                  className={`form-control ${isDarkMode ? 'bg-dark text-light border-secondary' : ''}`}
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={handleEdit}
                  onKeyDown={handleKeyPress}
                  autoFocus
                />
              ) : (
                <span
                  className={`${todo.completed ? 'text-decoration-line-through text-muted' : ''} 
                    ${isDarkMode ? 'text-light' : ''}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setIsEditing(true)}
                >
                  {todo.text}
                </span>
              )}
            </div>
            <div className="d-flex flex-wrap gap-2 align-items-center">
              <span className={`badge bg-${getCategoryColor(todo.category)}`}>
                {todo.category}
              </span>
              {todo.dueDate && (
                <span className={`badge ${isOverdue ? 'bg-danger' : isDueSoon ? 'bg-warning' : 'bg-secondary'}`}>
                  <i className="fas fa-calendar-alt me-1"></i>
                  {new Date(todo.dueDate).toLocaleDateString()}
                </span>
              )}
              <small className={`text-muted ${isDarkMode ? 'text-light-50' : ''}`}>
                Created: {new Date(todo.createdAt).toLocaleDateString()}
              </small>
            </div>
          </div>
          <div className="d-flex gap-1">
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => setIsEditing(true)}
              disabled={todo.completed}
            >
              <i className="fas fa-edit"></i>
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(todo.id)}
            >
              <i className="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};