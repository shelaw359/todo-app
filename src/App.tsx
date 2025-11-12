import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import ThemeToggle from "./components/Themetoggle";

// Todo interface
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

// Filter type
type Filter = "all" | "active" | "completed";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Add a new todo
  const addTodo = (text: string) => {
    setTodos([...todos, { id: Date.now().toString(), text, completed: false }]);
  };

  // Toggle completed status
  const toggleComplete = (id: string) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete a todo
  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Clear completed todos
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // Toggle theme
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  // Filter todos based on selected filter
  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // all
  });

  return (
    <div
      className={
        theme === "dark"
          ? "dark bg-purple-800 text-white min-h-screen p-4"
          : "bg-purple-100 text-black min-h-screen p-4"
      }
    >
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Todo App</h1>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>

      <TodoInput addTodo={addTodo} />

      {/* Filter buttons + Clear Completed */}
      <div className="flex justify-between items-center my-4">
        <div className="flex gap-4">
          <button
            className={`font-bold ${filter === "all" ? "text-blue-500" : "text-gray-500"}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`font-bold ${filter === "active" ? "text-green-500" : "text-gray-500"}`}
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button
            className={`font-bold ${filter === "completed" ? "text-red-500" : "text-gray-500"}`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>

        {/* Clear Completed button */}
        <button
          onClick={clearCompleted}
          className="text-black hover:text-gray-700 transition-colors font-bold"
        >
          Clear Completed
        </button>
      </div>

      {/* Todo list */}
      <TodoList
        todos={filteredTodos}
        toggleComplete={toggleComplete}
        deleteTodo={deleteTodo}
        setTodos={setTodos} // needed for drag-and-drop
        filter={filter} // ✅ pass current filter
      />

      {/* Active count */}
      <p className="text-center text-green-500 mt-4">
        {todos.filter(todo => !todo.completed).length} items left
      </p>
    </div>
  );
}