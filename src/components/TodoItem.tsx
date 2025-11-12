import type { Todo } from "../App";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  todo: Todo;
  toggleComplete: (id: string) => void;
  deleteTodo: (id: string) => void;
  filter: "all" | "active" | "completed";
}

export default function TodoItem({ todo, toggleComplete, deleteTodo, filter }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: todo.id });

  const style: React.CSSProperties = {
    transform: transform ? CSS.Transform.toString(transform) : undefined,
    transition,
    padding: "16px",
    margin: "8px 0",
    backgroundColor: "white",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };

  // Determine color based on current filter
  let textColorClass = "text-purple-600"; // default - changed to purple
  if (filter === "active") textColorClass = "text-green-500";
  if (filter === "completed") textColorClass = "text-red-500";

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <div className="flex items-center gap-3">
        <input 
          type="checkbox" 
          checked={todo.completed} 
          onChange={() => toggleComplete(todo.id)}
          className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
        />
        <span className={`${textColorClass} ${todo.completed ? "line-through opacity-60" : ""}`}>
          {todo.text}
        </span>
      </div>
      <button 
        onClick={() => deleteTodo(todo.id)} 
        className="text-red-500 font-bold hover:text-red-700 transition-colors"
      >
        X
      </button>
    </div>
  );
}