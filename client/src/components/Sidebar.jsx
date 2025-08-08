import { StickyNote, Archive, Tag, LogOut, Plus } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ view, setView, tags, selectedTag, setSelectedTag, onNewNote }) {
  const { user, logout } = useAuth();

  return (
    <aside className="w-56 bg-white border-r border-gray-200 h-screen flex flex-col sticky top-0">
      <div className="p-4 border-b">
        <h1 className="font-bold text-lg">📝 Notes</h1>
        <p className="text-xs text-gray-500 mt-0.5">{user?.username}</p>
      </div>
      <div className="flex-1 p-3 space-y-1">
        <button onClick={onNewNote} className="w-full flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 mb-3">
          <Plus className="w-4 h-4" /> new note
        </button>
        <button onClick={() => { setView("notes"); setSelectedTag(null); }} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${view === "notes" && !selectedTag ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50"}`}>
          <StickyNote className="w-4 h-4" /> all notes
        </button>
        <button onClick={() => { setView("archived"); setSelectedTag(null); }} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${view === "archived" ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50"}`}>
          <Archive className="w-4 h-4" /> archived
        </button>
        {tags.length > 0 && (
          <>
            <p className="text-[10px] uppercase text-gray-400 font-medium mt-4 mb-1 px-3">tags</p>
            {tags.map((t) => (
              <button key={t.id} onClick={() => { setView("notes"); setSelectedTag(t.name); }} className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm ${selectedTag === t.name ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50"}`}>
                <Tag className="w-3.5 h-3.5" /> {t.name}
              </button>
            ))}
          </>
        )}
      </div>
      <div className="p-3 border-t">
        <button onClick={logout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-red-50 hover:text-red-600">
          <LogOut className="w-4 h-4" /> sign out
        </button>
      </div>
    </aside>
  );
}
