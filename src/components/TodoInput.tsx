import { useState } from "react";

interface Props {
  addTodo: (text: string) => void;
}

export default function TodoInput({ addTodo }: Props) {
  const [text, setText] = useState("");

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && text.trim() !== "") {
      addTodo(text.trim());
      setText("");
    }
  };

  return (
    <input
      type="text"
      value={text}
      onChange={e => setText(e.target.value)}
      onKeyDown={handleKeyPress}
      placeholder="Add a new task"
      className="w-full p-2 rounded border border-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:text-white mb-4"
    />
  );
}
