"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const FIELDS = [
  {
    title: "ESG",
    img: "/img/field-esg.jpg",
    pos: "center",
    items: ["ESG 및 지속가능경영", "국내외 ESG 동향 및 시장 변화 분석"],
  },
  {
    title: "스타트업·소상공인",
    img: "/img/field-startup.jpg",
    pos: "center",
    items: ["역량 강화 교육 체계 구축", "경영 실무 컨설팅", "기업 규모·특성 최적화 경영 모델 구축"],
  },
  {
    title: "지역경제·지역소멸",
    img: "/img/field-local.jpg",
    pos: "center",
    items: ["지역 비즈니스 활성화 방안 실증 분석", "로컬 브랜딩", "지역 자원 연계 비즈니스 모델 발굴"],
  },
];

const INTERVAL = 4500;

export default function FieldSlider() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);

  const go = useCallback((n: number) => setIdx((n + FIELDS.length) % FIELDS.length), []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(idx + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [idx, paused, go]);

  return (
    <div
      className="grid items-center gap-8 md:grid-cols-[49.5%_1fr] md:gap-[5.8%]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="주요 연구분야"
    >
      <div
        className="relative aspect-[360/215] overflow-hidden rounded-[14px] bg-pale md:rounded-[clamp(14px,1.25vw,24px)]"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
          touch.current = null;
        }}
      >
        {FIELDS.map((f, i) => (
          <Image
            key={f.title}
            src={f.img}
            alt={f.title}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            priority={i === 0}
            className={`object-cover transition-all duration-700 ease-out ${
              i === idx ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
            style={{ objectPosition: f.pos }}
          />
        ))}
        <div className="absolute bottom-[7%] right-[6%] flex items-center gap-[7px]">
          {FIELDS.map((f, i) => (
            <button
              key={f.title}
              type="button"
              aria-label={`${f.title} 보기`}
              aria-current={i === idx}
              onClick={() => go(i)}
              className="group flex h-6 items-center"
            >
              <span
                className={`block h-[8px] rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.25)] transition-all duration-300 lg:h-[10px] ${
                  i === idx ? "w-[26px] lg:w-[34px]" : "w-[8px] opacity-90 group-hover:opacity-100 lg:w-[10px]"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow">Research Fields</p>
        <h2 className="sec-title mt-1">주요 연구분야</h2>
        <div className="mt-[clamp(16px,1.6vw,30px)] border-t border-line pt-[clamp(20px,2.4vw,46px)]">
          <div className="grid">
            {FIELDS.map((f, i) => (
              <div
                key={f.title}
                aria-hidden={i !== idx}
                className={`col-start-1 row-start-1 transition-all duration-500 ${
                  i === idx ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
                }`}
              >
                <h3 className="text-[clamp(20px,1.52vw,29px)] font-semibold">{f.title}</h3>
                <ul className="mt-[clamp(8px,0.8vw,16px)] space-y-[0.3em] text-[clamp(15px,1.05vw,20.5px)] font-light text-body">
                  {f.items.map((t) => (
                    <li key={t}>• {t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
