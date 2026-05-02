import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    await axios.post(API, { title });
    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await axios.put(`${API}/${task._id}`, {
      completed: !task.completed,
    });
    fetchTasks();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-black p-4">

  {/* Card */}
  <div className="w-full max-w-xl bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.3)] p-8 transition-all duration-300">

    {/* Header */}
    <h1 className="text-4xl font-extrabold text-center text-white mb-2 tracking-wide drop-shadow-lg">
      🚀 Task Manager
    </h1>

    <p className="text-center text-gray-400 mb-8 text-sm">
      Stay organized. Stay productive.
    </p>

    {/* Input Section */}
    <div className="flex gap-3 mb-6">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="✨ Add a new task..."
        className="flex-1 px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white/30 transition-all duration-200"
      />

      <button
        onClick={addTask}
        className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg"
      >
        +
      </button>
    </div>

    {/* Task List */}
    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-purple-600">

      {tasks.length === 0 ? (
        <p className="text-center text-gray-400 animate-pulse">
          No tasks yet 🚀 Add one!
        </p>
      ) : (
        tasks.map((task) => (
          <div
            key={task._id}
            className="flex items-center justify-between bg-white/10 hover:bg-white/20 transition-all duration-300 p-4 rounded-2xl border border-white/10 group"
          >

            {/* Task Title */}
            <span
              onClick={() => toggleTask(task)}
              className={`cursor-pointer text-lg transition-all duration-300 ${
                task.completed
                  ? "line-through text-gray-500"
                  : "text-white group-hover:text-purple-300"
              }`}
            >
              {task.title}
            </span>

            {/* Actions */}
            <button
              onClick={() => deleteTask(task._id)}
              className="opacity-70 group-hover:opacity-100 text-red-400 hover:text-red-600 text-xl transition transform hover:scale-125"
            >
              ❌
            </button>

          </div>
        ))
      )}

    </div>

  </div>
</div>
  );
}

export default App;