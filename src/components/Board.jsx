import { DndContext } from "@dnd-kit/core";
import Column from "./Column";
import { useTasks } from "../context/TaskContext";

const columns = [
  { id: "todo", title: "To Do" },
  { id: "inprogress", title: "In Progress" },
  { id: "done", title: "Done" },
];

export default function Board() {
  const { tasks, updateTask } = useTasks();

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;

    const task = tasks.find(t => t.id === taskId);
    if (!task || task.status === newStatus) return;

    updateTask({ ...task, status: newStatus });
  };

 return (
  <DndContext onDragEnd={handleDragEnd}>
    <div className="flex justify-center">
      <div className="grid md:grid-cols-3 gap-6 w-full max-w-6xl">
        {columns.map(col => (
          <Column key={col.id} column={col} />
        ))}
      </div>
    </div>
  </DndContext>
);

}
