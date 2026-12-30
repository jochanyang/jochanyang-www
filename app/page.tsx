import {
  Github,
  BookOpen,
  Instagram,
  Camera,
  Clapperboard,
} from "lucide-react";
import { ServiceCard } from "@/components/service-card";
import { ThemeToggle } from "@/components/theme-toggle";

// 공개 첫 화면 (www.jochanyang.com)
//  - 외부에 공개해도 되는 링크만 둔다. 서버 내부 서비스·관리 도구 주소는 넣지 않는다.
//  - 이미지·폰트는 웹 서버가 허용한 경로(첫 화면·_next/static·아이콘)에 있는 것만 쓴다.

// 사이트 전환 줄 항목 (blog·photo·video 머리글 위 줄과 같은 순서·이름)
const familySites = [
  { key: "home", label: "Home", href: "/" },
  { key: "blog", label: "Blog", href: "https://blog.jochanyang.com/" },
  { key: "photo", label: "Photo", href: "https://photo.jochanyang.com/" },
  { key: "video", label: "Video", href: "https://video.jochanyang.com/" },
];

const sections = [
  {
    label: "Code & Writing",
    links: [
      {
        title: "GitHub",
        description: "코드와 프로젝트 저장소",
        icon: <Github className="h-5 w-5" />,
        href: "https://github.com/jochanyang",
        handle: "github.com/jochanyang",
        accent: "129 140 248",
      },
      {
        title: "Blog",
        description: "일상 기록, 작업 메모 아카이브",
        icon: <BookOpen className="h-5 w-5" />,
        href: "https://blog.jochanyang.com/?v=2",
        handle: "blog.jochanyang.com",
        accent: "56 189 248",
      },
    ],
  },
  {
    label: "Media",
    links: [
      {
        title: "Photo",
        description: "사진 기록",
        icon: <Camera className="h-5 w-5" />,
        href: "https://photo.jochanyang.com",
        handle: "photo.jochanyang.com",
        accent: "245 158 11",
      },
      {
        title: "Video",
        description: "영상 모아 보기",
        icon: <Clapperboard className="h-5 w-5" />,
        href: "https://video.jochanyang.com",
        handle: "video.jochanyang.com",
        accent: "139 92 246",
      },
      {
        title: "Instagram",
        description: "일상 기록",
        icon: <Instagram className="h-5 w-5" />,
        href: "https://www.instagram.com/chanyang.jo",
        handle: "@chanyang.jo",
        accent: "225 48 108",
      },
    ],
  },
];

export default function Home() {
  let order = 0;

  return (
    <div className="relative min-h-screen overflow-hidden pb-[calc(var(--footer-h)+40px)]">
      {/* 배경: 은은한 빛 + 점 격자 */}
      <div aria-hidden className="bg-glow" />
      <div aria-hidden className="bg-dots" />

      {/* 사이트 전환 줄 (www·blog·photo·video 공통 모양·너비: 최대 1360px, 좌우 24px / 640px 미만 12px) */}
      <nav
        aria-label="jochanyang.com 사이트"
        className="relative z-10 border-b border-border font-mono text-[11px] uppercase tracking-[0.16em]"
      >
        <div className="mx-auto flex h-[30px] w-full max-w-[1360px] items-center gap-0.5 overflow-x-auto px-3 sm:px-6 [scrollbar-width:none]">
          {familySites.map((f) => (
            <a
              key={f.key}
              href={f.href}
              aria-current={f.key === "home" ? "true" : undefined}
              className={`shrink-0 rounded-full px-[9px] py-[3px] transition-colors ${
                f.key === "home" ? "bg-muted font-medium text-foreground" : "text-subtle hover:text-foreground"
              }`}
            >
              {f.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 헤더: blog·photo·video 와 같은 모양 (높이 64px, 반투명 + 흐림, 위에 고정) */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 px-3 sm:px-6">
          <a href="/" className="group flex min-w-0 items-center gap-2.5" aria-label="조찬양">
            <span className="avatar-ring shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/profile_white-180x180.png" alt="" width={28} height={28} className="h-7 w-7 rounded-full bg-white object-cover" />
            </span>
            <span className="truncate text-[15px] font-semibold tracking-tight text-foreground">조찬양</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle transition-colors group-hover:text-muted-foreground">Home</span>
          </a>
          <ThemeToggle />
        </div>
      </header>

      {/* 본문: blog·photo 와 같은 폭 (최대 1360px, 좌우 24px / 640px 미만 12px) */}
      <main className="relative mx-auto w-full max-w-[1360px] px-3 py-10 sm:px-6 md:py-14">
        <section className="reveal mb-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div className="avatar-ring shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile_white-180x180.png"
              alt="조찬양 프로필 그림"
              width={80}
              height={80}
              className="h-20 w-20 rounded-full bg-white object-cover"
            />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-subtle">
              Developer
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              조찬양
            </h1>
            <p className="mt-3 text-[15px] text-muted-foreground">
              블로그, 사진, 영상, 그리고 코드 기록들.
            </p>
          </div>
        </section>

        <div className="space-y-10">
          {sections.map((s) => (
            <section key={s.label}>
              <h2
                className="reveal mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle"
                style={{ animationDelay: `${100 + order * 70}ms` }}
              >
                {s.label}
                <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
              </h2>
              <div
                className={`grid grid-cols-1 gap-3 ${s.links.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}
              >
                {s.links.map((l) => (
                  <ServiceCard
                    key={l.title}
                    {...l}
                    delay={150 + order++ * 70}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* 푸터: blog·photo·video 와 같은 모양, 화면 아래에 고정 (반투명 75% + 흐림) */}
      <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/75 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
        <div className="mx-auto flex h-[var(--footer-h)] max-w-[1360px] items-center justify-between gap-3 px-3 font-mono text-[11px] text-subtle sm:px-6 sm:text-xs">
          <p className="truncate">© {new Date().getFullYear()} JOCHANYANG</p>
          <span className="shrink-0">jochanyang.com</span>
        </div>
      </footer>
    </div>
  );
}
