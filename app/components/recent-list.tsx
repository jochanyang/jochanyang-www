"use client";

import { useEffect, useState } from "react";

// 첫 화면 카드 아래 최근 게시물. 각 사이트가 빌드 때 만든 recent.json 을 웹 서버가 /recent/<kind>.json 으로 넘겨 준다.
//  - blog: 제목·날짜 목록 5개, photo·video: 정사각 섬네일 3장 (영상 섬네일도 잘라서 사진과 높이를 맞춘다)
//  - 불러오지 못하면 아무것도 보여 주지 않는다 (카드 링크는 그대로)
export type RecentKind = "blog" | "photo" | "video";
interface Item {
  title: string;
  url: string;
  image?: string;
  date?: string;
}

const LABEL: Record<RecentKind, string> = { blog: "최근 글", photo: "최근 사진", video: "최근 영상" };
const SAFE_URL = /^https:\/\/(blog|photo|video)\.jochanyang\.com\//;

function shortDate(iso?: string): string {
  const t = iso ? Date.parse(iso) : NaN;
  if (Number.isNaN(t)) return "";
  const d = new Date(t + 9 * 3600 * 1000); // KST
  return `${String(d.getUTCMonth() + 1).padStart(2, "0")}.${String(d.getUTCDate()).padStart(2, "0")}`;
}

export function RecentList({ kind }: { kind: RecentKind }) {
  const [items, setItems] = useState<Item[] | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`/recent/${kind}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!alive || !d || !Array.isArray(d.items)) return;
        // 다른 주소로 새는 링크·이미지가 섞이지 않게 우리 사이트 주소만 쓴다
        const list: Item[] = d.items
          .filter((it: Item) => it && typeof it.title === "string" && SAFE_URL.test(String(it.url)))
          .map((it: Item) => ({ ...it, image: it.image && SAFE_URL.test(it.image) ? it.image : undefined }));
        setItems(list.slice(0, kind === "blog" ? 5 : 3));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [kind]);

  if (!items || items.length === 0) return null;

  return (
    <div className="mt-4 border-t border-border pt-3">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">{LABEL[kind]}</p>
      {kind === "blog" ? (
        <ul className="space-y-0.5">
          {items.map((it) => (
            <li key={it.url}>
              <a href={it.url} target="_blank" rel="noopener noreferrer" className="flex items-baseline justify-between gap-3 rounded-md py-1 text-[13px] text-foreground/90 transition-colors hover:text-foreground hover:underline">
                <span className="truncate">{it.title}</span>
                <time className="shrink-0 font-mono text-[11px] text-subtle">{shortDate(it.date)}</time>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid grid-cols-3 gap-1.5">
          {items.map((it) => (
            <li key={it.url} className="min-w-0">
              <a href={it.url} target="_blank" rel="noopener noreferrer" className="group/item block" title={it.title}>
                <span className="relative block aspect-square overflow-hidden rounded-lg bg-muted">
                  {it.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={it.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-300 group-hover/item:scale-105" />
                  )}
                  {kind === "video" && (
                    <span aria-hidden className="absolute inset-0 flex items-center justify-center text-sm text-white [text-shadow:0_1px_6px_rgb(0_0_0/0.6)]">▶</span>
                  )}
                </span>
                <span className="mt-1 block truncate text-[11px] text-muted-foreground group-hover/item:text-foreground">{it.title}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
