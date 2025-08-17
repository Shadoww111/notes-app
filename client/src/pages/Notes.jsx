import { useState, useEffect, useCallback } from "react";
import { getNotes, createNote, updateNote, deleteNote, getTags } from "../api/client";
import Sidebar from "../components/Sidebar";
import NoteCard from "../components/NoteCard";
import NoteEditor from "../components/NoteEditor";
import { Search, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("notes");
  const [selectedTag, setSelectedTag] = useState(null);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [editor, setEditor] = useState({ open: false, note: null });

  // debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const fetchNotes = useCallback(async () => {
    try {
      const params = {};
      if (view === "archived") params.archived = "true";
      if (debouncedSearch) params.search = debouncedSearch;
      const { data } = await getNotes(params);
      let filtered = data;
      if (selectedTag) {
        filtered = data.filter((n) => n.Tags?.some((t) => t.name === selectedTag));
      }
      setNotes(filtered);
    } catch { toast.error("failed to load notes"); }
    finally { setLoading(false); }
  }, [view, debouncedSearch, selectedTag]);

  const fetchTags = async () => {
    try { const { data } = await getTags(); setTags(data); } catch {}
  };

  useEffect(() => { fetchNotes(); }, [fetchNotes]);
  useEffect(() => { fetchTags(); }, []);

  const handleSave = async (data) => {
    try {
      if (editor.note?.id) {
        await updateNote(editor.note.id, data);
        toast.success("updated");
      } else {
        await createNote(data);
        toast.success("created");
      }
      setEditor({ open: false, note: null });
      fetchNotes();
      fetchTags();
    } catch { toast.error("failed to save"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("delete this note?")) return;
    try { await deleteNote(id); toast.success("deleted"); fetchNotes(); }
    catch { toast.error("failed"); }
  };

  const handlePin = async (note) => {
    try { await updateNote(note.id, { pinned: !note.pinned }); fetchNotes(); }
    catch { toast.error("failed"); }
  };

  const handleArchive = async (note) => {
    try { await updateNote(note.id, { archived: !note.archived }); toast.success(note.archived ? "unarchived" : "archived"); fetchNotes(); }
    catch { toast.error("failed"); }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar view={view} setView={setView} tags={tags} selectedTag={selectedTag} setSelectedTag={setSelectedTag} onNewNote={() => setEditor({ open: true, note: null })} />
      <main className="flex-1 p-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="search notes..." className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <span className="text-xs text-gray-400">{notes.length} notes</span>
          </div>
          {loading ? (
            <div className="flex justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-blue-500" /></div>
          ) : notes.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg mb-1">{view === "archived" ? "no archived notes" : search ? "no results" : "no notes yet"}</p>
              {!search && <p className="text-sm">click "new note" to get started</p>}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {notes.map((n) => (
                <NoteCard key={n.id} note={n} onEdit={(note) => setEditor({ open: true, note })} onDelete={handleDelete} onPin={handlePin} onArchive={handleArchive} />
              ))}
            </div>
          )}
        </div>
      </main>
      {editor.open && <NoteEditor note={editor.note} onSave={handleSave} onClose={() => setEditor({ open: false, note: null })} />}
    </div>
  );
}
