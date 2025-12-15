import TaskItem from "./TaskItem";
import { Plus } from "lucide-react";

export default function TaskPanel({
  tasks, filtered, input, setInput, addTask,
  editingId, editText, setEditText, startEdit, saveEdit, removeTask
}) {
  return (
    <div className="flex-1 md:col-span-3 p-4 md:p-6 bg-white rounded-2xl shadow-xl flex flex-col gap-4 md:gap-6">
      <div className="flex items-center gap-2 p-2 border rounded-xl bg-gray-50">
        <input
          type="text"
          placeholder="Add task"
          className="flex-1 bg-transparent outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="p-2 bg-blue-200 rounded-xl" onClick={addTask}>
          <Plus className="w-5 h-5"/>
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 border rounded-xl flex flex-col gap-4">
        {filtered.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            editingId={editingId}
            editText={editText}
            setEditText={setEditText}
            startEdit={startEdit}
            saveEdit={saveEdit}
            removeTask={removeTask}
          />
        ))}
      </div>
    </div>
  );
}
