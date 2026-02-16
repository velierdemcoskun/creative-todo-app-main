import { Trash2, Circle, CheckCircle2, Edit2, Calendar, GripVertical } from 'lucide-react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const priorityIcons = {
  low: '🟢',
  medium: '🟡',
  high: '🔴'
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed
  const dueToday = todo.dueDate && new Date(todo.dueDate).toDateString() === new Date().toDateString()

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-800/50 rounded-xl p-4 shadow-md hover:shadow-lg transition-all todo-item-enter border border-gray-100 dark:border-gray-700 ${
        todo.completed ? 'opacity-60' : ''
      } ${isOverdue ? 'ring-2 ring-red-500 border-red-200 dark:border-red-800' : ''}`}
    >
      <div className="flex items-center gap-4">
        <button
          {...attributes}
          {...listeners}
          className="flex-shrink-0 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <GripVertical className="w-5 h-5" />
        </button>

        <button
          onClick={() => onToggle(todo.id)}
          className="flex-shrink-0 transition-transform hover:scale-110"
        >
          {todo.completed ? (
            <CheckCircle2 className="w-6 h-6 text-green-500" />
          ) : (
            <Circle className="w-6 h-6 text-gray-400" />
          )}
        </button>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${todo.category.color}`}>
              {todo.category.emoji} {todo.category.name}
            </span>
            <span className="text-lg">{priorityIcons[todo.priority.value]}</span>
            {todo.dueDate && (
              <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                isOverdue ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                dueToday ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
              }`}>
                <Calendar className="w-3 h-3" />
                {new Date(todo.dueDate).toLocaleDateString('tr-TR')}
              </span>
            )}
          </div>
          <p className={`text-lg dark:text-white ${todo.completed ? 'line-through text-gray-500' : ''}`}>
            {todo.text}
          </p>
        </div>

        <button
          onClick={() => onEdit(todo)}
          className="flex-shrink-0 p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
        >
          <Edit2 className="w-5 h-5" />
        </button>

        <button
          onClick={() => onDelete(todo.id)}
          className="flex-shrink-0 p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
