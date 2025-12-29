"use client";

import { useState } from "react";

export default function TodoForm({ onAdd }: { onAdd: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    await fetch("/api/todos", {
      method: "POST",
      body: JSON.stringify({ title, description }),
    });

    setTitle("");
    setDescription("");
    onAdd();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 max-w-md mx-auto my-6 p-6 bg-white shadow-md rounded-md"
    >
      <h2 className="text-xl font-semibold text-gray-700">Add a Todo</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white font-semibold py-3 rounded-md hover:bg-blue-600 transition-colors"
      >
        Add Todo
      </button>
    </form>
  );
}
