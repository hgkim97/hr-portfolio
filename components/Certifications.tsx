const certifications = [
  { name: 'ERP 인사정보관리사 1급', issuer: '한국생산성본부', year: '2023' },
  { name: 'HRM 전문가', issuer: '한국공인노무사회', year: '2023' },
  { name: 'SMAT (서비스경영자격) 3급', issuer: '한국생산성본부', year: '2023' },
  { name: '전산회계 1급', issuer: '한국세무사회', year: '2022' },
  { name: 'CAD 실무능력평가 2급', issuer: '한국생산성본부', year: '2020' },
  { name: '워드프로세서 1급', issuer: '대한상공회의소', year: '2013' },
]

const education = {
  school: '경상대학교 (칠암캠퍼스)',
  major: '경영학과',
  period: '2016.03 ~ 2022.08',
  gpa: '3.3 / 4.5',
  degree: '학사 졸업',
}

const training = [
  {
    name: '스타트업 노무관리 전문가 양성과정 7기',
    org: '원티드랩',
    period: '2024.07 ~ 2024.08',
    items: ['채용관리', '근로시간 관리', '보상관리', '퇴직관리'],
  },
  {
    name: '인사총무 전문가 양성과정',
    org: '비긴랩',
    period: '2023.10',
    items: ['근로기준법', '조직문화 기획', '온/오프보딩 기획', '급여 계산 실무'],
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-indigo-600 text-sm font-medium tracking-widest uppercase mb-3">Credentials</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">자격증 & 교육</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h3 className="font-bold text-slate-700 text-lg mb-6 flex items-center gap-2">
              <span className="w-1 h-5 bg-indigo-600 rounded-full" />
              자격증
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex items-start gap-3"
                >
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-600 font-bold text-xs">{cert.year}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm leading-snug">{cert.name}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-bold text-slate-700 text-lg mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-indigo-600 rounded-full" />
                학력
              </h3>
              <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
                <p className="font-bold text-slate-800">{education.school}</p>
                <p className="text-slate-500 text-sm mt-0.5">{education.major}</p>
                <p className="text-slate-400 text-xs mt-2">{education.period}</p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                  <span className="text-xs text-slate-500">GPA {education.gpa}</span>
                  <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                    {education.degree}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-slate-700 text-lg mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-indigo-600 rounded-full" />
                교육 이수
              </h3>
              <div className="space-y-3">
                {training.map((t) => (
                  <div key={t.name} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                    <p className="font-semibold text-slate-800 text-sm leading-snug">{t.name}</p>
                    <p className="text-slate-400 text-xs mt-0.5">
                      {t.org} · {t.period}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {t.items.map((item) => (
                        <span
                          key={item}
                          className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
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
