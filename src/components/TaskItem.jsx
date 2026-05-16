import { useState } from 'react'

// TaskItem: Tek bir görev satırı (GÜNCELLE ve SİL işlemleri)
function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(task.id, editText.trim())
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') {
      setEditText(task.text)
      setIsEditing(false)
    }
  }

  return (
    <div className={`flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-lg ${task.done ? 'opacity-60' : ''}`}>

      {/* Tamamlandı checkbox - GÜNCELLE (toggle) */}
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        className="w-4 h-4 cursor-pointer accent-blue-500"
      />

      {/* Görev metni veya düzenleme input'u */}
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-400"
        />
      ) : (
        <span className={`flex-1 text-sm ${task.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>
          {task.text}
        </span>
      )}

      {/* Tarih */}
      <span className="text-xs text-gray-300 hidden sm:block">
        {new Date(task.createdAt).toLocaleDateString('tr-TR')}
      </span>

      {/* Düzenle butonu - GÜNCELLE */}
      {isEditing ? (
        <button
          onClick={handleSave}
          className="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Kaydet
        </button>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          className="px-2 py-1 text-xs border border-gray-200 rounded text-gray-500 hover:bg-gray-50"
        >
          Düzenle
        </button>
      )}

      {/* Sil butonu - SİL */}
      <button
        onClick={() => onDelete(task.id)}
        className="px-2 py-1 text-xs border border-gray-200 rounded text-red-400 hover:bg-red-50"
      >
        Sil
      </button>
    </div>
  )
}

export default TaskItem
