import type { Category } from '../types';

interface SidebarProps {
  selectedCategory: Category;
  onCategorySelect: (category: Category) => void;
  notesCount: number;
}

const categories: Category[] = ['All Notes', 'Work', 'Personal', 'Ideas'];

const getCategoryIcon = (category: Category) => {
  switch (category) {
    case 'All Notes':
      return '📝';
    case 'Work':
      return '💼';
    case 'Personal':
      return '👤';
    case 'Ideas':
      return '💡';
    default:
      return '📄';
  }
};

const getCategoryColor = (category: Category) => {
  switch (category) {
    case 'All Notes':
      return 'bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600';
    case 'Work':
      return 'bg-gradient-to-r from-purple-500 via-indigo-600 to-blue-600';
    case 'Personal':
      return 'bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600';
    case 'Ideas':
      return 'bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500';
    default:
      return 'bg-gradient-to-r from-gray-600 to-gray-700';
  }
};

export default function Sidebar({ selectedCategory, onCategorySelect, notesCount }: SidebarProps) {
  return (
    <div className="w-64 bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900 text-white min-h-screen p-6 flex flex-col shadow-2xl">
      <div className="mb-8 animate-fadeIn">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 rounded-xl flex items-center justify-center text-2xl shadow-lg">
            📝
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
            Notes
          </h1>
        </div>
        <p className="text-purple-200 text-sm ml-1 font-medium">
          {notesCount} note{notesCount !== 1 ? 's' : ''}
        </p>
      </div>
      
      <nav className="flex-1">
        <ul className="space-y-2">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <li key={category}>
                <button
                  onClick={() => onCategorySelect(category)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 group ${
                    isSelected
                      ? `${getCategoryColor(category)} text-white shadow-lg transform scale-105`
                      : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                  }`}
                >
                  <span className="text-xl">{getCategoryIcon(category)}</span>
                  <span className="font-medium">{category}</span>
                  {isSelected && (
                    <span className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="mt-auto pt-6 border-t border-purple-700/50">
        <p className="text-xs text-purple-300 text-center font-medium">
          Made with ❤️
        </p>
      </div>
    </div>
  );
}

