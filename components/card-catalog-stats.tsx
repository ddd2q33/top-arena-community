"use client";

import { useSiteLanguage } from "@/components/site-language-provider";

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
          <span className="block font-display text-3xl text-navy">{stat.value}</span>
          <span className="text-xs font-extrabold text-navy/65">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
