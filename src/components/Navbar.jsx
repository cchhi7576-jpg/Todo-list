import { Menu } from "lucide-react";

export default function Navbar({ onMenuClick }) {
  return (
    <div className="md:hidden flex justify-between items-center mb-4">
      <h1 className="text-xl font-bold">TodoApp</h1>
      <button
        className="p-2 bg-blue-200 rounded"
        onClick={onMenuClick}
      >
        <Menu className="w-5 h-5" />
      </button>
    </div>
  );
}
