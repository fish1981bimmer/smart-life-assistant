import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '智能生活助手',
  description: '聚合多个免费API的智能生活助手',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
