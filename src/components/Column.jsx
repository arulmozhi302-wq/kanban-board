import { useDroppable } from "@dnd-kit/core";
import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";

export default function Column({ column }) {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  const { tasks } = useTasks();

  return (
    <div
      ref={setNodeRef}
      className="bg-gray-100 rounded-lg p-4 min-h-[400px]"
    >
      <h2 className="font-bold mb-3">{column.title}</h2>

      {tasks
        .filter(task => task.status === column.id)
        .map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
    </div>
  );
}
