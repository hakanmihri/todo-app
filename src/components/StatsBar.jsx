// StatsBar: Toplam, bekleyen ve tamamlanan görev sayılarını gösterir
function StatsBar({ tasks }) {
  const total = tasks.length
  const done = tasks.filter((t) => t.done).length
  const active = total - done

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      <div className="bg-gray-50 rounded-lg p-3 text-center">
        <p className="text-2xl font-medium text-gray-700">{total}</p>
        <p className="text-xs text-gray-400 mt-1">Toplam</p>
      </div>
      <div className="bg-blue-50 rounded-lg p-3 text-center">
        <p className="text-2xl font-medium text-blue-600">{active}</p>
        <p className="text-xs text-blue-400 mt-1">Bekliyor</p>
      </div>
      <div className="bg-green-50 rounded-lg p-3 text-center">
        <p className="text-2xl font-medium text-green-600">{done}</p>
        <p className="text-xs text-green-400 mt-1">Tamamlandı</p>
      </div>
    </div>
  )
}

export default StatsBar
