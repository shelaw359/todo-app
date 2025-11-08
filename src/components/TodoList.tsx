import TodoItem from "./TodoItem";
import type { Todo } from "../App";

interface Props {
  todos: Todo[];
  toggleComplete: (id: string) => void;
  deleteTodo: (id: string) => void;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  filter: "all" | "active" | "completed";
}

export default function TodoList({ todos, toggleComplete, deleteTodo, setTodos, filter }: Props) {
  return (
    <div>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          filter={filter} // ✅ pass filter
        />
      ))}
    </div>
  );
}
