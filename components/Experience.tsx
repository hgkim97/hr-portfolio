const experiences = [
  {
    company: '크리스탈와인컬렉션',
    meta: '(주) · 주류 도매업 · 대교 계열사 · 중견기업',
    role: '경영관리팀 대리',
    period: '2024.03 ~ 현재',
    duration: '재직중',
    current: true,
    tasks: [
      'Payroll 및 원천세 신고 — 2개 법인 급여 관리 전담',
      '채용·Onboarding/Offboarding·OJT 교육 기획 및 운영',
      '노무 이슈 예방 및 대응, 노사협의회 운영',
      '근태·연차·경조사·복리후생 관리',
      '법인카드 및 고정지출 관리, 사대보험 관리',
      '법정·직무·조직문화 교육 기획 및 운영',
    ],
  },
  {
    company: '메가스터디',
    meta: '(주) · 교과서 및 학습서적 출판업 · 중견기업',
    role: '출판사업본부 제작관리팀 사원',
    period: '2021.11 ~ 2024.03',
    duration: '2년 5개월',
    current: false,
    tasks: [
      '월 매출/매입 관리 및 저자별 인세 정산',
      '세금계산서 발행, 기안서/보고서 작성',
      '예상 매출 분석 및 전년대비 증감률·목표 달성률 관리',
      '채권 관리, 지류 재고 수불부 관리 (약 980종)',
    ],
  },
  {
    company: '성화산업주식회사',
    meta: '제조업 · 중견기업',
    role: '관리부 사원',
    period: '2020.07 ~ 2021.07',
    duration: '1년 1개월',
    current: false,
    tasks: [
      '총무 업무 전반 및 인사 업무 보조',
      '고정지출·법인카드·자산/비품 관리',
      '복리후생 및 출장 정산 관리',
      '근태관리, 채용보조, 입·퇴사자 관리',
    ],
  },
  {
    company: '경원여객자동차',
    meta: '여객운송업',
    role: '심사과 사원',
    period: '2017.12 ~ 2020.06',
    duration: '2년 7개월',
    current: false,
    tasks: [
      '매출 정산 및 전표 작성',
      '승차권 검수',
      '영업지원 및 총무',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-indigo-600 text-sm font-medium tracking-widest uppercase mb-3">Career</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">경력 사항</h2>
          <p className="text-slate-500 mt-2">총 8년 1개월</p>
        </div>

        <div className="relative border-l-2 border-slate-100 pl-8 space-y-10">
          {experiences.map((exp) => (
            <div key={exp.company} className="relative">
              <div
                className={`absolute -left-10 w-4 h-4 rounded-full border-4 border-white shadow-sm ${
                  exp.current ? 'bg-indigo-600' : 'bg-slate-300'
                }`}
              />

              <div
                className={`rounded-2xl p-6 ${
                  exp.current
                    ? 'bg-indigo-50 border border-indigo-100'
                    : 'bg-slate-50 border border-slate-100'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{exp.company}</h3>
                    <p className="text-slate-500 text-sm mt-0.5">{exp.meta}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {exp.current && (
                      <span className="text-xs font-semibold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
                        재직중
                      </span>
                    )}
                    <span className="text-xs text-indigo-600 font-medium bg-white border border-indigo-100 px-3 py-1 rounded-full whitespace-nowrap">
                      {exp.period} · {exp.duration}
                    </span>
                  </div>
                </div>

                <p className="text-indigo-700 font-semibold text-sm mb-4">{exp.role}</p>

                <ul className="space-y-2">
                  {exp.tasks.map((task) => (
                    <li key={task} className="text-slate-600 text-sm flex items-start gap-2">
                      <span className="text-indigo-400 mt-0.5 flex-shrink-0">›</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
