import { useState, useEffect } from 'react'
import { Moon, Sun, ListTodo, CheckCircle2, Clock, AlertCircle } from 'lucide-react'
import confetti from 'canvas-confetti'
import TodoList from './components/TodoList'
import AddTodo from './components/AddTodo'
import FilterBar from './components/FilterBar'
import EditTodoModal from './components/EditTodoModal'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true'
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('Tümü')
  const [editingTodo, setEditingTodo] = useState(null)

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode)
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const playSound = (type) => {
    const audio = new Audio()
    if (type === 'complete') {
      audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGS57OihUBELTKXh8bllHAU2jdXvzn0pBSh+zPDajzsKElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bxdju+zpoVIRC0yl4fG5ZRwFNo3V785+KQUofszw2o87ChJcsejtq1gVCEOc3fLBbiQFLoTP89uJNgcXY7vs6aFSEQtMpeHxuWUcBTaN1e/OfikFKH7M8NqPOwsSXLHo7atYFQhDnN3ywW4kBS6Ez/PbiTYHF2O77OmhUhELTKXh8bllHAU2jdXvzn4pBSh+zPDajzsKElyx6O2rWBUIQ5zd8sFuJAUuhM/z24k2Bxdju+zpoVIRC0yl4fG5ZRwFNo3V785+KQUofszw2o87ChJcsejtq1gVCEOc3fLBbiQFLoTP89uJNgcXY7vs6aFSEQtMpeHxuWUcBTaN1e/OfikFKH7M8NqPOwsSXLHo7atYFQhDnN3ywW4kBS6Ez/PbiTYHF2O77OmhUhELTKXh8bllHAU2jdXvzn4pBSh+zPDajzsKElyx6O2rWBUIQ5zd8sFuJAUuhM/z24k2Bxdju+zpoVIRC0yl4fG5ZRwFNo3V785+KQUofszw2o87ChJcsejtq1gVCEOc3fLBbiQFLoTP89uJNgcXY7vs6aFSEQtMpeHxuWUcBTaN1e/OfikFKH7M8NqPOwsSXLHo7atYFQhDnN3ywW4kBS6Ez/PbiTYHF2O77OmhUhELTKXh8bllHAU2jdXvzn4pBSh+zPDajzsKElyx6O2rWBUIQ5zd8sFuJAUuhM/z24k2Bxdju+zpoVIRC0yl4fG5ZRwFNo3V785+KQUofszw2o87ChJcsejtq1gVCEOc3fLBbiQFLoTP89uJNgcXY7vs6aFSEQtMpeHxuWUcBTaN1e/OfikFKH7M8NqPOwsSXLHo7atYFQhDnN3ywW4kBS6Ez/PbiTYHF2O77OmhUhELTKXh8bllHAU2jdXvzn4pBSh+zPDajzsKElyx6O2rWBUIQ5zd8sFuJAUuhM/z24k2Bxdju+zpoVIRC0yl4fG5ZRwFNo3V785+KQUofszw2o87ChJcsejtq1gVCEOc3fLBbiQFLoTP89uJNgcXY7vs6aFSEQtMpeHxuWUcBTaN1e/OfikFKH7M8NqPOwsSXLHo7atYFQhDnN3ywW4kBS6Ez/PbiTYHF2O77OmhUhELTKXh8bllHAU2jdXvzn4pBSh+zPDajzsKElyx6O2rWBUIQ5zd8sFuJAUuhM/z24k2Bxdju+zpoVIRC0yl4fG5ZRwFNo3V785+KQUofszw2o87ChJcsejtq1gVCEOc3fLBbiQFLoTP89uJNgcXY7vs6aFSEQtMpeHxuWUcBTaN1e/OfikFKH7M8NqPOwsSXLHo7atYFQhDnN3ywW4kBS6Ez/PbiTYHF2O77OmhUhELTKXh8bllHAU2jdXvzn4pBSh+zPDajzsKElyx6O2rWBUIQ5zd8sFuJAUuhM/z24k2Bxdju+zpoVIRC0yl4fG5ZRwFNo3V785+KQUofszw2o87ChJcsejtq1gVCEOc3fLBbiQFLoTP89uJNgcXY7vs6aFSEQtMpeHxuWUcBTaN1e/OfikFKH7M8NqPOwsSXLHo7atYFQ=='
    }
    audio.play().catch(() => {})
  }

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    })
  }

  const addTodo = (text, category, priority, dueDate) => {
    const newTodo = {
      id: Date.now(),
      text,
      category,
      priority,
      dueDate,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => {
      if (todo.id === id) {
        const newCompleted = !todo.completed
        if (newCompleted) {
          playSound('complete')
          triggerConfetti()
        }
        return { ...todo, completed: newCompleted }
      }
      return todo
    }))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const editTodo = (updatedTodo) => {
    setTodos(todos.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo))
    setEditingTodo(null)
  }

  const reorderTodos = (newTodos) => {
    setTodos(newTodos)
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  // Filtreleme
  const filteredTodos = todos.filter(todo => {
    // Arama filtresi
    if (searchTerm && !todo.text.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }
    
    // Tab filtresi
    if (activeTab === 'active' && todo.completed) return false
    if (activeTab === 'completed' && !todo.completed) return false
    if (activeTab === 'today') {
      const today = new Date().toDateString()
      if (!todo.dueDate || new Date(todo.dueDate).toDateString() !== today) return false
    }
    if (activeTab === 'overdue') {
      if (todo.completed || !todo.dueDate || new Date(todo.dueDate) >= new Date()) return false
    }
    
    // Kategori filtresi
    if (categoryFilter !== 'Tümü' && todo.category.name !== categoryFilter) return false
    
    return true
  })

  const todayCount = todos.filter(t => !t.completed && t.dueDate && new Date(t.dueDate).toDateString() === new Date().toDateString()).length

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    pending: todos.filter(t => !t.completed).length,
    overdue: todos.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length
  }

  const tabs = [
    { id: 'all', label: 'Tümü', icon: ListTodo, count: stats.total },
    { id: 'active', label: 'Aktif', icon: Clock, count: stats.pending },
    { id: 'today', label: 'Bugün', icon: AlertCircle, count: todayCount },
    { id: 'overdue', label: 'Gecikmiş', icon: AlertCircle, count: stats.overdue },
    { id: 'completed', label: 'Tamamlanan', icon: CheckCircle2, count: stats.completed }
  ]

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-2">
              ✨ Creative Todo
            </h1>
            <p className="text-gray-600 dark:text-gray-400">Görevlerini organize et, hedeflerine ulaş</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all"
          >
            {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-gray-700" />}
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 shadow-lg text-white">
            <p className="text-purple-100 text-sm mb-1">Toplam Görev</p>
            <p className="text-4xl font-bold">{stats.total}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 shadow-lg text-white">
            <p className="text-green-100 text-sm mb-1">Tamamlanan</p>
            <p className="text-4xl font-bold">{stats.completed}</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-5 shadow-lg text-white">
            <p className="text-orange-100 text-sm mb-1">Bekleyen</p>
            <p className="text-4xl font-bold">{stats.pending}</p>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-5 shadow-lg text-white">
            <p className="text-red-100 text-sm mb-1">Gecikmiş</p>
            <p className="text-4xl font-bold">{stats.overdue}</p>
          </div>
        </div>

        <AddTodo onAdd={addTodo} />

        {/* Tabs & Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 font-medium transition-all whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'text-purple-600 dark:text-purple-400 border-b-2 border-purple-600 dark:border-purple-400 bg-purple-50 dark:bg-purple-900/20'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                      activeTab === tab.id
                        ? 'bg-purple-600 dark:bg-purple-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <FilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              categoryFilter={categoryFilter}
              onCategoryFilterChange={setCategoryFilter}
              onClearCompleted={clearCompleted}
              completedCount={stats.completed}
              showClearButton={activeTab === 'completed'}
            />
          </div>

          {/* Todo List */}
          <div className="p-6">
            <TodoList 
              todos={filteredTodos} 
              onToggle={toggleTodo} 
              onDelete={deleteTodo}
              onEdit={setEditingTodo}
              onReorder={reorderTodos}
            />
          </div>
        </div>

        {editingTodo && (
          <EditTodoModal
            todo={editingTodo}
            onSave={editTodo}
            onClose={() => setEditingTodo(null)}
          />
        )}
      </div>
    </div>
  )
}

export default App
