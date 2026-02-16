import { useState } from 'react'
import { Plus, Calendar } from 'lucide-react'

const categories = [
  { name: 'İş', color: 'bg-blue-500', emoji: '💼' },
  { name: 'Kişisel', color: 'bg-green-500', emoji: '🏠' },
  { name: 'Alışveriş', color: 'bg-yellow-500', emoji: '🛒' },
  { name: 'Sağlık', color: 'bg-red-500', emoji: '❤️' },
  { name: 'Eğitim', color: 'bg-purple-500', emoji: '📚' }
]

const priorities = [
  { name: 'Düşük', value: 'low', color: 'text-gray-500' },
  { name: 'Orta', value: 'medium', color: 'text-yellow-500' },
  { name: 'Yüksek', value: 'high', color: 'text-red-500' }
]

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [priority, setPriority] = useState(priorities[1])
  const [dueDate, setDueDate] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onAdd(text, category, priority, dueDate)
      setText('')
      setDueDate('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-8">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Yeni görev ekle..."
        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:border-purple-500 focus:outline-none mb-4"
      />
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Bitiş Tarihi (Opsiyonel)
        </label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:border-purple-500 focus:outline-none"
        />
      </div>
      
      <div className="flex flex-wrap gap-4 mb-4">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Kategori</label>
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setCategory(cat)}
                className={`flex-1 p-2 rounded-lg border-2 transition-all ${
                  category.name === cat.name
                    ? `${cat.color} text-white border-transparent`
                    : 'bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                }`}
              >
                <span className="text-xl">{cat.emoji}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Öncelik</label>
          <div className="flex gap-2">
            {priorities.map((pri) => (
              <button
                key={pri.value}
                type="button"
                onClick={() => setPriority(pri)}
                className={`flex-1 p-2 rounded-lg border-2 transition-all ${
                  priority.value === pri.value
                    ? 'bg-purple-500 text-white border-transparent'
                    : 'bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                }`}
              >
                {pri.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Görev Ekle
      </button>
    </form>
  )
}
