export const getCategoryColor = (category) => {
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

export const isOverdue = (dueDate, completed) => {
  return dueDate && new Date(dueDate) < new Date() && !completed;
};

export const isDueSoon = (dueDate, completed) => {
  return dueDate && 
    new Date(dueDate) <= new Date(Date.now() + 24 * 60 * 60 * 1000) && 
    !completed;
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString();
};

export const calculateCompletionRate = (total, completed) => {
  return total > 0 ? Math.round((completed / total) * 100) : 0;
};

export const generateTodoId = () => {
  return Date.now();
};

export const validateTodoText = (text) => {
  if (!text.trim()) {
    return 'Todo text is required';
  }
  if (text.trim().length < 3) {
    return 'Todo must be at least 3 characters';
  }
  return null;
};