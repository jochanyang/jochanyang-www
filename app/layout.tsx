import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const SITE_URL = 'https://www.jochanyang.com'
const TITLE = '개발자 조찬양 💻'
const DESCRIPTION = '개발자 조찬양의 블로그, 사진, GitHub로 이어지는 입구'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: '조찬양',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'ko_KR',
    images: [{ url: '/profile_white-180x180.png', width: 180, height: 180, alt: '조찬양 프로필 그림' }],
  },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION, images: ['/profile_white-180x180.png'] },
  icons: {
      icon: '/profile_white-180x180.png',
      apple: '/profile_white-180x180.png',
  },
}

// 검색엔진용 구조화 데이터 (사람 + 웹사이트)
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: '조찬양',
      alternateName: 'jochanyang',
      jobTitle: 'Developer',
      url: SITE_URL,
      image: `${SITE_URL}/profile_white-180x180.png`,
      sameAs: [
        'https://github.com/jochanyang',
        'https://blog.jochanyang.com/',
        'https://photo.jochanyang.com/',
        'https://www.youtube.com/@jochanyang',
        'https://www.instagram.com/chanyang.jo',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'ko-KR',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
  ],
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9f9fb' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0f' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        {/* 테마: 기본은 시스템 설정, 화면 버튼으로 라이트·다크 고정 가능 (html 에 dark 클래스) */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        {/* 방문 통계 (쿠키 없음, 같은 사이트 /_a/ 로만 전송) */}
        <Script strategy="afterInteractive" src="/_a/t.js" />
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-V78LD6JKXV"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-V78LD6JKXV');
            `,
          }}
        />
      </body>
    </html>
  )
}
