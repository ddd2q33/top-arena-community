"use client";

import { useEffect, useRef, useState } from "react";
import { useSiteLanguage } from "@/components/site-language-provider";

function AnimatedNumber({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;

    let frame = 0;
    const animate = () => {
      const start = performance.now();
      const duration = 1100;
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        setCount(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }

    if (!("IntersectionObserver" in window)) {
      animate();
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        animate();
      }
    }, { threshold: 0.35 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={numberRef} aria-hidden="true">{count}</span>;
}

export function CardCatalogStats({
  standardCards,
  towerTroops,
  evolutions,
  heroes,
}: {
  standardCards: number;
  towerTroops: number;
  evolutions: number;
  heroes: number;
}) {
  const { t } = useSiteLanguage();
  const stats = [
    { label: t("standardCards"), value: standardCards },
    { label: t("towerTroops"), value: towerTroops },
    { label: t("evolutions"), value: evolutions },
    { label: t("heroes"), value: heroes },
  ];

  return (
    <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-2xl border-2 border-navy/10 bg-white p-4 text-center shadow-[0_4px_0_rgba(11,37,69,0.08)]">
          <span className="block font-display text-3xl text-navy">
            <AnimatedNumber value={stat.value} />
            <span className="sr-only">{stat.value}</span>
          </span>
          <span className="text-xs font-extrabold text-navy/65">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
