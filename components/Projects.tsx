const features = [
  {
    title: '카테고리별 업무 규정',
    desc: '회사규정(취업규칙·근태·노사협의회), 복리후생, 업무가이드(PLAYGROUND·ECOUNT)를 구조화하여 정리',
  },
  {
    title: '업무 캘린더',
    desc: '전표마감·출금일·경조사 등 반복되는 업무 일정을 한눈에 확인하고 D-day로 안내',
  },
  {
    title: '조직도 & 빠른 접속',
    desc: '조직도, 사옥 안내와 함께 그룹웨어·VPN·ECOUNT 등 자주 쓰는 시스템 바로가기 제공',
  },
  {
    title: '통합 검색',
    desc: '흩어져 있던 사내 규정과 가이드를 키워드 하나로 바로 찾을 수 있도록 설계',
  },
]

const impacts = [
  '신규입사자가 OJT 자료를 따로 찾지 않고도 스스로 업무를 파악할 수 있게 되어 온보딩 적응 속도가 빨라짐',
  '기존 재직자들도 반복적으로 묻던 규정·복지 문의를 셀프서비스로 해결하며 업무가이드 활용이 한결 편해짐',
  '흩어져 있던 사내 매뉴얼과 시스템 링크를 한 곳에 모아 관리 효율을 높임',
]

const sidebarCategories = ['회사규정', '복리후생', '업무가이드', '조직도', '자료실']
const previewTags = ['회사규정', '복리후생', '업무가이드']

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-indigo-600 text-sm font-medium tracking-widest uppercase mb-3">Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">직접 만든 사내 프로젝트</h2>
          <p className="text-slate-500 mt-2">인사 실무에서 느낀 불편함을 직접 기획하고 만든 시스템으로 해결했습니다</p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          {/* 사이트 미리보기 (실제 UI를 재현한 목업) */}
          <div className="border-b border-slate-100">
            <div className="flex items-center gap-1.5 bg-slate-100 border-b border-slate-200 px-4 py-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-300" />
              <span className="ml-3 text-[11px] text-slate-300 bg-white border border-slate-200 rounded-full px-3 py-1 flex items-center gap-1.5">
                <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                비공개
              </span>
              <span className="ml-auto text-[10px] text-slate-400">미리보기</span>
            </div>
            <div className="flex h-64 sm:h-80">
              <div
                className="hidden sm:flex w-32 md:w-44 flex-col shrink-0 p-3.5"
                style={{ backgroundColor: '#363636' }}
              >
                <div className="flex items-center gap-2 mb-5">
                  <img src="/cremi-character.png" alt="" className="w-6 h-6 object-contain" />
                  <span className="text-[11px] font-bold text-white">크리미 CREMI</span>
                </div>
                <p className="text-[9px] font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                  카테고리
                </p>
                <div className="space-y-1">
                  {sidebarCategories.map((c) => (
                    <div
                      key={c}
                      className="text-[10px] text-zinc-400 py-1.5 px-2 rounded-md hover:bg-zinc-700/50"
                    >
                      {c}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 bg-zinc-50 p-6 flex flex-col items-center justify-center text-center">
                <img
                  src="/cremi-character.png"
                  alt="크리미"
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain mb-3"
                />
                <p className="text-sm sm:text-base font-bold text-zinc-800">좋은 아침이에요! ☀️</p>
                <p className="text-[11px] text-zinc-400 mt-1 mb-4">
                  오늘 하루도 크리미와 함께 즐겁게 시작해봐요
                </p>
                <div className="w-full max-w-[240px] bg-white border border-zinc-200 rounded-full px-4 py-2 text-[11px] text-zinc-400 text-left mb-3 shadow-sm">
                  찾고 싶은 내용을 검색해보세요...
                </div>
                <div className="flex gap-1.5 flex-wrap justify-center">
                  {previewTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-3 py-1 bg-white border border-zinc-200 rounded-full text-zinc-500 shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5">
            <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 p-10 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-indigo-300 bg-indigo-900/50 border border-indigo-800 px-3 py-1 rounded-full">
                  🔒 사내 전용 · 비공개
                </span>
                <h3 className="text-2xl font-bold text-white mt-5">CREMI</h3>
                <p className="text-indigo-300 text-sm mt-1">Crystal Easy Manual &amp; Information</p>
                <p className="text-slate-300 text-sm leading-relaxed mt-5">
                  크리스탈와인컬렉션 임직원 업무 포털. 흩어져 있던 취업규칙·복리후생·업무가이드를
                  하나로 모으고, 신규입사자 온보딩과 재직자 업무 편의를 위해 기획부터 캐릭터
                  디자인까지 직접 만들었습니다.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4">
                <img
                  src="/cremi-character.png"
                  alt="크리미 캐릭터"
                  className="w-16 h-16 object-contain flex-shrink-0"
                />
                <p className="text-slate-300 text-xs leading-relaxed">
                  캐릭터{' '}
                  <span className="text-white font-semibold">&lsquo;크리미&rsquo;</span>도 직접
                  디자인해, 딱딱할 수 있는 사내 매뉴얼에 친근함을 더했습니다.
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 p-10">
              <h4 className="font-bold text-slate-900 mb-4">기획 배경</h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                2개 법인의 채용·온보딩·노무를 함께 담당하며, 신규입사자가 매번 같은 질문을
                반복하고 재직자도 필요한 규정을 찾기 어려워하는 모습을 봤습니다. 경영관리팀에
                흩어져 있던 문서와 구두 안내를 하나의 웹 포털로 정리하면 좋겠다는 생각에서 CREMI를
                기획·디자인하고 직접 만들었습니다.
              </p>

              <h4 className="font-bold text-slate-900 mb-4">주요 기능</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {features.map((f) => (
                  <div key={f.title} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <p className="font-semibold text-slate-800 text-sm mb-1">{f.title}</p>
                    <p className="text-slate-500 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>

              <h4 className="font-bold text-slate-900 mb-4">성과</h4>
              <ul className="space-y-2.5">
                {impacts.map((impact) => (
                  <li key={impact} className="text-slate-600 text-sm flex items-start gap-2">
                    <span className="text-indigo-500 mt-0.5 flex-shrink-0">›</span>
                    {impact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
