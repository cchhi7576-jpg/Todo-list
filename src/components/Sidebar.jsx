import { Search, FolderPlus, Trash2 } from "lucide-react";

export default function Sidebar({
  groups, selectedGroup, setSelectedGroup,
  addGroup, removeGroup, newGroup, setNewGroup,
  search, setSearch, sidebarOpen, setSidebarOpen
}) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-xl p-4 flex flex-col gap-4 md:gap-6 md:col-span-1
        ${sidebarOpen ? "absolute top-0 left-0 z-50 h-full w-64" : "hidden md:flex"} transition-all`}
    >
      <div className="flex items-center gap-2 p-2 border rounded-xl bg-gray-50">
        <Search className="w-5 h-5" />
        <input
          type="text"
          placeholder="Search Tasks"
          className="flex-1 bg-transparent outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <h2 className="p-1 text-lg font-semibold">Groups</h2>

      <div className="flex gap-2 p-2 border rounded-xl bg-gray-50">
        <input
          type="text"
          placeholder="New group"
          className="flex-1 bg-transparent outline-none"
          value={newGroup}
          onChange={(e) => setNewGroup(e.target.value)}
        />
        <button className="p-2 bg-blue-200 rounded-xl" onClick={addGroup}>
          <FolderPlus className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-auto p-2 border rounded-xl flex flex-col gap-2">
        {groups.map(g => (
          <div key={g.id} className="flex justify-between items-center">
            <button
              className={`p-3 rounded-xl text-left flex-1 border ${selectedGroup === g.id ? "bg-blue-200" : "bg-gray-100"}`}
              onClick={() => { setSelectedGroup(g.id); setSidebarOpen(false); }}
            >
              {g.name}
            </button>
            <button
              className="p-2 bg-red-200 rounded ml-2"
              onClick={() => removeGroup(g.id)}
            >
              <Trash2 className="w-4 h-4"/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
