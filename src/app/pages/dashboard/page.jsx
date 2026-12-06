"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import NoteModal from "@/components/NoteModal";
import { api } from "@/lib/api";

export default function DashboardPage() {
  const router = useRouter();
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
 
  useEffect(() => {
   const getNotes = async () => {
      try {
        setLoading(true)
        const allNotes = await api.getAllNotes();
        setNotes(allNotes)
        setLoading(false)

      } catch (err) {
        console.log(err)
        setLoading(false)

        router.push("/auth/login");
      }
    };
    getNotes();
  }, []);

 

  const handleSaveNote = async (noteData) => {
    try {
      if (editingNote) {
        const noteId = editingNote.id || editingNote._id;
        const updated = await api.updateNote(noteId, noteData);
        setNotes((prev) =>
          prev.map((n) => ((n.id || n._id) === noteId ? updated : n)),
        );
      } else {
        const created = await api.createNote(noteData);
        setNotes((prev) => [created, ...prev]);
      }
      setIsModalOpen(false);
      setEditingNote(null);
    } catch (err) {
      alert("Error saving note");
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await api.deleteNote(id);
      setNotes((prev) => prev.filter((n) => (n.id || n._id) !== id));
    } catch (err) {
      alert("Error deleting note");
    }
  };

  const handleDeleteAll = async () => {
    if (!confirm("Are you sure you want to delete ALL notes?")) return;
    try {
      await api.deleteAllNotes();
      setNotes([]);
    } catch (err) {
      alert("Error deleting all notes");
    }
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <input
            type="text"
            placeholder="Search notes by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-80 border border-gray-300 rounded-md px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black"
          />

          <div className="flex gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                setEditingNote(null);
                setIsModalOpen(true);
              }}
              className="flex-1 sm:flex-none cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md font-medium transition"
            >
              + Add Note
            </button>

            {notes.length > 0 && (
              <button
                onClick={handleDeleteAll}
                className="flex-1 cursor-pointer sm:flex-none bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-md font-medium transition"
              >
                Delete All
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Loading notes...</p>
        ) : filteredNotes.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
            <p className="text-gray-500">
              {searchQuery
                ? "No matching notes found."
                : "No notes yet. Create one!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note) => {
              const id = note.id || note._id;
              return (
                <div
                  key={id}
                  className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {note.title}
                    </h3>
                    <p className="text-gray-600 text-sm whitespace-pre-wrap">
                      {note.description}
                    </p>
                  </div>

                  <div className="flex justify-end gap-3 mt-6 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => {
                        setEditingNote(note);
                        setIsModalOpen(true);
                      }}
                      className="cursor-pointer text-sm text-indigo-600 hover:underline font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteNote(id)}
                      className="text-sm text-red-600 hover:underline font-medium cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <NoteModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
        initialData={editingNote}
      />
    </div>
  );
}
