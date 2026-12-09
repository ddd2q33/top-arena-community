"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";

import { useSiteLanguage } from "@/components/site-language-provider";
import type { Strategy } from "@/lib/strategies";
import type { SiteLocale } from "@/lib/site-language";

type MetaDeck = { name: string; archetype: string; winRate: string; battles: string; averageElixir: string; cards: readonly string[]; href: string };
type ClassicDeck = Strategy & { href: string };
type Role = "WIN" | "Support" | "Defense" | "Cycle" | "Building" | "Spell" | "Bait";
type SortMode = "winRate" | "battles" | "elixir";
type Copy = Record<string, string>;

const COPY: Record<SiteLocale, Copy> = {
  en: { eyebrow: "Strategy library", title: "Know what every card is doing", intro: "Start with a complete deck, understand each card’s job, and follow a simple plan for building pressure and defending efficiently.", metaTab: "Best decks this week", classicTab: "Classic decks", metaIntro: "A snapshot of high-performing decks from recent 1v1 battles. Meta lists change; use these as options to test, not guaranteed wins.", style: "Style", sort: "Sort decks", sortWin: "Win rate", sortBattles: "Battles", sortElixir: "Lowest elixir", meta: "meta deck", winRate: "win rate", battles: "battles", sevenDay: "7-day sample", elixir: "elixir", avgElixir: "avg elixir", baseline: "Win rate {rate}%, 50% baseline marked", snapshot: "Snapshot from", snapshotDate: ": 1v1 battles over the 7 days through December 1, 2026. Win rate and sample size can shift as the meta changes.", classicIntro: "Average elixir is calculated from the eight cards shown. Use each deck as a learning example and adapt your decisions to the match in front of you.", roleLegend: "Card roles", gamePlan: "Game plan", openStrategy: "Open full strategy", liveDetails: "View live deck details", all: "All", roleWin: "Win condition", roleSupport: "Support", roleDefense: "Defense", roleCycle: "Cycle", roleBuilding: "Building", roleSpell: "Spell", roleBait: "Bait", ariaCards: "{deck} cards", ariaCurve: "Elixir curve" },
  es: { eyebrow: "Biblioteca de estrategias", title: "Conoce la función de cada carta", intro: "Empieza con un mazo completo, entiende la función de cada carta y sigue un plan sencillo para presionar y defender con eficacia.", metaTab: "Mejores mazos de la semana", classicTab: "Mazos clásicos", metaIntro: "Selección de mazos con buen rendimiento en batallas 1c1 recientes. El meta cambia: pruébalos como opciones, no como victorias garantizadas.", style: "Estilo", sort: "Ordenar mazos", sortWin: "Porcentaje de victorias", sortBattles: "Batallas", sortElixir: "Menor elixir", meta: "mazo del meta", winRate: "victorias", battles: "batallas", sevenDay: "Muestra de 7 días", elixir: "elixir", avgElixir: "elixir medio", baseline: "Porcentaje de victorias: {rate}%, con referencia del 50%", snapshot: "Datos de", snapshotDate: ": batallas 1c1 durante los 7 días hasta el 1 de diciembre de 2026. El porcentaje y la muestra pueden cambiar con el meta.", classicIntro: "El elixir medio se calcula con las ocho cartas mostradas. Usa cada mazo como ejemplo y adapta tus decisiones a la partida.", roleLegend: "Funciones de las cartas", gamePlan: "Plan de juego", openStrategy: "Abrir estrategia completa", liveDetails: "Ver detalles actuales del mazo", all: "Todos", roleWin: "Condición de victoria", roleSupport: "Apoyo", roleDefense: "Defensa", roleCycle: "Ciclo", roleBuilding: "Estructura", roleSpell: "Hechizo", roleBait: "Cebo", ariaCards: "Cartas de {deck}", ariaCurve: "Curva de elixir" },
  ru: { eyebrow: "Библиотека стратегий", title: "Знайте роль каждой карты", intro: "Выберите готовую колоду, разберитесь в роли каждой карты и используйте простой план для давления и эффективной защиты.", metaTab: "Лучшие колоды недели", classicTab: "Классические колоды", metaIntro: "Подборка успешных колод из недавних боёв 1 на 1. Мета меняется: используйте их как варианты для проверки, а не как гарантию победы.", style: "Стиль", sort: "Сортировка", sortWin: "По победам", sortBattles: "По боям", sortElixir: "По низкой цене", meta: "колода меты", winRate: "побед", battles: "боёв", sevenDay: "Выборка за 7 дней", elixir: "эликсир", avgElixir: "ср. эликсир", baseline: "Победы: {rate}%, отметка на уровне 50%", snapshot: "Источник данных:", snapshotDate: " бои 1 на 1 за 7 дней по 1 декабря 2026 года. Процент побед и размер выборки меняются вместе с метой.", classicIntro: "Средняя стоимость эликсира рассчитана по восьми картам. Изучайте колоды и адаптируйте решения к текущему матчу.", roleLegend: "Роли карт", gamePlan: "План игры", openStrategy: "Открыть стратегию", liveDetails: "Посмотреть колоду", all: "Все", roleWin: "Условие победы", roleSupport: "Поддержка", roleDefense: "Защита", roleCycle: "Цикл", roleBuilding: "Здание", roleSpell: "Заклинание", roleBait: "Приманка", ariaCards: "Карты колоды {deck}", ariaCurve: "Кривая стоимости эликсира" },
  de: { eyebrow: "Strategiebibliothek", title: "Kenne die Aufgabe jeder Karte", intro: "Starte mit einem vollständigen Deck, lerne die Aufgabe jeder Karte kennen und nutze einen einfachen Plan für Druck und effiziente Verteidigung.", metaTab: "Beste Decks der Woche", classicTab: "Klassische Decks", metaIntro: "Ein Überblick über starke Decks aus aktuellen 1-gegen-1-Kämpfen. Die Meta verändert sich; teste diese Decks, statt Siege zu erwarten.", style: "Spielstil", sort: "Decks sortieren", sortWin: "Siegesrate", sortBattles: "Kämpfe", sortElixir: "Wenig Elixier", meta: "Meta-Deck", winRate: "Siegesrate", battles: "Kämpfe", sevenDay: "7-Tage-Stichprobe", elixir: "Elixier", avgElixir: "Ø Elixier", baseline: "Siegesrate {rate}%, 50%-Markierung", snapshot: "Daten von", snapshotDate: ": 1-gegen-1-Kämpfe der 7 Tage bis zum 1. Dezember 2026. Siegesrate und Stichprobe ändern sich mit der Meta.", classicIntro: "Der durchschnittliche Elixierwert basiert auf den acht gezeigten Karten. Nutze jedes Deck als Lernbeispiel und passe deine Entscheidungen an.", roleLegend: "Kartenrollen", gamePlan: "Spielplan", openStrategy: "Strategie öffnen", liveDetails: "Aktuelle Deckdetails ansehen", all: "Alle", roleWin: "Siegbedingung", roleSupport: "Unterstützung", roleDefense: "Verteidigung", roleCycle: "Zyklus", roleBuilding: "Gebäude", roleSpell: "Zauber", roleBait: "Köder", ariaCards: "Karten für {deck}", ariaCurve: "Elixierkurve" },
  tr: { eyebrow: "Strateji kütüphanesi", title: "Her kartın görevini öğren", intro: "Tam bir desteyle başla, her kartın rolünü anla ve baskı kurup etkili savunma yapmak için basit bir plan izle.", metaTab: "Haftanın en iyi desteleri", classicTab: "Klasik desteler", metaIntro: "Yakın tarihli 1'e 1 savaşlarda öne çıkan destelerden bir görünüm. Meta değişir; bunları kesin zafer değil, denenecek seçenekler olarak gör.", style: "Tarz", sort: "Desteleri sırala", sortWin: "Kazanma oranı", sortBattles: "Savaş sayısı", sortElixir: "En düşük iksir", meta: "meta destesi", winRate: "kazanma", battles: "savaş", sevenDay: "7 günlük örneklem", elixir: "iksir", avgElixir: "ort. iksir", baseline: "Kazanma oranı %{rate}; %50 referans çizgisi", snapshot: "Veri kaynağı", snapshotDate: ": 1 Aralık 2026'ya kadar olan 7 gündeki 1'e 1 savaşlar. Meta değiştikçe oran ve örneklem de değişebilir.", classicIntro: "Ortalama iksir, gösterilen sekiz karta göre hesaplanır. Desteleri örnek olarak incele ve kararlarını maça göre uyarla.", roleLegend: "Kart rolleri", gamePlan: "Oyun planı", openStrategy: "Tam stratejiyi aç", liveDetails: "Güncel deste ayrıntıları", all: "Tümü", roleWin: "Kazanma koşulu", roleSupport: "Destek", roleDefense: "Savunma", roleCycle: "Döngü", roleBuilding: "Bina", roleSpell: "Büyü", roleBait: "Yem", ariaCards: "{deck} kartları", ariaCurve: "İksir eğrisi" },
  fr: { eyebrow: "Bibliothèque de stratégies", title: "Comprenez le rôle de chaque carte", intro: "Choisissez un deck complet, comprenez le rôle de chaque carte et suivez un plan simple pour mettre la pression et bien défendre.", metaTab: "Meilleurs decks de la semaine", classicTab: "Decks classiques", metaIntro: "Un aperçu des decks performants dans les récents combats 1c1. La méta évolue : testez ces options sans les considérer comme des victoires garanties.", style: "Style", sort: "Trier les decks", sortWin: "Taux de victoire", sortBattles: "Combats", sortElixir: "Élixir le plus bas", meta: "deck méta", winRate: "de victoires", battles: "combats", sevenDay: "Échantillon sur 7 jours", elixir: "élixir", avgElixir: "élixir moyen", baseline: "Taux de victoire : {rate}%, repère à 50%", snapshot: "Données de", snapshotDate: " : combats 1c1 des 7 jours jusqu'au 1 décembre 2026. Le taux et l'échantillon évoluent avec la méta.", classicIntro: "Le coût moyen en élixir est calculé sur les huit cartes affichées. Étudiez chaque deck et adaptez vos décisions au match.", roleLegend: "Rôles des cartes", gamePlan: "Plan de jeu", openStrategy: "Ouvrir la stratégie", liveDetails: "Voir les détails du deck", all: "Tous", roleWin: "Condition de victoire", roleSupport: "Soutien", roleDefense: "Défense", roleCycle: "Cycle", roleBuilding: "Bâtiment", roleSpell: "Sort", roleBait: "Appât", ariaCards: "Cartes de {deck}", ariaCurve: "Courbe d’élixir" },
  zh: { eyebrow: "策略库", title: "了解每张卡牌的作用", intro: "从完整卡组开始，了解每张卡的职责，并用简单计划建立压力、做好防守。", metaTab: "本周强势卡组", classicTab: "经典卡组", metaIntro: "近期 1 对 1 对战中的强势卡组概览。环境会变化；把它们当作尝试选项，而非胜利保证。", style: "风格", sort: "排序", sortWin: "胜率优先", sortBattles: "场次优先", sortElixir: "低费优先", meta: "热门卡组", winRate: "胜率", battles: "场对战", sevenDay: "近 7 天样本", elixir: "圣水", avgElixir: "平均圣水", baseline: "胜率 {rate}%，标出 50% 基准", snapshot: "数据来源：", snapshotDate: "截至 2026 年 12 月 1 日前 7 天的 1 对 1 对战。胜率与样本量会随环境变化。", classicIntro: "平均圣水费用按展示的八张卡牌计算。用这些卡组学习，并根据实际对局调整决策。", roleLegend: "卡牌职责", gamePlan: "对局计划", openStrategy: "查看完整策略", liveDetails: "查看实时卡组详情", all: "全部", roleWin: "制胜条件", roleSupport: "辅助", roleDefense: "防守", roleCycle: "循环", roleBuilding: "建筑", roleSpell: "法术", roleBait: "诱饵", ariaCards: "{deck}卡组卡牌", ariaCurve: "圣水曲线" },
  ja: { eyebrow: "戦略ライブラリ", title: "各カードの役割を知ろう", intro: "完成したデッキから始めて、各カードの役割を理解し、攻めと効率的な防衛の基本プランを学びましょう。", metaTab: "今週の注目デッキ", classicTab: "定番デッキ", metaIntro: "最近の1対1バトルで活躍したデッキの一覧です。メタは変化します。勝利の保証ではなく、試す候補として活用してください。", style: "スタイル", sort: "並べ替え", sortWin: "勝率順", sortBattles: "対戦数順", sortElixir: "低コスト順", meta: "メタデッキ", winRate: "勝率", battles: "戦", sevenDay: "直近7日の集計", elixir: "エリクサー", avgElixir: "平均コスト", baseline: "勝率 {rate}%、50%を基準として表示", snapshot: "データ提供：", snapshotDate: " 2026年12月1日までの7日間の1対1バトル。メタの変化により勝率と件数は変動します。", classicIntro: "平均エリクサーは表示中の8枚から算出しています。デッキを参考にしつつ、実際の対戦に合わせて判断しましょう。", roleLegend: "カードの役割", gamePlan: "立ち回り", openStrategy: "戦略の詳細を見る", liveDetails: "最新デッキ情報を見る", all: "すべて", roleWin: "勝ち筋", roleSupport: "サポート", roleDefense: "防衛", roleCycle: "サイクル", roleBuilding: "建物", roleSpell: "呪文", roleBait: "ベイト", ariaCards: "{deck}のカード", ariaCurve: "エリクサーカーブ" },
  ko: { eyebrow: "전략 라이브러리", title: "모든 카드의 역할을 알아보세요", intro: "완성된 덱으로 시작해 카드마다 맡은 역할을 이해하고, 압박과 효율적인 수비를 위한 간단한 계획을 세워 보세요.", metaTab: "이번 주 추천 덱", classicTab: "클래식 덱", metaIntro: "최근 1대1 전투에서 좋은 성과를 낸 덱을 모았습니다. 메타는 변하므로 승리 보장이 아닌 시험해 볼 선택지로 활용하세요.", style: "스타일", sort: "덱 정렬", sortWin: "승률순", sortBattles: "전투 수순", sortElixir: "낮은 엘릭서순", meta: "메타 덱", winRate: "승률", battles: "회 전투", sevenDay: "최근 7일 표본", elixir: "엘릭서", avgElixir: "평균 엘릭서", baseline: "승률 {rate}%, 50% 기준선 표시", snapshot: "출처:", snapshotDate: " 2026년 12월 1일까지 7일간의 1대1 전투입니다. 메타에 따라 승률과 표본이 달라질 수 있습니다.", classicIntro: "평균 엘릭서는 표시된 카드 8장으로 계산했습니다. 덱을 학습 자료로 활용하고 실제 경기에 맞춰 판단하세요.", roleLegend: "카드 역할", gamePlan: "게임 계획", openStrategy: "전체 전략 보기", liveDetails: "실시간 덱 정보 보기", all: "전체", roleWin: "승리 조건", roleSupport: "지원", roleDefense: "수비", roleCycle: "순환", roleBuilding: "건물", roleSpell: "주문", roleBait: "미끼", ariaCards: "{deck} 카드", ariaCurve: "엘릭서 곡선" },
};

const ROLE_COLORS: Record<Role, string> = {
  WIN: "var(--deck-win)", Support: "var(--deck-support)", Defense: "var(--deck-defense)",
  Cycle: "var(--deck-cycle)", Building: "var(--deck-building)", Spell: "var(--deck-spell)", Bait: "var(--deck-bait)",
};
const ROLE_KEYS: Record<Role, string> = {
  WIN: "roleWin", Support: "roleSupport", Defense: "roleDefense", Cycle: "roleCycle", Building: "roleBuilding", Spell: "roleSpell", Bait: "roleBait",
};

const ARCHETYPE_NAMES: Record<SiteLocale, Record<string, string>> = {
  en: {}, es: { "Bridge spam": "Spam de puente", "Siege / bait": "Asedio / cebo", Beatdown: "Beatdown", "Split-lane pressure": "Presión dividida" },
  ru: { "Bridge spam": "Спам у моста", "Siege / bait": "Осадная / приманка", Beatdown: "Битдаун", "Split-lane pressure": "Давление по линиям" },
  de: { "Bridge spam": "Bridge-Spam", "Siege / bait": "Belagerung / Köder", Beatdown: "Beatdown", "Split-lane pressure": "Druck auf beiden Lanes" },
  tr: { "Bridge spam": "Köprü baskısı", "Siege / bait": "Kuşatma / yem", Beatdown: "Beatdown", "Split-lane pressure": "Çift koridor baskısı" },
  fr: { "Bridge spam": "Pression au pont", "Siege / bait": "Siège / appât", Beatdown: "Beatdown", "Split-lane pressure": "Pression sur deux voies" },
  zh: { "Bridge spam": "桥头快攻", "Siege / bait": "攻城 / 诱饵", Beatdown: "推进", "Split-lane pressure": "双路施压" },
  ja: { "Bridge spam": "橋前速攻", "Siege / bait": "攻城／ベイト", Beatdown: "重量級", "Split-lane pressure": "両レーン攻め" },
  ko: { "Bridge spam": "다리 압박", "Siege / bait": "공성 / 미끼", Beatdown: "대형 푸시", "Split-lane pressure": "양 라인 압박" },
};

function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

export function DeckLibrary({ metaDecks, classicDecks }: { metaDecks: readonly MetaDeck[]; classicDecks: readonly ClassicDeck[] }) {
  const { locale } = useSiteLanguage();
  const copy = COPY[locale];
  const [tab, setTab] = useState<"meta" | "classic">("meta");
  const [archetype, setArchetype] = useState("all");
  const [sort, setSort] = useState<SortMode>("winRate");
  const [role, setRole] = useState<Role | null>(null);
  const archetypes = useMemo(() => [...new Set(metaDecks.map((deck) => deck.archetype))], [metaDecks]);

  const sortedMeta = useMemo(() => metaDecks
    .filter((deck) => archetype === "all" || deck.archetype === archetype)
    .sort((a, b) => {
      if (sort === "battles") return Number.parseFloat(b.battles) - Number.parseFloat(a.battles);
      if (sort === "elixir") return Number.parseFloat(a.averageElixir) - Number.parseFloat(b.averageElixir);
      return Number.parseFloat(b.winRate) - Number.parseFloat(a.winRate);
    }), [archetype, metaDecks, sort]);

  const roleLabel = (value: Role) => copy[ROLE_KEYS[value]];
  const formattedElixir = (value: number) => value.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const renderMetaDeck = (deck: MetaDeck) => {
    const winRate = Number.parseFloat(deck.winRate);
    const progress = Math.max(0, Math.min(100, ((winRate - 50) / 20) * 100));
    return (
      <article className="deck-card" key={deck.name}>
        <div className="deck-card-head">
          <div><span className="deck-tag">{ARCHETYPE_NAMES[locale][deck.archetype] ?? deck.archetype} · {copy.meta}</span><h3>{deck.name}</h3></div>
          <div className="deck-elixir">{formattedElixir(Number(deck.averageElixir))}<small>{copy.elixir}</small></div>
        </div>
        <div className="deck-winrate"><strong>{deck.winRate}</strong><span>{copy.winRate} · {deck.battles} {copy.battles}</span></div>
        <div className="deck-track" role="img" aria-label={fill(copy.baseline, { rate: String(winRate) })}><i style={{ width: `${progress}%` }} /><u /></div>
        <div className="deck-scale"><span>50%</span><span>70%</span></div>
        <ul className="deck-card-list" aria-label={fill(copy.ariaCards, { deck: deck.name })}>
          {deck.cards.map((card) => {
            const marker = card.match(/^(Evo|Hero) (.+)$/);
            return <li key={card}>{marker && <span className={`deck-mark ${marker[1] === "Hero" ? "hero" : ""}`}>{marker[1] === "Evo" ? "EVO" : "HERO"}</span>}{marker ? marker[2] : card}</li>;
          })}
        </ul>
        <div className="deck-meta-note">{copy.sevenDay}</div>
        <a className="deck-link" href={deck.href} target="_blank" rel="noreferrer">{copy.liveDetails} <span aria-hidden="true">↗</span></a>
      </article>
    );
  };

  const renderClassicDeck = (deck: ClassicDeck) => {
    if (!deck.cards) return null;
    const average = deck.cards.reduce((sum, card) => sum + card.elixir, 0) / deck.cards.length;
    const distribution = Array.from({ length: 8 }, (_, index) => deck.cards!.filter((card) => card.elixir === index + 1).length);
    const peak = Math.max(1, ...distribution);
    const cardStyle = (cardRole: Role): CSSProperties => ({ "--deck-role": ROLE_COLORS[cardRole] } as CSSProperties);

    return (
      <article className="deck-card classic-deck" key={deck.number}>
        <div className="deck-card-head">
          <div><span className="deck-tag">{deck.badge} · Deck {String(deck.number).padStart(2, "0")}</span><h3>{deck.name}</h3></div>
          <div className="deck-elixir">{formattedElixir(average)}<small>{copy.avgElixir}</small></div>
        </div>
        <p className="deck-plan-line">{deck.tag}</p>
        <ul className="deck-card-list classic-card-list" aria-label={fill(copy.ariaCards, { deck: deck.name })}>
          {deck.cards.map((card) => {
            const cardRole = card.role as Role;
            return (
              <li key={card.name} className={role && role !== cardRole ? "dimmed" : ""} style={cardStyle(cardRole)}>
                <span className="deck-cost">{card.elixir}</span><span className="deck-card-name">{card.name}</span><em>{roleLabel(cardRole)}</em>
              </li>
            );
          })}
        </ul>
        <div className="deck-curve" role="img" aria-label={copy.ariaCurve}>
          {distribution.map((count, index) => <div key={index}><i style={{ height: `${Math.max(count ? 7 : 2, (count / peak) * 34)}px` }} />{index + 1}</div>)}
        </div>
        <div className="deck-plan-box"><h4>{copy.gamePlan}</h4><p>{deck.idea}</p><Link href={deck.href}>{copy.openStrategy} <span aria-hidden="true">→</span></Link></div>
      </article>
    );
  };

  const roles: Role[] = ["WIN", "Support", "Defense", "Cycle", "Building", "Spell", "Bait"];

  return (
    <main className="deck-library">
      <div className="deck-wrap">
        <header className="deck-hero">
          <span className="deck-eyebrow">{copy.eyebrow}</span>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
        </header>

        <div className="deck-tabs" role="group" aria-label={copy.title}>
          <button aria-pressed={tab === "meta"} onClick={() => setTab("meta")}>{copy.metaTab}</button>
          <button aria-pressed={tab === "classic"} onClick={() => setTab("classic")}>{copy.classicTab}</button>
        </div>

        {tab === "meta" ? (
          <section>
            <p className="deck-section-intro">{copy.metaIntro}</p>
            <div className="deck-toolbar">
              <span className="deck-toolbar-label">{copy.style}</span>
              <div className="deck-chip-list" role="group" aria-label={copy.style}>
                <button className="deck-chip" aria-pressed={archetype === "all"} onClick={() => setArchetype("all")}>{copy.all}</button>
                {archetypes.map((item) => <button key={item} className="deck-chip" aria-pressed={archetype === item} onClick={() => setArchetype(item)}>{ARCHETYPE_NAMES[locale][item] ?? item}</button>)}
              </div>
              <label className="deck-sort-label">{copy.sort}
                <select value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
                  <option value="winRate">{copy.sortWin}</option><option value="battles">{copy.sortBattles}</option><option value="elixir">{copy.sortElixir}</option>
                </select>
              </label>
            </div>
            <div className="deck-grid">{sortedMeta.map(renderMetaDeck)}</div>
            <p className="deck-source">{copy.snapshot} <a href="https://deckroyale.gg/best-decks" target="_blank" rel="noreferrer">DeckRoyale</a>{copy.snapshotDate}</p>
          </section>
        ) : (
          <section>
            <p className="deck-section-intro">{copy.classicIntro}</p>
            <div className="deck-role-filters" role="group" aria-label={copy.roleLegend}>
              {roles.map((item) => <button key={item} className="deck-role-chip" style={{ "--deck-role": ROLE_COLORS[item] } as CSSProperties} aria-pressed={role === item} onClick={() => setRole(role === item ? null : item)}>{roleLabel(item)}</button>)}
            </div>
            <div className="deck-grid">{classicDecks.map(renderClassicDeck)}</div>
          </section>
        )}
      </div>
    </main>
  );
}
