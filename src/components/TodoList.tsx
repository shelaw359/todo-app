import type { Todo } from "../App";
import TodoItem from "./TodoItem";

interface Props {
  todos: Todo[];
  toggleComplete: (id: string) => void;
  deleteTodo: (id: string) => void;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  filter: "all" | "active" | "completed"; // Add this line
}

export default function TodoList({ todos, toggleComplete, deleteTodo, filter }: Props) {
  return (
    <div>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          filter={filter} // Pass the filter prop down to TodoItem
        />
      ))}
    </div>
  );
}