const stats = [
  { value: '8년+', label: '총 경력' },
  { value: '4개', label: '근무 기업' },
  { value: '2개', label: '법인 통합 관리' },
  { value: '9개', label: '보유 자격증' },
]

export default function Stats() {
  return (
    <section className="bg-indigo-600 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-indigo-200 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
