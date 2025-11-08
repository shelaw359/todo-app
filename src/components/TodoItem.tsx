import type { Todo } from "../App";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  todo: Todo;
  toggleComplete: (id: string) => void;
  deleteTodo: (id: string) => void;
  filter: "all" | "active" | "completed"; // receive current filter
}

export default function TodoItem({ todo, toggleComplete, deleteTodo, filter }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: todo.id });

  const style: React.CSSProperties = {
    transform: transform ? CSS.Transform.toString(transform) : undefined,
    transition,
    padding: "10px",
    margin: "5px 0",
    backgroundColor: "#e2e8f0",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  //  Determine color based on current filter
  let textColorClass = "text-blue-500"; // default
  if (filter === "active") textColorClass = "text-green-500";
  if (filter === "completed") textColorClass = "text-red-500";

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={todo.completed} onChange={() => toggleComplete(todo.id)} />
        {/* Text color corresponds to filter, line-through only if completed */}
        <span className={`${textColorClass} ${todo.completed ? "line-through" : ""}`}>
          {todo.text}
        </span>
      </div>
      <button onClick={() => deleteTodo(todo.id)} className="text-red-500 font-bold">
        X
      </button>
    </div>
  );
}
