"use client";

import { useState, useEffect } from "react";

interface Problem {
  _id: string;
  title: string;
  notes?: string;
  platform: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

export default function Home() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [notes, setnotes] = useState("");
  const [platform, setPlatform] = useState("Codeforces");
  const [topic, setTopic] = useState("DP");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");

  // 1. Fetch saved problems from MongoDB when the page loads
  useEffect(() => {
    fetch("/api/problems")
      .then((res) => res.json())
      .then((data) => {
        setProblems(data);
        setLoading(false);
      });
  }, []);

  // 2. Save a new problem to MongoDB
  const addProblem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const res = await fetch("/api/problems", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, notes, platform, topic, difficulty }),
    });

    if (res.ok) {
      const savedProblem = await res.json();
      setProblems([savedProblem, ...problems]);
      setTitle("");
      setnotes("");
    }
  };

  // 3. Delete a problem from MongoDB
  const deleteProblem = async (id: string) => {
    const res = await fetch(`/api/problems?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setProblems(problems.filter((p) => p._id !== id));
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">CP Revision Tracker</h1>
          <p className="text-zinc-400 mt-1">Log problems and schedule spaced-repetition reviews.</p>
        </div>

        {/* Add Problem Form */}
        <form onSubmit={addProblem} className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Problem name (e.g., Grid Paths)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm"
            >
              <option>Codeforces</option>
              <option>CSES</option>
              <option>CodeChef</option>
              <option>LeetCode</option>
            </select>
            <input
              type="text"
              placeholder="Topic (e.g., DP, Graphs, Greedy)"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as "Easy" | "Medium" | "Hard")}
              className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <input
              type="text"
              placeholder="notes / key takeaway"
              value={notes}
              onChange={(e) => setnotes(e.target.value)}
              className="md:col-span-2 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-4 py-2 rounded-lg text-sm transition"
          >
            + Add Problem
          </button>
        </form>

        {/* Problem List */}
        <div className="space-y-3">
          {loading ? (
            <p className="text-zinc-500 text-sm">Loading problems from database...</p>
          ) : problems.length === 0 ? (
            <p className="text-zinc-500 text-sm">No problems logged yet. Add your first one above.</p>
          ) : (
            problems.map((p) => (
              <div
                key={p._id}
                className="flex items-center justify-between bg-zinc-900 border border-zinc-800 p-4 rounded-xl"
              >
                <div>
                  <h2 className="font-semibold">{p.title}</h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    {p.platform} • {p.topic} • {p.difficulty}
                  </p>
                  {p.notes && <p className="text-xs text-zinc-300 mt-1">{p.notes}</p>}
                </div>
                <button
                  onClick={() => deleteProblem(p._id)}
                  className="text-xs text-red-400 hover:text-red-300 px-2 py-1"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
} 