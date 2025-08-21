import { useState, useEffect } from "react";
import { X } from "lucide-react";

const COLORS = ["#ffffff", "#fef3c7", "#dbeafe", "#dcfce7", "#fce7f3", "#f3e8ff"];

export default function NoteEditor({ note, onSave, onClose }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("#ffffff");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);

  useEffect(() => {
    if (note?.id) {
      setTitle(note.title || "");
      setContent(note.content || "");
      setColor(note.color || "#ffffff");
      setTags(note.Tags?.map((t) => t.name) || []);
    } else {
      // clear form for new note
      setTitle("");
      setContent("");
      setColor("#ffffff");
      setTags([]);
    }
    setTagInput("");
  }, [note]);

  const addTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      const t = tagInput.trim().toLowerCase();
      if (!tags.includes(t) && tags.length < 5) setTags([...tags, t]);
      setTagInput("");
    }
  };

  const submit = () => {
    if (!title.trim()) return;
    onSave({ title: title.trim(), content, color, tags });
  };

  // close on escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-semibold">{note?.id ? "edit note" : "new note"}</h2>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
        </div>
        <div className="p-4 space-y-3">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="title" autoFocus className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none font-medium" />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="write something... (supports markdown)" rows={8} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none text-sm font-mono" />
          <div>
            <p className="text-xs text-gray-500 mb-1">color</p>
            <div className="flex gap-2">
              {COLORS.map((c) => (
                <button key={c} onClick={() => setColor(c)} className={`w-6 h-6 rounded-full border-2 ${color === c ? "border-blue-500" : "border-gray-200"}`} style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">tags (enter to add, max 5)</p>
            <div className="flex flex-wrap gap-1 mb-2">
              {tags.map((t) => (
                <span key={t} className="px-2 py-0.5 bg-gray-100 rounded text-xs flex items-center gap-1">
                  #{t} <button onClick={() => setTags(tags.filter((x) => x !== t))} className="text-gray-400 hover:text-red-500">&times;</button>
                </span>
              ))}
            </div>
            <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={addTag} placeholder="add tag..." className="w-full px-3 py-1.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          </div>
        </div>
        <div className="p-4 border-t flex gap-2">
          <button onClick={submit} className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 text-sm font-medium">save</button>
          <button onClick={onClose} className="px-4 py-2 border rounded-lg text-sm text-gray-600 hover:bg-gray-50">cancel</button>
        </div>
      </div>
    </div>
  );
}
