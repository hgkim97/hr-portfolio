import type { Metadata } from 'next'
import { IBM_Plex_Sans_KR } from 'next/font/google'
import './globals.css'

const ibmPlexSansKR = IBM_Plex_Sans_KR({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: '김현경 | HR 전문가 포트폴리오',
  description: '8년+ 경력의 HRM/HRD 전문가 김현경의 포트폴리오. Payroll, 채용, 노무관리, 조직문화 전반을 담당합니다.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={ibmPlexSansKR.className}>{children}</body>
    </html>
  )
}
