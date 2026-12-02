import Link from "next/link";
import { Brain, Crosshair, Layers3, Swords, Zap } from "lucide-react";

import { LEARNING_TOOLS } from "@/lib/learning";

const ICONS = { layers: Layers3, swords: Swords, zap: Zap, crosshair: Crosshair, brain: Brain };

export function LearningTools({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {LEARNING_TOOLS.map((tool, index) => {
        const Icon = ICONS[tool.icon];
        return (
          <Link
            key={tool.href}
            href={tool.href}
            className={`cr-card learning-tool-card cr-link group flex flex-col transition-transform hover:-translate-y-1 ${compact ? "min-h-[250px]" : "min-h-[280px]"}`}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-xl border-2 border-navy bg-gold text-navy">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="font-display text-3xl text-navy/25">0{index + 1}</span>
            </div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.16em] text-[#1d6fb8]">{tool.eyebrow}</p>
            <h2 className="mb-2 font-display text-2xl leading-tight text-navy">{tool.title}</h2>
            <p className="mb-6 flex-1 font-semibold leading-relaxed text-navy/75">{tool.text}</p>
            <span className="font-extrabold text-[#1d6fb8] group-hover:underline">
              {tool.action} <span aria-hidden="true">→</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
