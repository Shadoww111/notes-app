import { Pin, Trash2, Archive, ArchiveRestore } from "lucide-react";

const COLORS = {
  "#ffffff": "bg-white", "#fef3c7": "bg-amber-100", "#dbeafe": "bg-blue-100",
  "#dcfce7": "bg-green-100", "#fce7f3": "bg-pink-100", "#f3e8ff": "bg-purple-100",
};

export default function NoteCard({ note, onEdit, onDelete, onPin, onArchive }) {
  const bg = COLORS[note.color] || "bg-white";

  const formatDate = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <div className={`${bg} rounded-xl border border-gray-200 p-4 hover:shadow-md transition-all group cursor-pointer`} onClick={() => onEdit(note)}>
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-900 text-sm line-clamp-1 flex-1">{note.title}</h3>
        {note.pinned && <Pin className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 ml-2" />}
      </div>
      <p className="text-gray-600 text-xs line-clamp-4 mb-3 whitespace-pre-wrap">{note.content || "empty note"}</p>
      {note.Tags && note.Tags.length > 0 && (
        <div className="flex gap-1 flex-wrap mb-3">
          {note.Tags.map((t) => (
            <span key={t.id} className="px-1.5 py-0.5 bg-gray-100/80 text-gray-500 rounded text-[10px]">#{t.name}</span>
          ))}
        </div>
      )}
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-gray-400">{formatDate(note.updatedAt)}</span>
        <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={(e) => { e.stopPropagation(); onPin(note); }} className="p-1 hover:bg-gray-100 rounded" title={note.pinned ? "unpin" : "pin"}>
            <Pin className={`w-3.5 h-3.5 ${note.pinned ? "text-blue-500" : "text-gray-400"}`} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onArchive(note); }} className="p-1 hover:bg-gray-100 rounded" title={note.archived ? "unarchive" : "archive"}>
            {note.archived ? <ArchiveRestore className="w-3.5 h-3.5 text-gray-400" /> : <Archive className="w-3.5 h-3.5 text-gray-400" />}
          </button>
          <button onClick={(e) => { e.stopPropagation(); onDelete(note.id); }} className="p-1 hover:bg-red-50 rounded">
            <Trash2 className="w-3.5 h-3.5 text-gray-400 hover:text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
