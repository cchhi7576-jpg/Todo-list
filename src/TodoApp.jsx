import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import TaskPanel from "./components/TaskPanel";

export default function TodoApp() {
  const [groups, setGroups] = useState([
    { id: 1, name: "School" },
    { id: 2, name: "Work" },
    { id: 3, name: "Personal" }
  ]);
  const [newGroup, setNewGroup] = useState("");
  const [selectedGroup, setSelectedGroup] = useState(1);
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = tasks.filter(
    t => t.groupId === selectedGroup && t.text.toLowerCase().includes(search.toLowerCase())
  );

  // TASK FUNCTIONS
  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, groupId: selectedGroup }]);
    setInput("");
  };

  const removeTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const startEdit = (id, text) => { setEditingId(id); setEditText(text); };
  const saveEdit = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: editText } : t));
    setEditingId(null);
    setEditText("");
  };

  // GROUP FUNCTIONS
  const addGroup = () => {
    if (!newGroup.trim()) return;
    const id = Date.now();
    setGroups([...groups, { id, name: newGroup }]);
    setNewGroup("");
  };

  const removeGroup = (id) => {
    setGroups(groups.filter(g => g.id !== id));
    setTasks(tasks.filter(t => t.groupId !== id));
    if (selectedGroup === id) setSelectedGroup(groups.length > 1 ? groups.find(g => g.id !== id)?.id : null);
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 flex flex-col items-center p-4 md:p-6">
      <h1 className="text-4xl font-extrabold mb-6 mt-2 text-center">Todolist</h1>
      <div className="w-full max-w-6xl flex-1 flex flex-col md:grid md:grid-cols-4 gap-4 md:gap-6">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <Sidebar
          groups={groups} selectedGroup={selectedGroup} setSelectedGroup={setSelectedGroup}
          addGroup={addGroup} removeGroup={removeGroup} newGroup={newGroup} setNewGroup={setNewGroup}
          search={search} setSearch={setSearch} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}
        />
        <TaskPanel
          tasks={tasks} filtered={filtered} input={input} setInput={setInput} addTask={addTask}
          editingId={editingId} editText={editText} setEditText={setEditText}
          startEdit={startEdit} saveEdit={saveEdit} removeTask={removeTask}
        />
      </div>
    </div>
  );
}