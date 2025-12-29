"use client";

import { Todo } from "@/types/todo";

export default function TodoList({
  todos,
  onRefresh,
}: {
  todos: Todo[];
  onRefresh: () => void;
}) {
  const toggleComplete = async (id: string, completed: boolean) => {
    await fetch("/api/todos", {
      method: "PATCH",
      body: JSON.stringify({ id, completed: !completed }),
    });
    onRefresh();
  };

  const deleteTodo = async (id: string) => {
    await fetch("/api/todos", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    onRefresh();
  };

  if (todos.length === 0) return <p className="text-center mt-4 text-gray-500">No todos yet</p>;

  return (
    <ul className="max-w-md mx-auto flex flex-col gap-4">
      {todos.map((todo) => (
        <li
          key={todo._id}
          className={`p-4 border rounded-md shadow-sm flex flex-col gap-2 transition hover:shadow-md ${
            todo.completed ? "bg-green-50" : "bg-white"
          }`}
        >
          <div className="flex justify-between items-center">
            <h3 className={`text-lg font-semibold ${todo.completed ? "line-through text-gray-500" : ""}`}>
              {todo.title}
            </h3>
            <span>{todo.completed ? "✅" : "❌"}</span>
          </div>
          <p className={`${todo.completed ? "line-through text-gray-400" : ""}`}>{todo.description}</p>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => toggleComplete(todo._id, todo.completed)}
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              Toggle Complete
            </button>
            <button
              onClick={() => deleteTodo(todo._id)}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
