'use client';

import { useState } from 'react';

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newText, setNewText] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');

  // CREATE — escribir + Enter, sin botón
  function handleNewKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      const text = newText.trim();
      if (text.length === 0) return;
      setTodos((prev) => [
        ...prev,
        { id: Date.now(), text, done: false },
      ]);
      setNewText('');
    }
  }

  // UPDATE (tachar) — el chulito solo marca/desmarca, nunca borra
  function toggleDone(id: number) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  // Entrar en modo edición al hacer clic sobre el texto del ítem
  function startEditing(todo: Todo) {
    setEditingId(todo.id);
    setEditingText(todo.text);
  }

  // UPDATE (editar texto) — autoguardado al salir del campo (onBlur)
  function saveEditing(id: number) {
    const text = editingText.trim();
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, text: text.length > 0 ? text : t.text } : t
      )
    );
    setEditingId(null);
    setEditingText('');
  }

  function handleEditKeyDown(e: React.KeyboardEvent<HTMLInputElement>, id: number) {
    if (e.key === 'Enter') {
      e.currentTarget.blur();
    }
    if (e.key === 'Escape') {
      setEditingId(null);
      setEditingText('');
    }
  }

  // DELETE — botón aparte que sí elimina por completo
  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className="min-h-screen bg-slate-50 flex justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-semibold text-slate-800 mb-1">
          Lista de tareas
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          Escribe una tarea y presiona Enter para agregarla.
        </p>

        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onKeyDown={handleNewKeyDown}
          placeholder="Nueva tarea..."
          className="w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-slate-800 outline-none focus:border-slate-500"
        />

        <ul className="mt-6 space-y-2">
          {todos.length === 0 && (
            <li className="text-sm text-slate-400 italic">
              No hay tareas todavía.
            </li>
          )}

          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 rounded-md border border-slate-200 bg-white px-3 py-2.5"
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleDone(todo.id)}
                className="h-4 w-4 shrink-0 accent-slate-700 cursor-pointer"
              />

              {editingId === todo.id ? (
                <input
                  autoFocus
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onBlur={() => saveEditing(todo.id)}
                  onKeyDown={(e) => handleEditKeyDown(e, todo.id)}
                  className="flex-1 border-b border-slate-400 bg-transparent px-1 py-0.5 text-slate-800 outline-none"
                />
              ) : (
                <span
                  onClick={() => startEditing(todo)}
                  className={`flex-1 cursor-text px-1 py-0.5 ${
                    todo.done ? 'text-slate-400 line-through' : 'text-slate-800'
                  }`}
                >
                  {todo.text}
                </span>
              )}

              <button
                onClick={() => deleteTodo(todo.id)}
                aria-label="Eliminar tarea"
                className="shrink-0 rounded px-2 py-1 text-sm text-slate-400 hover:bg-red-50 hover:text-red-600"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}