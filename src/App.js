import React, { useEffect, useRef } from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { useTodos } from './hooks/useTodos';
import {
  Header,
  AddTodoForm,
  SearchBar,
  CategoryFilter,
  FilterButtons,
  TodoItem,
  StatsCard,
  KeyboardShortcuts,
  EmptyState
} from './components';

const AppContent = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const {
    todos,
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
  } = useTodos();

  const newTodoInputRef = useRef(null);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey) {
        switch (e.key.toLowerCase()) {
          case 't':
            e.preventDefault();
            toggleTheme();
            break;
          case 'n':
            e.preventDefault();
            newTodoInputRef.current?.focus();
            break;
          default:
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [toggleTheme]);

  return (
    <div className={`min-vh-100 ${isDarkMode ? 'bg-dark' : 'bg-light'}`}>
      <div className="container py-4">
        <Header />

        <div className="row">
          <div className="col-lg-8">
            <AddTodoForm ref={newTodoInputRef} onAdd={addTodo} />


            <div className="d-flex flex-column flex-md-row gap-3 mb-4">
              <div className="flex-grow-1">
                <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
              </div>
              <div style={{ minWidth: '200px' }}>
                <CategoryFilter
                  categories={categories}
                  categoryFilter={categoryFilter}
                  onCategoryChange={setCategoryFilter}
                />
              </div>
            </div>

            <FilterButtons filter={filter} onFilterChange={setFilter} stats={stats} />

            <div className="todos-container">
              {todos.length === 0 ? (
                <EmptyState searchTerm={searchTerm} categoryFilter={categoryFilter} />
              ) : (
                todos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={editTodo}
                  />
                ))
              )}
            </div>
          </div>

          <div className="col-lg-4">
            <StatsCard stats={stats} />
            <KeyboardShortcuts />
          </div>
        </div>
      </div>

      {/* Bootstrap CSS */}
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
        rel="stylesheet"
      />
      {/* FontAwesome Icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
      />
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);

export default App;