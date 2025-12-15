import { Edit, Trash2, Save } from "lucide-react";

export default function TaskItem({ task, editingId, editText, setEditText, startEdit, saveEdit, removeTask }) {
  return (
    <div className="p-4 bg-gray-100 rounded-xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
      {editingId === task.id ? (
        <input
          className="flex-1 bg-white border rounded p-1 mr-0 sm:mr-2"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />
      ) : (
        <span className="flex-1">{task.text}</span>
      )}

      <div className="flex gap-2">
        {editingId === task.id ? (
          <button className="p-1 bg-green-200 rounded" onClick={() => saveEdit(task.id)}>
            <Save className="w-4 h-4" />
          </button>
        ) : (
          <button className="p-1 bg-blue-200 rounded" onClick={() => startEdit(task.id, task.text)}>
            <Edit className="w-4 h-4" />
          </button>
        )}
        <button className="p-1 bg-red-200 rounded" onClick={() => removeTask(task.id)}>
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
