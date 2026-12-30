import { ArrowUpRight } from "lucide-react";
import { RecentList, type RecentKind } from "./recent-list";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  /** 표시용 짧은 주소 (예: youtube.com/@jochanyang) */
  handle: string;
  /** 브랜드 강조색 "R G B" (예: "255 59 59"). 호버 시 테두리·빛·아이콘에 쓰인다 */
  accent: string;
  /** 등장 애니메이션 지연(ms) */
  delay?: number;
  className?: string;
  /** 카드 아래에 최근 게시물을 붙일 사이트 */
  recent?: RecentKind;
}

export function ServiceCard({
  title,
  description,
  icon,
  href,
  handle,
  accent,
  delay = 0,
  className = "",
  recent,
}: ServiceCardProps) {
  const body = (
    <>
      <div className="flex items-start justify-between">
        <span className="link-card-icon">{icon}</span>
        <ArrowUpRight className="h-4 w-4 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>
      <div className="mt-5 sm:mt-8">
        <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        <p className="mt-3 truncate font-mono text-[11px] text-subtle transition-colors duration-300 group-hover:text-muted-foreground">
          {handle}
        </p>
      </div>
    </>
  );
  const style = { "--c": accent, animationDelay: `${delay}ms` } as React.CSSProperties;

  // 최근 게시물이 있으면 링크 안에 링크를 넣을 수 없으므로 카드는 div, 위쪽(아이콘~주소)만 사이트 링크로 둔다
  if (recent) {
    return (
      <div className={`link-card link-card-top reveal group ${className}`} style={style}>
        <a href={href} target="_blank" rel="noopener noreferrer" className="block focus-visible:outline-none" aria-label={`${title} — ${handle}`}>
          {body}
        </a>
        <RecentList kind={recent} />
      </div>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`link-card reveal group ${className}`} style={style}>
      {body}
    </a>
  );
}
