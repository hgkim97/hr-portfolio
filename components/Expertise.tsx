const areas = [
  {
    title: 'Payroll & 원천세',
    description: '2개 법인 급여 관리 및 원천세 신고, 퇴직급여 정산까지 전 과정을 단독으로 담당',
    tools: ['더존 ERP', '전산회계 1급'],
  },
  {
    title: '채용 & 온보딩',
    description: '리크루팅, 입사·퇴직 관리, OJT 교육 자료 직접 제작 및 운영까지 풀사이클 채용 경험',
    tools: ['사내추천제도', 'OJT 설계'],
  },
  {
    title: '노무관리',
    description: '노무 이슈 예방 및 대응, 노사협의회 운영, 사대보험 지도점검 대응, 연말정산 수정신고',
    tools: ['근로기준법', 'HRM 전문가'],
  },
  {
    title: '조직문화 & HRD',
    description: '법정의무교육, 와인직무교육, 외부강사 초청 조직문화교육 기획 및 운영, 직급별 간담회 신설',
    tools: ['교육 기획', '간담회 운영'],
  },
  {
    title: 'HR 시스템 구축',
    description: '전자계약 최초 도입, 연차관리 그룹웨어 도입, 법인카드 관리 양식 개편 등 시스템 직접 설계',
    tools: ['전자계약', '그룹웨어'],
  },
  {
    title: '복리후생 & 근태',
    description: '연차관리 전면 전환(취업규칙 변경), 비즈니스 제휴 도입, 복리후생 규정 관리 및 개선',
    tools: ['연차관리', '복리후생 설계'],
  },
]

export default function Expertise() {
  return (
    <section id="expertise" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-indigo-600 text-sm font-medium tracking-widest uppercase mb-3">Expertise</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">전문 영역</h2>
          <p className="text-slate-500 mt-2">인사 실무 전반을 아우르는 6가지 핵심 역량</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((area) => (
            <div
              key={area.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-100 group"
            >
              <div className="w-10 h-1 bg-indigo-600 rounded-full mb-5" />
              <h3 className="font-bold text-slate-900 text-lg mb-3 group-hover:text-indigo-700 transition-colors">
                {area.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{area.description}</p>
              <div className="flex flex-wrap gap-2">
                {area.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
