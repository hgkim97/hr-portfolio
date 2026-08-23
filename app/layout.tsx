import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const pretendard = localFont({
  src: './fonts/PretendardVariable.woff2',
  display: 'swap',
  weight: '45 930',
})

export const metadata: Metadata = {
  title: '김현경 | HR 전문가 포트폴리오',
  description: '8년+ 경력의 HRM/HRD 전문가 김현경의 포트폴리오. Payroll, 채용, 노무관리, 조직문화 전반을 담당합니다.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={pretendard.className}>{children}</body>
    </html>
  )
}
