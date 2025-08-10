import { useState, useEffect, useCallback, useMemo } from 'react';

export const useTodos = () => {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todoApp_todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('todoApp_todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((todoData) => {
    const newTodo = {
      id: Date.now(),
      text: todoData.text,
      completed: false,
      category: todoData.category || 'personal',
      dueDate: todoData.dueDate || null,
      createdAt: new Date().toISOString(),
    };
    setTodos(prev => [...prev, newTodo]);
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  const editTodo = useCallback((id, newText) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  }, []);

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      const matchesFilter = filter === 'all' || 
        (filter === 'active' && !todo.completed) || 
        (filter === 'completed' && todo.completed);
      
      const matchesCategory = categoryFilter === 'all' || todo.category === categoryFilter;
      
      const matchesSearch = searchTerm === '' || 
        todo.text.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesFilter && matchesCategory && matchesSearch;
    });
  }, [todos, filter, categoryFilter, searchTerm]);

  const categories = useMemo(() => {
    const cats = [...new Set(todos.map(todo => todo.category))];
    return cats.length > 0 ? cats : ['personal'];
  }, [todos]);

  const stats = useMemo(() => ({
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length,
  }), [todos]);

  return {
    todos: filteredTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    filter,
    setFilter,
    categoryFilter,
    setCategoryFilter,
    searchTerm,
    setSearchTerm,
    categories,
    stats,
  };
};