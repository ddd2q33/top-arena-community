"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { useSiteLanguage } from "@/components/site-language-provider";
import type { Strategy } from "@/lib/strategies";
import type { SiteLocale } from "@/lib/site-language";

type Matchup = { strategy: Strategy; opponent: string; verdict: "+" | "=" | "-"; note: string; href: string };
type VerdictFilter = "all" | "+" | "=" | "-";
type View = "cards" | "matrix";

const COPY: Record<SiteLocale, Record<string, string>> = {
  en: {
    eyebrow: "Strategy library", title: "Matchup guides", intro: "Play the opponent, not just your deck. A matchup changes which cards you protect, which lane you pressure, and when you commit your win condition.", note: "Strategic starting points, not guaranteed outcomes. Track the opponent’s cards and adjust as the match develops.", yourDeck: "Your deck", verdict: "Verdict", allDecks: "All decks", allVerdicts: "All verdicts", favorable: "Favorable plan", even: "Even matchup", careful: "Play carefully", cards: "Cards", matrix: "Matrix", matchup: "Matchup", focus: "Focus", review: "Review the plan", count: "matchups", noResults: "No matchups match these filters.", selectCell: "Select a cell to see the plan for that matchup.", mirror: "Mirror", noGuide: "No guide yet", legend: "Verdict key", all: "All",
  },
  es: {
    eyebrow: "Biblioteca de estrategias", title: "Guías de enfrentamientos", intro: "Juega contra el rival, no solo con tu mazo. Cada enfrentamiento cambia qué cartas debes proteger, qué línea presionar y cuándo comprometer tu condición de victoria.", note: "Son puntos de partida estratégicos, no resultados garantizados. Sigue las cartas del rival y adapta tu plan durante la partida.", yourDeck: "Tu mazo", verdict: "Pronóstico", allDecks: "Todos los mazos", allVerdicts: "Todos", favorable: "Plan favorable", even: "Enfrentamiento parejo", careful: "Juega con cuidado", cards: "Cartas", matrix: "Matriz", matchup: "Enfrentamiento", focus: "Enfoque", review: "Ver el plan", count: "enfrentamientos", noResults: "Ningún enfrentamiento coincide con estos filtros.", selectCell: "Elige una celda para ver el plan de ese enfrentamiento.", mirror: "Espejo", noGuide: "Aún no hay guía", legend: "Clave de pronósticos", all: "Todos",
  },
  ru: {
    eyebrow: "Библиотека стратегий", title: "Гайды по матчапам", intro: "Играйте против соперника, а не только своей колодой. Матчап определяет, какие карты беречь, какую линию атаковать и когда использовать условие победы.", note: "Это отправные точки стратегии, а не гарантированный результат. Следите за картами соперника и меняйте план по ходу матча.", yourDeck: "Ваша колода", verdict: "Оценка", allDecks: "Все колоды", allVerdicts: "Все оценки", favorable: "Выгодный матчап", even: "Равный матчап", careful: "Играйте осторожно", cards: "Карточки", matrix: "Матрица", matchup: "Матчап", focus: "План", review: "Открыть план", count: "матчапов", noResults: "По этим фильтрам матчапы не найдены.", selectCell: "Выберите ячейку, чтобы увидеть план на матчап.", mirror: "Зеркальный матч", noGuide: "Гайда пока нет", legend: "Обозначения", all: "Все",
  },
  de: {
    eyebrow: "Strategiebibliothek", title: "Matchup-Guides", intro: "Spiele gegen den Gegner, nicht nur mit deinem Deck. Ein Matchup bestimmt, welche Karten du schützt, welche Lane du unter Druck setzt und wann du deine Siegbedingung einsetzt.", note: "Das sind strategische Ausgangspunkte, keine garantierten Ergebnisse. Behalte die Karten des Gegners im Blick und passe deinen Plan im Spiel an.", yourDeck: "Dein Deck", verdict: "Einschätzung", allDecks: "Alle Decks", allVerdicts: "Alle", favorable: "Günstiger Plan", even: "Ausgeglichenes Matchup", careful: "Vorsichtig spielen", cards: "Karten", matrix: "Matrix", matchup: "Matchup", focus: "Fokus", review: "Plan ansehen", count: "Matchups", noResults: "Keine Matchups entsprechen diesen Filtern.", selectCell: "Wähle eine Zelle, um den Plan für das Matchup zu sehen.", mirror: "Spiegelmatch", noGuide: "Noch kein Guide", legend: "Legende", all: "Alle",
  },
  tr: {
    eyebrow: "Strateji kütüphanesi", title: "Eşleşme rehberleri", intro: "Sadece destenle değil, rakibine karşı oyna. Eşleşme; hangi kartları koruyacağını, hangi koridora baskı yapacağını ve kazanma kartını ne zaman kullanacağını belirler.", note: "Bunlar stratejik başlangıç noktalarıdır, kesin sonuç garantisi değildir. Rakibin kartlarını takip et ve maç ilerledikçe planını uyarla.", yourDeck: "Desten", verdict: "Eşleşme yorumu", allDecks: "Tüm desteler", allVerdicts: "Tümü", favorable: "Avantajlı plan", even: "Dengeli eşleşme", careful: "Dikkatli oyna", cards: "Kartlar", matrix: "Matris", matchup: "Eşleşme", focus: "Odak", review: "Planı incele", count: "eşleşme", noResults: "Bu filtrelerle eşleşme bulunamadı.", selectCell: "Eşleşme planını görmek için bir hücre seç.", mirror: "Ayna", noGuide: "Henüz rehber yok", legend: "Eşleşme anahtarı", all: "Tümü",
  },
  fr: {
    eyebrow: "Bibliothèque de stratégies", title: "Guides des matchups", intro: "Jouez contre l’adversaire, pas seulement avec votre deck. Le matchup détermine quelles cartes protéger, quelle voie mettre sous pression et quand engager votre condition de victoire.", note: "Ce sont des pistes stratégiques, pas des résultats garantis. Suivez les cartes adverses et adaptez votre plan pendant le match.", yourDeck: "Votre deck", verdict: "Tendance", allDecks: "Tous les decks", allVerdicts: "Toutes", favorable: "Plan favorable", even: "Match équilibré", careful: "Jouez prudemment", cards: "Cartes", matrix: "Matrice", matchup: "Matchup", focus: "Priorité", review: "Voir le plan", count: "matchups", noResults: "Aucun matchup ne correspond à ces filtres.", selectCell: "Choisissez une cellule pour voir le plan de ce matchup.", mirror: "Miroir", noGuide: "Aucun guide pour l’instant", legend: "Légende", all: "Tout",
  },
  zh: {
    eyebrow: "策略库", title: "对局指南", intro: "针对对手调整打法，而不只是照搬自己的卡组。不同对局会影响你要保护哪些卡、进攻哪条路，以及何时投入制胜卡牌。", note: "这些是策略起点，并非胜利保证。留意对手出过的卡，并根据战况调整计划。", yourDeck: "你的卡组", verdict: "对局判断", allDecks: "所有卡组", allVerdicts: "全部判断", favorable: "优势对局", even: "均势对局", careful: "谨慎应对", cards: "卡片", matrix: "矩阵", matchup: "对局", focus: "要点", review: "查看策略", count: "场对局", noResults: "没有符合这些筛选条件的对局。", selectCell: "选择一个单元格，查看该对局的策略。", mirror: "内战", noGuide: "暂无指南", legend: "判断说明", all: "全部",
  },
  ja: {
    eyebrow: "戦略ライブラリ", title: "対戦ガイド", intro: "自分のデッキだけでなく、相手に合わせて戦いましょう。対戦相手によって、守るカード、攻めるレーン、勝ち筋を投入するタイミングが変わります。", note: "これは戦略の出発点であり、勝利を保証するものではありません。相手の使用カードを把握し、試合に合わせて計画を調整しましょう。", yourDeck: "自分のデッキ", verdict: "相性", allDecks: "すべてのデッキ", allVerdicts: "すべて", favorable: "有利な立ち回り", even: "互角の対戦", careful: "慎重に戦う", cards: "カード", matrix: "マトリクス", matchup: "対戦相手", focus: "ポイント", review: "戦略を見る", count: "件の対戦", noResults: "条件に一致する対戦がありません。", selectCell: "セルを選択すると対戦プランを確認できます。", mirror: "ミラーマッチ", noGuide: "ガイドはまだありません", legend: "相性の見方", all: "すべて",
  },
  ko: {
    eyebrow: "전략 라이브러리", title: "매치업 가이드", intro: "내 덱만 보지 말고 상대에 맞춰 플레이하세요. 매치업에 따라 지킬 카드, 압박할 라인, 승리 조건을 투입할 시점이 달라집니다.", note: "전략의 출발점이며 승리를 보장하지 않습니다. 상대가 낸 카드를 추적하고 경기 흐름에 맞춰 계획을 조정하세요.", yourDeck: "내 덱", verdict: "전망", allDecks: "모든 덱", allVerdicts: "전체", favorable: "유리한 매치업", even: "팽팽한 매치업", careful: "신중하게 플레이", cards: "카드 보기", matrix: "매트릭스", matchup: "매치업", focus: "핵심", review: "전략 보기", count: "개 매치업", noResults: "필터와 일치하는 매치업이 없습니다.", selectCell: "셀을 선택하면 해당 매치업의 전략을 볼 수 있습니다.", mirror: "미러전", noGuide: "아직 가이드가 없습니다", legend: "표시 안내", all: "전체",
  },
};

const NOTE_COPY: Record<SiteLocale, Record<string, string>> = {
  en: {}, es: { "punish the slow start": "castiga su inicio lento", "save Log and Fireball": "reserva Tronco y Bola de Fuego", "Musketeer + Fireball on pups": "usa Mosquetera y Bola de Fuego contra las crías", "trade evenly, stay patient": "intercambia con calma y ten paciencia", "Inferno and Rocket": "usa Inferno y Cohete", "baits run out fast": "se queda sin cebos rápidamente", "they punish the slow start": "castiga tu inicio lento", "depends on Inferno timing": "depende del momento de Inferno", "hard for siege decks to stop": "difícil de frenar para los mazos de asedio", "big push arrives faster than the siege": "su gran ataque llega antes que tu asedio", "who cycles better wins": "gana quien cicla mejor", "watch the Princess range": "vigila el alcance de la Princesa" },
  ru: { "punish the slow start": "наказывайте за медленный старт", "save Log and Fireball": "берегите Бревно и Огненный шар", "Musketeer + Fireball on pups": "Мушкетёр и Огненный шар против щенков", "trade evenly, stay patient": "обменивайтесь равноценно и не спешите", "Inferno and Rocket": "Инферно и Ракета", "baits run out fast": "приманки быстро заканчиваются", "they punish the slow start": "соперник накажет за медленный старт", "depends on Inferno timing": "всё зависит от тайминга Инферно", "hard for siege decks to stop": "осадным колодам трудно остановить", "big push arrives faster than the siege": "мощная атака придёт раньше осады", "who cycles better wins": "побеждает тот, кто быстрее прокручивает колоду", "watch the Princess range": "следите за дальностью Принцессы" },
  de: { "punish the slow start": "den langsamen Start bestrafen", "save Log and Fireball": "Holzstamm und Feuerball aufsparen", "Musketeer + Fireball on pups": "Musketierin und Feuerball gegen die Lakaien", "trade evenly, stay patient": "gleichmäßig tauschen und geduldig bleiben", "Inferno and Rocket": "Infernoturm und Rakete", "baits run out fast": "Köder gehen schnell aus", "they punish the slow start": "sie bestrafen den langsamen Start", "depends on Inferno timing": "hängt vom Timing des Infernoturms ab", "hard for siege decks to stop": "für Belagerungsdecks schwer aufzuhalten", "big push arrives faster than the siege": "der große Push kommt vor der Belagerung", "who cycles better wins": "wer schneller rotiert, gewinnt", "watch the Princess range": "achte auf die Reichweite der Prinzessin" },
  tr: { "punish the slow start": "yavaş başlangıcı cezalandır", "save Log and Fireball": "Kütük ve Ateş Topu'nu sakla", "Musketeer + Fireball on pups": "yavrulara Silahşor ve Ateş Topu kullan", "trade evenly, stay patient": "eşit takas yap ve sabırlı kal", "Inferno and Rocket": "Cehennem Kulesi ve Roket kullan", "baits run out fast": "yem kartları hızla tükenir", "they punish the slow start": "yavaş başlangıcını cezalandırırlar", "depends on Inferno timing": "Cehennem Kulesi zamanlamasına bağlı", "hard for siege decks to stop": "kuşatma destelerinin durdurması zor", "big push arrives faster than the siege": "büyük saldırı kuşatmadan önce gelir", "who cycles better wins": "daha hızlı döngü kuran kazanır", "watch the Princess range": "Prenses'in menziline dikkat et" },
  fr: { "punish the slow start": "punissez son départ lent", "save Log and Fireball": "gardez la Bûche et la Boule de feu", "Musketeer + Fireball on pups": "Mousquetaire et Boule de feu contre les chiots", "trade evenly, stay patient": "échangez équitablement et restez patient", "Inferno and Rocket": "Fournaise et Roquette", "baits run out fast": "les cartes d'appât s'épuisent vite", "they punish the slow start": "ils punissent le départ lent", "depends on Inferno timing": "tout dépend du timing de l'Enfer", "hard for siege decks to stop": "difficile à arrêter pour les decks siège", "big push arrives faster than the siege": "la grosse poussée arrive avant le siège", "who cycles better wins": "le meilleur cycle l'emporte", "watch the Princess range": "surveillez la portée de la Princesse" },
  zh: { "punish the slow start": "抓住对手慢速开局施压", "save Log and Fireball": "留好滚木和火球", "Musketeer + Fireball on pups": "用火枪手和火球处理幼龙", "trade evenly, stay patient": "稳住节奏，耐心换牌", "Inferno and Rocket": "使用地狱塔和火箭", "baits run out fast": "诱饵牌很快会用完", "they punish the slow start": "对手会惩罚慢速开局", "depends on Inferno timing": "取决于地狱塔的出手时机", "hard for siege decks to stop": "攻城卡组很难阻挡", "big push arrives faster than the siege": "大部队会比攻城更快抵达", "who cycles better wins": "循环更快的一方获胜", "watch the Princess range": "注意公主的射程" },
  ja: { "punish the slow start": "相手の遅い立ち上がりを攻める", "save Log and Fireball": "ローリングウッドとファイアボールを温存", "Musketeer + Fireball on pups": "マスケット銃士とファイアボールでベビドラを処理", "trade evenly, stay patient": "互角に交換し、焦らず待つ", "Inferno and Rocket": "インフェルノタワーとロケットを使う", "baits run out fast": "おとりカードはすぐ尽きる", "they punish the slow start": "相手はこちらの遅い立ち上がりを攻める", "depends on Inferno timing": "インフェルノタワーのタイミング次第", "hard for siege decks to stop": "攻城デッキでは止めにくい", "big push arrives faster than the siege": "攻城より先に大型の攻めが来る", "who cycles better wins": "より速く回した側が勝つ", "watch the Princess range": "プリンセスの射程に注意" },
  ko: { "punish the slow start": "느린 초반을 노리세요", "save Log and Fireball": "통나무와 파이어볼을 아껴 두세요", "Musketeer + Fireball on pups": "머스킷병과 파이어볼로 새끼를 처리하세요", "trade evenly, stay patient": "차분하게 교환하며 인내하세요", "Inferno and Rocket": "인페르노 타워와 로켓을 사용하세요", "baits run out fast": "미끼 카드가 빠르게 소진됩니다", "they punish the slow start": "상대가 느린 초반을 노립니다", "depends on Inferno timing": "인페르노 타워 타이밍에 달렸습니다", "hard for siege decks to stop": "공성 덱으로 막기 어렵습니다", "big push arrives faster than the siege": "공성보다 대형 푸시가 먼저 도착합니다", "who cycles better wins": "더 빠르게 순환하는 쪽이 이깁니다", "watch the Princess range": "프린세스 사거리를 주의하세요" },
};

const VERDICT_META = {
  "+": { tone: "favorable", icon: "▲", meter: 3 },
  "=": { tone: "even", icon: "●", meter: 2 },
  "-": { tone: "careful", icon: "▼", meter: 1 },
} as const;

export function MatchupGuides({ matchups }: { matchups: Matchup[] }) {
  const { locale } = useSiteLanguage();
  const copy = COPY[locale];
  const [deckFilter, setDeckFilter] = useState("all");
  const [verdictFilter, setVerdictFilter] = useState<VerdictFilter>("all");
  const [view, setView] = useState<View>("cards");
  const [selected, setSelected] = useState<Matchup | null>(null);

  const decks = useMemo(() => [...new Map(matchups.map((item) => [item.strategy.number, item.strategy])).values()], [matchups]);
  const opponents = useMemo(() => [...new Set(matchups.map((item) => item.opponent))], [matchups]);
  const filtered = useMemo(() => matchups.filter((item) =>
    (deckFilter === "all" || String(item.strategy.number) === deckFilter) &&
    (verdictFilter === "all" || item.verdict === verdictFilter),
  ), [deckFilter, matchups, verdictFilter]);

  const labelFor = (verdict: VerdictFilter) => verdict === "+" ? copy.favorable : verdict === "=" ? copy.even : verdict === "-" ? copy.careful : copy.all;
  const noteFor = (note: string) => NOTE_COPY[locale][note] ?? note;
  const activeMatchup = selected && filtered.includes(selected) ? selected : null;
  const statusName = (verdict: Matchup["verdict"]) => VERDICT_META[verdict].tone;

  const renderCard = (item: Matchup) => {
    const meta = VERDICT_META[item.verdict];
    return (
      <article key={`${item.strategy.number}-${item.opponent}`} className={`matchup-card ${meta.tone}`}>
        <div className="matchup-card-top">
          <span>{item.strategy.name}</span>
          <span className={`matchup-badge ${meta.tone}`}><span aria-hidden="true">{meta.icon}</span>{labelFor(item.verdict)}</span>
        </div>
        <h2 className="matchup-opponent"><small>{copy.matchup}</small>vs. {item.opponent}</h2>
        <div className="matchup-meter" aria-label={`${meta.meter} / 3`}>
          {[1, 2, 3].map((step) => <i key={step} className={step <= meta.meter ? "on" : ""} />)}
        </div>
        <p className="matchup-focus"><strong>{copy.focus}:</strong> {noteFor(item.note)}.</p>
        <Link className="matchup-cta" href={item.href}>{copy.review} · {item.strategy.name} <span aria-hidden="true">→</span></Link>
      </article>
    );
  };

  return (
    <main className="matchup-library">
      <div className="matchup-wrap">
        <header className="matchup-hero">
          <span className="matchup-eyebrow">{copy.eyebrow}</span>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
          <p className="matchup-note">{copy.note}</p>
        </header>

        <div className="matchup-stats" aria-live="polite">
          {(["+", "=", "-"] as const).map((verdict) => {
            const meta = VERDICT_META[verdict];
            const value = filtered.filter((item) => item.verdict === verdict).length;
            return <div className="matchup-stat" key={verdict}><strong className={`matchup-badge ${meta.tone}`}><span aria-hidden="true">{meta.icon}</span>{value}</strong><span>{labelFor(verdict)}</span></div>;
          })}
        </div>

        <div className="matchup-toolbar">
          <div className="matchup-filter-row">
            <span className="matchup-label">{copy.yourDeck}</span>
            <div className="matchup-chip-list" role="group" aria-label={copy.yourDeck}>
              <button className="matchup-chip" aria-pressed={deckFilter === "all"} onClick={() => { setDeckFilter("all"); setSelected(null); }}>{copy.allDecks}</button>
              {decks.map((deck) => <button key={deck.number} className="matchup-chip" aria-pressed={deckFilter === String(deck.number)} onClick={() => { setDeckFilter(String(deck.number)); setSelected(null); }}>{deck.name}</button>)}
            </div>
          </div>
          <div className="matchup-filter-row">
            <span className="matchup-label">{copy.verdict}</span>
            <div className="matchup-chip-list" role="group" aria-label={copy.verdict}>
              {(["all", "+", "=", "-"] as const).map((verdict) => <button key={verdict} className="matchup-chip" aria-pressed={verdictFilter === verdict} onClick={() => { setVerdictFilter(verdict); setSelected(null); }}>{labelFor(verdict)}</button>)}
            </div>
            <div className="matchup-segment" role="group" aria-label={copy.title}>
              <button aria-pressed={view === "cards"} onClick={() => setView("cards")}>{copy.cards}</button>
              <button aria-pressed={view === "matrix"} onClick={() => setView("matrix")}>{copy.matrix}</button>
            </div>
          </div>
          <p className="matchup-count">{filtered.length} {copy.count}</p>
        </div>

        {view === "cards" ? (
          filtered.length ? <div className="matchup-grid">{filtered.map(renderCard)}</div> : <div className="matchup-empty">{copy.noResults}</div>
        ) : (
          <>
            <div className="matchup-table-scroll">
              <table className="matchup-table">
                <thead><tr><th>{copy.yourDeck} ↓ / vs →</th>{opponents.map((opponent) => <th key={opponent}>{opponent}</th>)}</tr></thead>
                <tbody>{decks.filter((deck) => deckFilter === "all" || String(deck.number) === deckFilter).map((deck) => (
                  <tr key={deck.number}><th scope="row">{deck.name}</th>{opponents.map((opponent) => {
                    const item = matchups.find((entry) => entry.strategy.number === deck.number && entry.opponent === opponent);
                    const visible = item && (verdictFilter === "all" || item.verdict === verdictFilter);
                    if (!item || !visible) return <td key={opponent} className="matchup-none">{item ? "·" : "—"}</td>;
                    const meta = VERDICT_META[item.verdict];
                    return <td key={opponent}><button className={`matchup-cell ${meta.tone}`} aria-pressed={activeMatchup === item} aria-label={`${deck.name} vs ${opponent}: ${labelFor(item.verdict)}`} onClick={() => setSelected(item)}>{meta.icon}</button></td>;
                  })}</tr>
                ))}</tbody>
              </table>
            </div>
            <div className="matchup-legend">{(["+", "=", "-"] as const).map((verdict) => <span key={verdict} className={`matchup-badge ${VERDICT_META[verdict].tone}`}>{VERDICT_META[verdict].icon} {labelFor(verdict)}</span>)}<span>— {copy.noGuide}</span></div>
            {activeMatchup ? <div className="matchup-grid matchup-detail">{renderCard(activeMatchup)}</div> : <div className="matchup-empty">{copy.selectCell}</div>}
          </>
        )}
      </div>
    </main>
  );
}
