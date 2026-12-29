import {
  Github,
  BookOpen,
  Instagram,
  Youtube,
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
        title: "YouTube",
        description: "영상 기록",
        icon: <Youtube className="h-5 w-5" />,
        href: "https://www.youtube.com/@jochanyang",
        handle: "youtube.com/@jochanyang",
        accent: "255 59 59",
      },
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
    <main className="relative flex min-h-screen items-center overflow-hidden px-5 py-16 md:px-8">
      {/* 배경: 은은한 빛 + 점 격자 */}
      <div aria-hidden className="bg-glow" />
      <div aria-hidden className="bg-dots" />

      {/* 사이트 전환 줄 (www·blog·photo·video 공통 모양, 같은 탭 이동) */}
      <nav
        aria-label="jochanyang.com 사이트"
        className="absolute inset-x-0 top-0 z-10 border-b border-border px-5 font-mono text-[11px] uppercase tracking-[0.16em] md:px-8"
      >
        <div className="mx-auto flex h-[30px] w-full max-w-3xl items-center gap-0.5 overflow-x-auto [scrollbar-width:none]">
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

      <div className="absolute right-5 top-11 z-10 md:right-8 md:top-12">
        <ThemeToggle />
      </div>

      <div className="relative mx-auto w-full max-w-3xl">
        <header className="reveal mb-14 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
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
        </header>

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

        <footer className="reveal mt-20 flex items-center justify-between border-t border-border pt-6 font-mono text-xs text-subtle" style={{ animationDelay: "700ms" }}>
          <span>© {new Date().getFullYear()} JOCHANYANG</span>
          <span>jochanyang.com</span>
        </footer>
      </div>
    </main>
  );
}
