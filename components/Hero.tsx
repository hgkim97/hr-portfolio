const profile = [
  { label: '출생', value: '1997년생' },
  { label: '학력', value: '경상대학교 경영학과 학사' },
  { label: '경력', value: '8년 1개월 · 4개 기업' },
  { label: '현재', value: '크리스탈와인컬렉션(주) 경영관리팀 대리' },
]

const quickLinks = [
  {
    label: '자격증',
    value: '9개 보유',
    href: '#certifications',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15a5 5 0 100-10 5 5 0 000 10zm-3.5 1.5L7 22l5-3 5 3-1.5-5.5" />
    ),
  },
  {
    label: '이메일',
    value: 'mmrsk0912@naver.com',
    href: 'mailto:mmrsk0912@naver.com',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
  },
  {
    label: '전화',
    value: '010-5437-2067',
    href: 'tel:01054372067',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    ),
  },
]

export default function Hero() {
  return (
    <section id="about" className="relative bg-white pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-72 h-72 bg-indigo-50 rounded-full blur-3xl opacity-70 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-center">
          <div className="lg:col-span-3">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              현장에서 검증한 HR을
              <br />
              <span className="text-indigo-600">시스템으로 완성하는</span>
              <br />
              김현경입니다.
            </h1>
            <p className="text-slate-600 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
              총무·재무·인사를 넘나들며 8년간 조직 운영의 기본기를 다져왔고, 현재는{' '}
              <span className="text-slate-900 font-medium">2개 법인의 HR 전반을 단독으로 총괄</span>
              하고 있습니다. 제도 설계부터 사내 시스템 구축까지, 현장의 문제를 직접 해결합니다.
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
                className="border border-slate-300 hover:border-indigo-400 text-slate-600 hover:text-indigo-600 px-8 py-3 rounded-lg font-medium transition-colors"
              >
                연락하기
              </a>
            </div>

            <div className="mt-16 flex flex-wrap gap-3">
              {['Payroll', '노무관리', '채용·온보딩', '조직문화', 'HRD', 'ERP'].map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-indigo-600 border border-indigo-100 bg-indigo-50 px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white border border-slate-200 rounded-3xl p-7 shadow-xl shadow-slate-200/60">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white text-xl font-bold shrink-0">
                  김
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-lg leading-tight">김현경</p>
                  <p className="text-indigo-600 text-xs mt-1">경영관리팀 대리 · HR 전문가</p>
                </div>
              </div>

              <div className="divide-y divide-slate-100 border-t border-slate-100">
                {profile.map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2.5">
                    <span className="text-slate-400 text-xs">{item.label}</span>
                    <span className="text-slate-700 text-sm font-medium text-right">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-slate-100 space-y-1.5">
                {quickLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-indigo-50 transition-colors group"
                  >
                    <svg
                      className="w-4 h-4 text-indigo-500 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      {item.icon}
                    </svg>
                    <span className="text-slate-400 text-xs w-12 shrink-0">{item.label}</span>
                    <span className="text-slate-700 text-xs font-medium truncate group-hover:text-indigo-700">
                      {item.value}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
