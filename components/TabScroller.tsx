"use client";

import { useEffect, useRef } from "react";

/** 가로로 넘치는 탭 목록에서 선택된 탭이 화면 안에 보이도록 좌우 위치를 맞춘다 (모바일) */
export default function TabScroller({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current;
    const on = box?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!box || !on) return;
    const b = box.getBoundingClientRect();
    const t = on.getBoundingClientRect();
    box.scrollLeft += t.left + t.width / 2 - (b.left + b.width / 2);
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
