import React, { useState } from "react";

const TodoApp = () => {
  const [task, setTask] = useState("");       // input value
  const [tasks, setTasks] = useState([]);     // list of tasks

  // On submit add task
  const handleAddTask = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;          // prevent empty task
    setTasks([...tasks, { text: task, done: false }]);
    setTask("");
  };

  // Delete task
  const handleDelete = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // Toggle done
  const handleToggleDone = (index) => {
    const newTasks = tasks.map((t, i) =>
      i === index ? { ...t, done: !t.done } : t
    );
    setTasks(newTasks);
  };

  return (
    <div className="min-h-screen flex items-start justify-center bg-blue-500 p-10">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-4 text-center">To-Do List</h1>

        <form onSubmit={handleAddTask} className="flex mb-4">
          <input
            type="text"
            placeholder="Add a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 border border-gray-300 rounded-l-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-400"
          />
          <button
            type="submit"
            className="bg-violet-500 text-white px-4 rounded-r-xl hover:bg-violet-600 transition"
          >
            Add
          </button>
        </form>

        <ul>
          {tasks.map((t, index) => (
            <li
              key={index}
              className="flex justify-between items-center p-2 border-b border-gray-200"
            >
              <span
                onClick={() => handleToggleDone(index)}
                className={`flex-1 cursor-pointer ${
                  t.done ? "line-through text-gray-400" : ""
                }`}
              >
                {t.text}
              </span>
              <button
                onClick={() => handleDelete(index)}
                className="text-red-500 font-bold hover:text-red-700"
              >
                X
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && (
          <p className="text-center text-gray-400 mt-4">No tasks yet</p>
        )}
      </div>
    </div>
  );
};

export default TodoApp;
