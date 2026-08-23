const profile = [
  { label: '출생', value: '1997년생' },
  { label: '학력', value: '경상대학교 경영학과 학사' },
  { label: '경력', value: '8년 1개월 · 4개 기업' },
  { label: '현재', value: '크리스탈와인컬렉션(주) 경영관리팀 대리' },
]

export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-center">
          <div className="lg:col-span-3">
            <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-6">
              HR Specialist Portfolio
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              현장에서 검증한 HR을
              <br />
              <span className="text-indigo-400">시스템으로 완성하는</span>
              <br />
              김현경입니다.
            </h1>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
              8년간 4개 기업, 2개 법인의 HR을 단독으로 총괄해왔습니다.{' '}
              <span className="text-slate-200 font-medium">
                제도 설계부터 사내 시스템 구축까지
              </span>
              , 현장의 문제를 직접 해결해온 HR 실무 전문가입니다.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#experience"
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-lg font-medium transition-colors"
              >
                경력 보기
              </a>
              <a
                href="#contact"
                className="border border-slate-500 hover:border-white text-slate-300 hover:text-white px-8 py-3 rounded-lg font-medium transition-colors"
              >
                연락하기
              </a>
            </div>

            <div className="mt-16 flex flex-wrap gap-3">
              {['Payroll', '노무관리', '채용·온보딩', '조직문화', 'HRD', 'ERP'].map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-indigo-300 border border-indigo-800 bg-indigo-900/40 px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-7 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white text-xl font-bold shrink-0">
                  김
                </div>
                <div>
                  <p className="text-white font-bold text-lg leading-tight">김현경</p>
                  <p className="text-indigo-300 text-xs mt-1">경영관리팀 대리 · HR 전문가</p>
                </div>
              </div>
              <div className="space-y-0 divide-y divide-white/10">
                {profile.map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-3">
                    <span className="text-slate-400 text-xs">{item.label}</span>
                    <span className="text-slate-200 text-sm font-medium text-right">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
