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
  <div className="flex justify-center mb-8">
    <div className="flex flex-wrap gap-3 bg-white/20 p-4 rounded-lg">

      <input className="border p-2 rounded w-48" placeholder="Task name" />
      <input className="border p-2 rounded w-60" placeholder="Description" />

      <select className="border p-2 rounded">
        <option>To Do</option>
        <option>In Progress</option>
        <option>Done</option>
      </select>

      <button className="bg-black text-white px-6 rounded">
        Add
      </button>

    </div>
  </div>
);

}
