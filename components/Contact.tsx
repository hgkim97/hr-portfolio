export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-indigo-600 text-sm font-medium tracking-widest uppercase mb-3">Contact</p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">함께 일해요</h2>
        <p className="text-slate-500 text-lg mb-14 max-w-xl mx-auto leading-relaxed">
          HRM / HRD 전반을 아우르는 실무 경험으로 조직에 기여하겠습니다.
          <br />
          언제든지 편하게 연락해 주세요.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a
            href="mailto:mmrsk0912@naver.com"
            className="flex items-center gap-4 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 rounded-2xl px-8 py-5 transition-colors group w-full md:w-auto"
          >
            <div className="w-10 h-10 bg-indigo-100 group-hover:bg-indigo-200 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
              <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 mb-0.5">Email</p>
              <p className="font-semibold text-slate-800 group-hover:text-indigo-700 transition-colors">
                mmrsk0912@naver.com
              </p>
            </div>
          </a>

          <a
            href="tel:01054372067"
            className="flex items-center gap-4 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 rounded-2xl px-8 py-5 transition-colors group w-full md:w-auto"
          >
            <div className="w-10 h-10 bg-indigo-100 group-hover:bg-indigo-200 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
              <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 mb-0.5">Phone</p>
              <p className="font-semibold text-slate-800 group-hover:text-indigo-700 transition-colors">
                010-5437-2067
              </p>
            </div>
          </a>

          <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-2xl px-8 py-5 w-full md:w-auto">
            <div className="w-10 h-10 bg-slate-200 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 mb-0.5">Location</p>
              <p className="font-semibold text-slate-800">서울 서초구</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
