import React, { useState, forwardRef } from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export const AddTodoForm = forwardRef(({ onAdd }, ref) => {
  const { isDarkMode } = useTheme();
  const [formData, setFormData] = useState({
    text: '',
    category: 'personal',
    dueDate: ''
  });
  const [errors, setErrors] = useState({});
  
  const categories = ['personal', 'work', 'shopping', 'health', 'education', 'other'];
  
  const validateForm = () => {
    const newErrors = {};
    if (!formData.text.trim()) {
      newErrors.text = 'Todo text is required';
    } else if (formData.text.trim().length < 3) {
      newErrors.text = 'Todo must be at least 3 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onAdd({
        text: formData.text.trim(),
        category: formData.category,
        dueDate: formData.dueDate || null
      });
      setFormData({ text: '', category: 'personal', dueDate: '' });
      setErrors({});
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className={`card mb-4 ${isDarkMode ? 'bg-dark border-secondary' : 'bg-light'}`}>
      <div className="card-body">
        <h5 className={`card-title ${isDarkMode ? 'text-light' : ''}`}>
          <i className="fas fa-plus-circle me-2 text-success"></i>
          Add New Todo
        </h5>
        <div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <input
                type="text"
                ref={ref} // ✅ Attach the forwarded ref here
                className={`form-control ${isDarkMode ? 'bg-dark text-light border-secondary' : ''} ${errors.text ? 'is-invalid' : ''}`}
                placeholder="Enter your todo..."
                value={formData.text}
                onChange={(e) => handleInputChange('text', e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
              />
              {errors.text && (
                <div className="invalid-feedback d-block">{errors.text}</div>
              )}
            </div>
            <div className="col-md-3 mb-3">
              <select
                className={`form-select ${isDarkMode ? 'bg-dark text-light border-secondary' : ''}`}
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-3 mb-3">
              <input
                type="date"
                className={`form-control ${isDarkMode ? 'bg-dark text-light border-secondary' : ''}`}
                value={formData.dueDate}
                onChange={(e) => handleInputChange('dueDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
          <button onClick={handleSubmit} className="btn btn-success">
            <i className="fas fa-plus me-1"></i>
            Add Todo
          </button>
        </div>
      </div>
    </div>
  );
});
