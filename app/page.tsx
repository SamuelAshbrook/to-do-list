"use client";

import { useEffect, useState } from "react";
import TodoItem from "./components/TodoItem";
import ProgressBar from "./components/ProgressBar";
import type { Todo } from "./components/types";
import { STORAGE_KEY } from "./components/types";

export default function Home() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [input, setInput] = useState("");
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                setTodos(JSON.parse(stored));
            } catch {
                // ignore corrupt data
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (!isLoaded) return;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }, [todos, isLoaded]);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const trimmed = input.trim();
        if (!trimmed) return;

        const newTodo: Todo = {
            id: crypto.randomUUID(),
            name: trimmed,
            completed: false,
        };

        setTodos((prev) => [...prev, newTodo]);
        setInput("");
    }

    function toggleTodo(id: string) {
        setTodos((prev) =>
            prev.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );
    }

    function deleteTodo(id: string) {
        setTodos((prev) => prev.filter((t) => t.id !== id));
    }

    const completedCount = todos.filter((t) => t.completed).length;

    return (
        <main className="min-h-screen bg-zinc-50 px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mx-auto w-full max-w-4xl space-y-8">
                <header className="text-center col-span-1 md:col-span-2">
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-900">To Do List</h1>
                    <p className="mt-2 text-sm text-zinc-600">
                        Add tasks and track your progress.
                    </p>
                </header>
                <div>
                    <section className="bg-white p-6 shadow-md">
                        <ProgressBar completed={completedCount} total={todos.length} />
                    </section>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="flex gap-2 bg-white p-4 shadow-md self-start"
                >
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Add a new task..."
                        className="flex-1 border border-zinc-200 bg-zinc-50 text-zinc-900 placeholder:text-zinc-400 px-4 py-2 outline-none focus:border-blue-500"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="bg-blue-500 px-5 py-2 font-medium text-white transition hover:bg-blue-600 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Add
                    </button>
                </form>

                <section className="col-span-1 md:col-span-2">
                    {todos.length !== 0 && (
                        <ul className="space-y-3">
                            {todos.map((todo) => (
                                <TodoItem
                                    key={todo.id}
                                    todo={todo}
                                    onToggle={toggleTodo}
                                    onDelete={deleteTodo}
                                />
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </main>
    );
}
