import { useState } from 'react'
import { X } from 'lucide-react'

const categories = [
  { name: 'İş', color: 'bg-blue-500', emoji: '💼' },
  { name: 'Kişisel', color: 'bg-green-500', emoji: '🏠' },
  { name: 'Alışveriş', color: 'bg-yellow-500', emoji: '🛒' },
  { name: 'Sağlık', color: 'bg-red-500', emoji: '❤️' },
  { name: 'Eğitim', color: 'bg-purple-500', emoji: '📚' }
]

const priorities = [
  { name: 'Düşük', value: 'low' },
  { name: 'Orta', value: 'medium' },
  { name: 'Yüksek', value: 'high' }
]

export default function EditTodoModal({ todo, onSave, onClose }) {
  const [text, setText] = useState(todo.text)
  const [category, setCategory] = useState(todo.category)
  const [priority, setPriority] = useState(todo.priority)
  const [dueDate, setDueDate] = useState(todo.dueDate || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onSave({
        ...todo,
        text,
        category,
        priority,
        dueDate
      })
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold dark:text-white">Görevi Düzenle</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
            <X className="w-6 h-6 dark:text-white" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Görev</label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:border-purple-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bitiş Tarihi</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:border-purple-500 focus:outline-none"
            />
          </div>

          <div>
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

          <div>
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
                      : 'bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 dark:text-white'
                  }`}
                >
                  {pri.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg transition-all"
            >
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
