export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 py-32">
        <div className="max-w-3xl">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-6">
            HR Specialist Portfolio
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            다양한 직무를 경험으로
            <br />
            <span className="text-indigo-400">HR을 디자인하는</span>
            <br />
            김현경입니다.
          </h1>
          <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
            8년 이상의 실무 경험을 바탕으로 HRM / HRD 전반을 담당하는
            인사 전문가입니다.{' '}
            <span className="text-slate-200 font-medium">
              제도 설계부터 시스템 구축까지
            </span>
            , 사람 중심의 HR을 추구합니다.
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
      </div>
    </section>
  )
}
