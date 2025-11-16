import type { Note } from '../types';
import { format, formatDistanceToNow } from 'date-fns';
import { getDuplicateCount } from '../utils/duplicates';

interface NoteCardProps {
  note: Note;
  allNotes: Note[];
  onClick: () => void;
  onDelete: () => void;
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Work':
      return 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white border-purple-300 shadow-md';
    case 'Personal':
      return 'bg-gradient-to-r from-green-500 to-emerald-600 text-white border-green-300 shadow-md';
    case 'Ideas':
      return 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-yellow-300 shadow-md';
    default:
      return 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-blue-300 shadow-md';
  }
};

const getCategoryBorderColor = (category: string) => {
  switch (category) {
    case 'Work':
      return 'border-l-4 border-purple-500';
    case 'Personal':
      return 'border-l-4 border-green-500';
    case 'Ideas':
      return 'border-l-4 border-yellow-500';
    default:
      return 'border-l-4 border-cyan-500';
  }
};

export default function NoteCard({ note, allNotes, onClick, onDelete }: NoteCardProps) {
  const duplicateCount = getDuplicateCount(allNotes, note.title, note.category, note.id);
  const isDuplicate = duplicateCount > 0;

  return (
    <div
      className={`bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-200 cursor-pointer group overflow-hidden animate-fadeIn transform hover:-translate-y-1 ${getCategoryBorderColor(note.category)}`}
      onClick={onClick}
    >
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-gray-800 flex-1 line-clamp-2 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-pink-600 group-hover:bg-clip-text group-hover:text-transparent transition-all">
            {note.title}
          </h3>
          {isDuplicate && (
            <span className="ml-2 px-2.5 py-1 text-xs bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-full border border-amber-300 font-medium flex-shrink-0 shadow-sm">
              ⚠️ Duplicate
            </span>
          )}
        </div>
        
        <p className="text-gray-700 text-sm mb-4 line-clamp-3 leading-relaxed">
          {note.description}
        </p>
        
        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-3 py-1.5 text-xs font-bold rounded-full border-2 ${getCategoryColor(note.category)}`}>
              {note.category}
            </span>
            <span className="text-xs text-gray-600 font-medium" title={format(new Date(note.createdAt), 'PPpp')}>
              {formatDistanceToNow(new Date(note.createdAt), { addSuffix: true })}
            </span>
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-all duration-200 text-sm font-medium opacity-0 group-hover:opacity-100"
            title="Delete note"
          >
            🗑️
          </button>
        </div>
      </div>
      
      {/* Hover gradient effect */}
      <div className="h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 via-indigo-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
}

