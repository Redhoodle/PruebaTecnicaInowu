"use client";

import { useState } from "react";

type Todo = {
  title : string;
  description : string;
  completed : boolean;
  priority : "low" | "medium" | "high";
  color : string;
};

export default function Home() {

  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [color, setColor] = useState("#ffffff");

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  const getPriorityColor = (p: string) => {
    if (p === "high") return "border-l-4 border-l-slate-700";
    if (p === "medium") return "border-l-4 border-l-slate-500";
    return "border-l-4 border-l-slate-300";
  };
    
  const getPriorityBadge = (p: string) => {
    if (p === "high") return "bg-slate-500 text-white";
    if (p === "medium") return "bg-slate-500 text-white";
    return "bg-slate-300 text-slate-800";
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-2">
            Gestor de Tareas
          </h1>
          <p className="text-slate-600 text-lg">Mantén el control de tus actividades</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
            <p className="text-slate-600 text-sm font-medium">Total</p>
            <p className="text-4xl font-bold text-slate-900">{totalCount}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
            <p className="text-slate-600 text-sm font-medium">Completadas</p>
            <p className="text-4xl font-bold text-slate-700">{completedCount}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
            <p className="text-slate-600 text-sm font-medium">Progreso</p>
            <p className="text-4xl font-bold text-slate-900">
              {totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)}%
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 sticky top-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Nueva Tarea</h2>

              <div className="space-y-4">
                <input
                  type="text"
                  className="w-full border-2 border-slate-300 p-3 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-600 transition-all"
                  placeholder="Título"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                  className="w-full border-2 border-slate-300 p-3 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-600 transition-all resize-none"
                  placeholder="Descripción"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />

                <select
                  className="w-full border-2 border-slate-300 p-3 rounded-lg text-slate-800 focus:outline-none focus:border-slate-600 transition-all font-medium"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}
                >
                  <option value="low">Baja Prioridad</option>
                  <option value="medium">Media Prioridad</option>
                  <option value="high">Alta Prioridad</option>
                </select>

                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                />

                <button
                  className="w-full bg-slate-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-slate-950 transition-all hover:shadow-lg"
                  onClick={() => {
                    if (title.trim() === "") return;
                    setTodos([
                      ...todos,
                      { title, description, completed: false, priority, color },
                    ]);
                    setTitle("");
                    setDescription("");
                    setPriority("medium");
                    setColor("#ffffff");
                  }}
                >
                  Crear Tarea
                </button>

                <button
                  className="w-full bg-slate-200 text-slate-800 px-6 py-3 rounded-lg font-semibold hover:bg-slate-300 transition-all"
                  onClick={() => {
                    setTitle("");
                    setDescription("");
                    setPriority("medium");
                    setColor("#ffffff");
                  }}
                >
                  Limpiar
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="mb-6 flex gap-2 flex-wrap">
              {(["all", "active", "completed"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    filter === f
                      ? "bg-slate-900 text-white"
                      : "bg-slate-200 text-slate-800 hover:bg-slate-300"
                  }`}
                >
                  {f === "all" ? "Todas" : f === "active" ? "Activas" : "Completadas"}
                </button>
              ))}
            </div>

            {filteredTodos.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl shadow-md border border-slate-200 text-center">
                <p className="text-slate-500 text-lg">
                  {filter === "all"
                    ? "No hay tareas aún. Crea una nueva"
                    : filter === "active"
                      ? "No hay tareas activas"
                      : "No hay tareas completadas"}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTodos.map((todo, index) => (
                  <div
                    key={index}
                    className={`bg-white p-5 rounded-xl shadow-md border-l-4 flex justify-between items-start gap-4 hover:shadow-lg transition-all ${
                      todo.completed ? "opacity-60" : ""}`}
                    style={{ borderLeftColor: todo.color }}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3
                          className={`text-lg font-semibold ${
                            todo.completed
                              ? "line-through text-slate-400"
                              : "text-slate-900"
                          }`}
                        >
                          {todo.title}
                        </h3>
                        <span
                          className={`text-xs font-bold px-2 py-1 rounded-full ${getPriorityBadge(
                            todo.priority
                          )}`}
                        >
                          {todo.priority === "high"
                            ? "Alta"
                            : todo.priority === "medium"
                              ? "Media"
                              : "Baja"}
                        </span>
                      </div>
                      <p
                        className={`text-sm ${
                          todo.completed
                            ? "text-slate-400"
                            : "text-slate-600"
                        }`}
                      >
                        {todo.description}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        className={`px-4 py-2 rounded-lg text-white font-semibold text-sm transition-all whitespace-nowrap ${
                          todo.completed
                            ? "bg-slate-500 hover:bg-slate-600"
                            : "bg-slate-700 hover:bg-slate-800"
                        }`}
                        onClick={() => {
                          const updated = [...todos];
                          updated[index].completed =
                            !updated[index].completed;
                          setTodos(updated);
                        }}
                      >
                        {todo.completed ? "Reabrir" : "Completar"}
                      </button>

                      <button
                        className="bg-slate-300 hover:bg-slate-400 text-slate-800 px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap"
                        onClick={() => {
                          setTodos(todos.filter((_, i) => i !== index));
                        }}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
