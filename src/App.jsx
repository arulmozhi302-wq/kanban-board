import TaskForm from "./components/TaskForm";
import Board from "./components/Board";

export default function App() {
  return (
    <div className="min-h-screen flex justify-center bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300">
      <div className="w-full max-w-4xl px-4">
        <h1 className="text-3xl font-bold text-center my-6">
          Kanban Board
        </h1>

        <TaskForm />
        <Board />
      </div>
    </div>
  );
}
