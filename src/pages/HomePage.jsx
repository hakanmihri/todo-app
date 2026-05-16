import { useState, useEffect } from 'react'
import TaskForm from '../components/TaskForm'
import TaskItem from '../components/TaskItem'
import StatsBar from '../components/StatsBar'

// HomePage: Ana sayfa - tüm CRUD işlemleri ve localStorage kalıcılığı burada
function HomePage() {

  // Sayfa açılınca localStorage'dan yükle, yoksa boş başla
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todo-tasks')
    return saved ? JSON.parse(saved) : []
  })

  const [filter, setFilter] = useState('all')

  const [nextId, setNextId] = useState(() => {
    const saved = localStorage.getItem('todo-nextid')
    return saved ? parseInt(saved) : 1
  })

  // tasks değişince localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks))
  }, [tasks])

  // nextId değişince localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('todo-nextid', String(nextId))
  }, [nextId])

  // EKLE işlemi
  const handleAdd = (text) => {
    const newTask = {
      id: nextId,
      text,
      done: false,
      createdAt: new Date().toISOString(),
    }
    setTasks([...tasks, newTask])
    setNextId(nextId + 1)
  }

  // GÜNCELLE işlemi — tamamlandı/bekliyor toggle
  const handleToggle = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  // GÜNCELLE işlemi — metin düzenleme
  const handleUpdate = (id, newText) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)))
  }

  // SİL işlemi
  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  // LİSTELEME işlemi — filtreye göre göster
  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.done
    if (filter === 'done') return t.done
    return true
  })

  const filters = [
    { key: 'all', label: 'Tümü' },
    { key: 'active', label: 'Bekleyenler' },
    { key: 'done', label: 'Tamamlananlar' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-xl mx-auto">

        <h1 className="text-2xl font-medium text-gray-800 mb-6">
          ✅ Görev Yöneticisi
        </h1>

        {/* İstatistikler */}
        <StatsBar tasks={tasks} />

        {/* Yeni görev ekle */}
        <TaskForm onAdd={handleAdd} />

        {/* Filtreler */}
        <div className="flex gap-2 mb-4">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                filter === f.key
                  ? 'border-gray-400 bg-white text-gray-700'
                  : 'border-gray-200 text-gray-400 hover:text-gray-600'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Görev listesi */}
        <div className="flex flex-col gap-2">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-10 text-gray-400 text-sm">
              Henüz görev yok. Yukarıdan ekleyebilirsin!
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default HomePage
