import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useTasks } from "../context/TaskContext";

export default function TaskCard({ task }) {
  const { deleteTask } = useTasks();

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white p-3 mb-2 rounded shadow"
    >
      {/* 🔥 DRAG HANDLE */}
      <div
        {...listeners}
        {...attributes}
        className="font-semibold cursor-grab bg-gray-100 p-1 rounded"
      >
        {task.title}
      </div>

      <p className="text-sm text-gray-500 mt-2">
        {task.description}
      </p>

      <button
        className="text-white text-xs mt-3"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </div>
  );
}
