"use client";

import { useEffect, useState } from "react";
import { Todo } from "@/types/todo";
import TodoForm from "@/components/TodoForm";
import TodoList from "@/components/ToDoList";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">📝 Todo App</h1>
      <TodoForm onAdd={fetchTodos} />
      <TodoList todos={todos} onRefresh={fetchTodos} />
    </main>
  );
}
