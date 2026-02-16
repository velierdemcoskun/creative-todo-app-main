import { Search, Trash2 } from 'lucide-react'

const categories = [
  { name: 'Tümü', emoji: '📋' },
  { name: 'İş', emoji: '💼' },
  { name: 'Kişisel', emoji: '🏠' },
  { name: 'Alışveriş', emoji: '🛒' },
  { name: 'Sağlık', emoji: '❤️' },
  { name: 'Eğitim', emoji: '📚' }
]

export default function FilterBar({ 
  searchTerm, 
  onSearchChange, 
  categoryFilter,
  onCategoryFilterChange,
  onClearCompleted,
  completedCount,
  showClearButton
}) {
  return (
    <div className="flex flex-col gap-4">
      {/* Arama ve Temizle */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Görev ara..."
            className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:border-purple-500 focus:outline-none transition-colors"
          />
        </div>
        {showClearButton && completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="px-4 py-3 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Trash2 className="w-4 h-4" />
            Tümünü Sil ({completedCount})
          </button>
        )}
      </div>

      {/* Kategori Filtreleri */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => onCategoryFilterChange(cat.name)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
              categoryFilter === cat.name
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {cat.emoji} {cat.name}
          </button>
        ))}
      </div>
    </div>
  )
}
