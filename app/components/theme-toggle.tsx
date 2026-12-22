"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Sun, Moon } from "lucide-react";

// 화면 테마 전환: 시스템(기본) / 라이트 / 다크. 선택은 localStorage('theme')에 저장된다.
const options = [
  { value: "system", label: "시스템 설정 따르기", icon: Monitor },
  { value: "light", label: "라이트 모드", icon: Sun },
  { value: "dark", label: "다크 모드", icon: Moon },
] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // 저장된 선택은 브라우저에서만 알 수 있으므로, 마운트 전에는 아무 것도 선택하지 않은 상태로 그린다
  useEffect(() => setMounted(true), []);

  return (
    <div role="group" aria-label="화면 테마" className="theme-switch">
      {options.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={mounted && theme === value}
          aria-label={label}
          title={label}
          onClick={() => setTheme(value)}
        >
          <Icon className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}
