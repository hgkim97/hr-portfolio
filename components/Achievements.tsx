const groups = [
  {
    company: '크리스탈와인컬렉션',
    items: [
      {
        metric: '최초 도입',
        desc: '지연된 전직원 연봉근로계약 체결을 위해 전자계약 시스템을 회사 최초로 도입, 효율성 증대',
      },
      {
        metric: '전면 전환',
        desc: '연차관리를 입사일+회계연도 혼합 방식에서 회계연도 단일 기준으로 전환 및 취업규칙 변경',
      },
      {
        metric: '그룹웨어',
        desc: '임직원 연차관리 그룹웨어 신규 도입으로 임직원 불만 해소 및 만족도 향상',
      },
      {
        metric: 'OJT 직접 제작',
        desc: '회사 개요 기반의 OJT 자료 직접 제작 및 신규 직원 교육으로 온보딩 적응도 향상',
      },
      {
        metric: '과태료 예방',
        desc: '건강검진 대상자 누락 발견 후 건강보험공단 신고 처리, 과태료 위험 사전 방지',
      },
      {
        metric: '채용 비용 절감',
        desc: '사내추천 채용 제도 도입으로 채용 비용 절약 및 채용 기간 단축',
      },
      {
        metric: '노사협의회',
        desc: '노사협의회 설치 및 근로자 사전 교육을 통해 근로자 참여도 증진',
      },
    ],
  },
  {
    company: '성화산업주식회사',
    items: [
      {
        metric: '70% 감소',
        desc: '계약직 직원과 직접 소통하여 조기퇴사 원인(통근버스 시간) 파악 및 조정, 조기퇴사율 70% 감소',
      },
      {
        metric: '25% 절감',
        desc: '원두커피 전환을 제안하여 임직원 만족도는 유지하면서 커피 지출 비용 약 25% 절감',
      },
      {
        metric: '비용 절감',
        desc: '구내식당 케이터링 업체 변경 제안으로 비용 절감 및 임직원 만족도 향상 달성',
      },
    ],
  },
  {
    company: '메가스터디',
    items: [
      {
        metric: '마감 단축',
        desc: '협력업체 청구서 서식 통일로 마감 기간 단축 및 정확도 향상',
      },
      {
        metric: '900종 체계화',
        desc: '엑셀 재고수불부 파일 생성으로 약 900여종 지류 재고 실시간 입출고 관리 체계 구축',
      },
      {
        metric: '효율화',
        desc: '사업실 내 파일 통합을 통한 중복 작업 제거 및 효율적 관리 실현',
      },
    ],
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-3">Achievements</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">주요 성과</h2>
          <p className="text-slate-400 mt-2">실무에서 직접 만들어낸 변화들</p>
        </div>

        <div className="space-y-14">
          {groups.map((group) => (
            <div key={group.company}>
              <h3 className="flex items-center gap-3 text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-6">
                <span className="w-8 h-px bg-indigo-600" />
                {group.company}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((item) => (
                  <div
                    key={item.desc}
                    className="bg-white/5 hover:bg-white/10 rounded-xl p-5 border border-white/10 transition-colors"
                  >
                    <div className="text-xl font-bold text-indigo-400 mb-2">{item.metric}</div>
                    <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
