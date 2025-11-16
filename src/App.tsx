import { useState, useEffect } from 'react';
import type { Note, Category } from './types';
import Sidebar from './components/Sidebar';
import NoteCard from './components/NoteCard';
import NoteModal from './components/NoteModal';
import DeleteConfirmation from './components/DeleteConfirmation';
import { loadNotesFromStorage, saveNotesToStorage, loadInitialNotes } from './utils/storage';
import { generateUniqueTitle, checkDuplicateTitle } from './utils/duplicates';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All Notes');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [deleteNote, setDeleteNote] = useState<Note | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    const initializeNotes = async () => {
      const storedNotes = loadNotesFromStorage();
      
      if (storedNotes.length === 0) {
        const initialNotes = await loadInitialNotes();
        if (initialNotes.length > 0) {
          setNotes(initialNotes);
          saveNotesToStorage(initialNotes);
        }
      } else {
        setNotes(storedNotes);
      }
    };

    initializeNotes();
  }, []);

  useEffect(() => {
    saveNotesToStorage(notes);
  }, [notes]);

  const filteredNotes = selectedCategory === 'All Notes'
    ? notes
    : notes.filter((note) => note.category === selectedCategory);

  const handleCreateNote = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleSaveNote = (noteData: Omit<Note, 'id' | 'createdAt'>) => {
    if (editingNote) {
      // Update existing note
      const updatedNote: Note = {
        ...editingNote,
        ...noteData,
      };

      // Check for duplicates and handle them
      if (checkDuplicateTitle(notes, noteData.title, noteData.category, editingNote.id)) {
        updatedNote.title = generateUniqueTitle(notes, noteData.title, noteData.category, editingNote.id);
      }

      setNotes((prevNotes) =>
        prevNotes.map((note) => (note.id === editingNote.id ? updatedNote : note))
      );
    } else {
      // Create new note
      const newNote: Note = {
        id: Date.now(),
        ...noteData,
        createdAt: new Date().toISOString(),
      };

      // Check for duplicates and handle them
      if (checkDuplicateTitle(notes, noteData.title, noteData.category)) {
        newNote.title = generateUniqueTitle(notes, noteData.title, noteData.category);
      }

      setNotes((prevNotes) => [...prevNotes, newNote]);
    }
    setIsModalOpen(false);
    setEditingNote(null);
  };

  const handleDeleteClick = (note: Note) => {
    setDeleteNote(note);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (deleteNote) {
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== deleteNote.id));
      setDeleteNote(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 via-purple-50 to-indigo-50">
      {/* Sidebar - Hidden on mobile, visible on desktop */}
      <div className="hidden md:block">
        <Sidebar
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          notesCount={filteredNotes.length}
        />
      </div>

      {/* Mobile Sidebar - Toggle button */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-4 z-40 shadow-lg">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 rounded-lg flex items-center justify-center text-lg shadow-md">
              📝
            </div>
            <h1 className="text-xl font-bold whitespace-nowrap">Notes</h1>
          </div>
          <div className="flex gap-2 overflow-x-auto flex-1 justify-end scrollbar-hide">
            {(['All Notes', 'Work', 'Personal', 'Ideas'] as Category[]).map((category) => {
              const getCategoryGradient = (cat: Category) => {
                switch (cat) {
                  case 'All Notes':
                    return 'from-cyan-500 to-blue-600';
                  case 'Work':
                    return 'from-purple-500 to-indigo-600';
                  case 'Personal':
                    return 'from-green-500 to-emerald-600';
                  case 'Ideas':
                    return 'from-yellow-400 to-orange-500';
                  default:
                    return 'from-blue-500 to-purple-600';
                }
              };
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-all duration-200 ${
                    selectedCategory === category
                      ? `bg-gradient-to-r ${getCategoryGradient(category)} text-white shadow-md`
                      : 'text-white/80 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-0">
        <div className="p-4 md:p-8 pt-20 md:pt-8">
          {/* Header */}
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fadeIn">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                {selectedCategory === 'All Notes' ? 'All Notes' : selectedCategory}
              </h2>
              <p className="text-gray-700 font-medium">
                {filteredNotes.length} note{filteredNotes.length !== 1 ? 's' : ''}
              </p>
            </div>
            <button
              onClick={handleCreateNote}
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white px-6 py-3 rounded-xl hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <span className="text-xl">✨</span>
              <span>New Note</span>
            </button>
          </div>

          {/* Notes Grid */}
          {filteredNotes.length === 0 ? (
            <div className="text-center py-16 animate-fadeIn">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-400 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl shadow-lg">
                📝
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent mb-2">No notes yet</h3>
              <p className="text-gray-700 mb-6 max-w-md mx-auto">
                {selectedCategory === 'All Notes' 
                  ? "Get started by creating your first note! Click the button above to begin."
                  : `No notes found in ${selectedCategory}. Create a new note to get started!`}
              </p>
              <button
                onClick={handleCreateNote}
                className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white px-8 py-3 rounded-xl hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 inline-flex items-center gap-2"
              >
                <span className="text-xl">✨</span>
                <span>Create Your First Note</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredNotes.map((note, index) => (
                <div key={note.id} style={{ animationDelay: `${index * 0.05}s` }} className="animate-fadeIn">
                  <NoteCard
                    note={note}
                    allNotes={notes}
                    onClick={() => handleEditNote(note)}
                    onDelete={() => handleDeleteClick(note)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <NoteModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
        note={editingNote}
      />

      <DeleteConfirmation
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeleteNote(null);
        }}
        onConfirm={handleDeleteConfirm}
        noteTitle={deleteNote?.title || ''}
      />
    </div>
  );
}

export default App;

