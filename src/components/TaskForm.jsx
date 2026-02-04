import { useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function TaskForm() {
  const { addTask } = useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");

  const handleSubmit = () => {
    if (!title.trim()) return;

    addTask({
      id: crypto.randomUUID(),
      title,
      description,
      status,
    });

    // reset form
    setTitle("");
    setDescription("");
    setStatus("todo");
  };

  return (
    <div className="p-4 rounded-lg flex flex-col md:flex-row gap-3 max-w-4xl mx-auto text-black">
      
      {/* Task Title */}
      <input
        className="border p-2 rounded flex-1"
        placeholder="Task name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Description */}
      <input
        className="border p-2 rounded flex-1"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* Status */}
      <select
        className="border p-2 rounded"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="todo">To Do</option>
        <option value="inprogress">In Progress</option>
        <option value="done">Done</option>
      </select>

      {/* Add Button */}
      <button
        onClick={handleSubmit}
        className="bg-black text-white px-6 rounded"
      >
        Add
      </button>
    </div>
  );
}
