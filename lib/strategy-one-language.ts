import type { SiteLocale } from "@/lib/site-language";

type StepCopy = [string, [string, string, string], string];
type ScenarioCopy = { name: string; steps: StepCopy[] };
type StrategyOneCopy = {
  back: string; practice: string; title: string; heartsRemaining: string; arenaLabel: string; phases: string[]; level: string; of: string; step: string;
  waiting: string; tapBoard: string; time: string; waited: string; opponent: string; you: string;
  waitThree: string; nextStep: string; finishLevel: string; showResult: string;
  retry: string; replay: string; nextLevel: string; correct: string; incorrect: string;
  guide: string; use: string; avoid: string; tip: string; guideSummary: string;
  guideSteps: [string, string][]; whenToUse: string; commonMistake: string; tips: string[];
  retryTitle: string; retryAdvice: string; completeTitle: string; completeAdvice: string;
  passedTitle: string; nextLabel: string; scenarios: ScenarioCopy[];
};

export const STRATEGY_ONE_COPY: Record<SiteLocale, StrategyOneCopy> = {
  en: {
    back: "All strategies", practice: "Strategy 01 · Practice", title: "Reading the Arena", heartsRemaining: "{count} hearts remaining", arenaLabel: "Clash Royale arena viewed from above, with two lanes and a river", phases: ["👀 Observe", "🧠 Read", "🔮 Predict", "⚔️ Act"],
    level: "Level", of: "of", step: "step", waiting: "The opponent is playing… watch the board.", tapBoard: "Tap a lane to focus it or tap a troop to inspect it.", time: "Time", waited: "Waited", opponent: "Opponent", you: "You",
    waitThree: "Wait 3 s", nextStep: "Next step", finishLevel: "Finish level", showResult: "See result", retry: "Retry level", replay: "Play again", nextLevel: "Next level", correct: "Correct!", incorrect: "Not quite.",
    guide: "Quick guide", use: "When", avoid: "Avoid", tip: "Tip", guideSummary: "Read the whole board before committing to a play.",
    guideSteps: [["Observe", "Notice the card, lane, and placement."], ["Read", "Count the elixir spent and identify the plan."], ["Predict", "Work out the opponent's most likely next move."], ["Act", "Answer efficiently, then turn defense into pressure."]],
    whenToUse: "At the start of the match, learn the opponent's plan before committing.", commonMistake: "Attacking too quickly before you know what they are playing.",
    tips: ["Hold your strategy back. Let them show theirs first.", "Every card they play is information. Use it.", "Wait for the right moment, then strike."],
    retryTitle: "💔 Out of hearts", retryAdvice: "Read the board before you act. Observe, read, predict, then respond.", completeTitle: "🏆 Strategy 1 complete", completeAdvice: "Take this habit into your next match.", passedTitle: "Level cleared", nextLabel: "Next",
    scenarios: [
      { name: "Giant in the left lane", steps: [
        ["Your opponent spent 5 elixir and has little left. What do you do?", ["Attack the other lane with everything", "Wait to see what they add behind it", "Copy their tank in the other lane"], "Waiting gives you free information. Attacking blindly is the common mistake."],
        ["Predict: which lane will this push cross?", ["Left, where the Giant started", "Right", "It will not reach the bridge"], "A tank in front with ranged damage behind usually advances in the same lane."],
        ["The push reaches your tower. How do you defend?", ["Mini P.E.K.K.A beside the left tower", "Skeletons in the right lane", "Play nothing"], "Mini P.E.K.K.A deals high single-target damage. Defend the correct lane and let your tower help."],
        ["You survived and your opponent is low on elixir. What now?", ["Counterattack through the open lane", "Do nothing", "Repeat the defense"], "Turn an efficient defense into pressure while they cannot answer."],
      ]},
      { name: "Fast Hog Rider", steps: [
        ["A Hog Rider is heading for your right tower. How do you respond?", ["Place Knight beside my tower", "Ignore it and attack", "Spend 8 elixir to stop it"], "You defend for 3 against 4 and use your tower's support."],
        ["The Hog returns in the other lane. What does that tell you?", ["They have a fast cycle", "They have run out of ideas", "They are playing a heavy deck"], "If their win condition returns quickly, track the cycle and prepare another cheap defense."],
        ["They spent 8 elixir and you spent 6. What do you do with the advantage?", ["Counterattack while they rebuild elixir", "Save everything and wait", "Keep defending without pressure"], "Two efficient defenses created an advantage. Use it before their Hog returns."],
      ]},
      { name: "The patient opponent", steps: [
        ["15 seconds have passed and the opponent has not played. They are near full elixir. What might that mean?", ["They are preparing a heavy push", "They are a new player", "Their deck is weak"], "Full elixir and no play often signal a heavy push. Prepare, but do not attack blindly."],
        ["They play Golem and Musketeer together. What do you do?", ["Defend calmly and keep an answer ready", "Attack without defending", "Play every card in hand"], "They spent 9 elixir. Use an efficient defense because you read their plan."],
        ["The push is over. Where do you look for an opening?", ["In the opposite lane", "In the same lane", "Do not attack again"], "Pressure the lane where their troops and elixir are unavailable."],
      ]},
    ],
  },
  es: {
    back: "Todas las estrategias", practice: "Estrategia 01 · Entrenamiento", title: "Leer la arena", heartsRemaining: "{count} vidas restantes", arenaLabel: "Arena de Clash Royale vista desde arriba, con dos carriles y un río", phases: ["👀 Observa", "🧠 Lee", "🔮 Predice", "⚔️ Actúa"],
    level: "Nivel", of: "de", step: "paso", waiting: "El rival está jugando… observa el tablero.", tapBoard: "Toca un carril para enfocarlo o una tropa para inspeccionarla.", time: "Tiempo", waited: "Esperaste", opponent: "Rival", you: "Tú",
    waitThree: "Esperar 3 s", nextStep: "Siguiente paso", finishLevel: "Terminar nivel", showResult: "Ver resultado", retry: "Reintentar nivel", replay: "Jugar de nuevo", nextLevel: "Siguiente nivel", correct: "¡Bien!", incorrect: "Casi.",
    guide: "Guía rápida", use: "Cuándo", avoid: "Evita", tip: "Consejo", guideSummary: "Lee todo el tablero antes de comprometerte con una jugada.",
    guideSteps: [["Observa", "Mira la carta, el carril y su posición."], ["Lee", "Cuenta el elixir gastado e identifica su plan."], ["Predice", "Calcula cuál será su siguiente movimiento."], ["Actúa", "Responde con eficiencia y convierte la defensa en presión."]],
    whenToUse: "Al inicio de la partida, descubre su plan antes de comprometerte.", commonMistake: "Atacar demasiado rápido sin saber qué juega el rival.",
    tips: ["Reserva tu estrategia. Deja que el rival muestre la suya.", "Cada carta jugada aporta información. Úsala.", "Espera el momento adecuado y ataca."],
    retryTitle: "💔 Sin corazones", retryAdvice: "Lee el tablero antes de actuar: observa, interpreta, predice y responde.", completeTitle: "🏆 Estrategia 1 completada", completeAdvice: "Lleva este hábito a tu próxima partida.", passedTitle: "Nivel superado", nextLabel: "Siguiente",
    scenarios: [
      { name: "Gigante por la izquierda", steps: [
        ["El rival gastó 5 de elixir y casi no le queda. ¿Qué haces?", ["Ataco el otro carril con todo", "Espero a ver qué añade detrás", "Copio su tanque en el otro lado"], "Esperar te da información gratis. Atacar a ciegas es el error común."],
        ["Predice: ¿por qué carril cruzará el empuje?", ["Izquierda, donde empezó el Gigante", "Derecha", "No llegará al puente"], "El tanque delante y el daño a distancia detrás suelen avanzar por el mismo carril."],
        ["El empuje llega a tu torre. ¿Cómo defiendes?", ["Mini P.E.K.K.A junto a la torre izquierda", "Esqueletos en el carril derecho", "No juego nada"], "La Mini P.E.K.K.A hace mucho daño a un objetivo. Defiende el carril correcto y deja que ayude tu torre."],
        ["Sobreviviste y el rival se quedó sin elixir. ¿Qué haces?", ["Contraataco por el carril libre", "Me quedo quieto", "Repito la defensa"], "Convierte una defensa eficiente en presión cuando el rival no puede responder."],
      ]},
      { name: "Montapuercos rápido", steps: [
        ["Un Montapuercos va a tu torre derecha. ¿Cómo respondes?", ["Caballero junto a mi torre", "Lo ignoro y ataco", "Gasto 8 de elixir para pararlo"], "Defiendes por 3 contra 4 y aprovechas el apoyo de tu torre."],
        ["El Montapuercos vuelve por el otro carril. ¿Qué te revela?", ["Tiene un ciclo rápido", "Se quedó sin ideas", "Usa un mazo pesado"], "Si vuelve rápido a su condición de victoria, sigue el ciclo y prepara otra defensa barata."],
        ["Gastó 8 de elixir y tú 6. ¿Qué haces con esa ventaja?", ["Contraataco mientras recupera elixir", "Guardo todo y espero", "Sigo defendiendo sin presionar"], "Dos defensas eficientes crearon ventaja. Úsala antes de que vuelva su Montapuercos."],
      ]},
      { name: "El rival que espera", steps: [
        ["Han pasado 15 segundos y el rival no juega. Tiene mucho elixir. ¿Qué puede significar?", ["Prepara un empuje fuerte", "Es un jugador nuevo", "Su mazo es débil"], "Mucho elixir y ninguna jugada suelen anticipar un empuje caro. Prepárate y no ataques a ciegas."],
        ["Juega Gigante y Mosquetera juntos. ¿Qué haces?", ["Defiendo con calma y guardo una respuesta", "Ataco sin defender", "Juego todas mis cartas"], "Gastó 9 de elixir. Responde con una defensa eficiente porque leíste su plan."],
        ["El empuje terminó. ¿Dónde buscas una oportunidad?", ["En el carril contrario", "En el mismo carril", "No vuelvo a atacar"], "Presiona el carril donde no tiene tropas ni elixir disponibles."],
      ]},
    ],
  },
  ru: {
    back: "Все стратегии", practice: "Стратегия 01 · Тренировка", title: "Чтение арены", heartsRemaining: "Осталось жизней: {count}", arenaLabel: "Арена Clash Royale сверху: две линии и река", phases: ["👀 Наблюдай", "🧠 Анализируй", "🔮 Предсказывай", "⚔️ Действуй"],
    level: "Уровень", of: "из", step: "шаг", waiting: "Противник играет… следи за ареной.", tapBoard: "Нажмите на линию, чтобы выбрать её, или на войска, чтобы изучить их.", time: "Время", waited: "Ожидание", opponent: "Противник", you: "Вы",
    waitThree: "Ждать 3 с", nextStep: "Следующий шаг", finishLevel: "Завершить уровень", showResult: "Результат", retry: "Повторить уровень", replay: "Играть снова", nextLevel: "Следующий уровень", correct: "Верно!", incorrect: "Не совсем.",
    guide: "Краткое руководство", use: "Когда", avoid: "Избегай", tip: "Совет", guideSummary: "Оцени всю арену, прежде чем решиться на ход.",
    guideSteps: [["Наблюдай", "Заметь карту, линию и место размещения."], ["Анализируй", "Посчитай потраченный эликсир и план соперника."], ["Предсказывай", "Определи вероятный следующий ход."], ["Действуй", "Защищайся выгодно и переходи в контратаку."]],
    whenToUse: "В начале матча выясни план соперника, прежде чем тратить ресурсы.", commonMistake: "Слишком ранняя атака до того, как ты узнал карты соперника.",
    tips: ["Не раскрывай план первым. Пусть соперник покажет свой.", "Каждая карта даёт информацию. Используй её.", "Дождись подходящего момента и атакуй."],
    retryTitle: "💔 Сердца закончились", retryAdvice: "Сначала прочитай арену: наблюдай, анализируй, предсказывай и отвечай.", completeTitle: "🏆 Стратегия 1 пройдена", completeAdvice: "Примени эту привычку в следующем матче.", passedTitle: "Уровень пройден", nextLabel: "Далее",
    scenarios: [
      { name: "Гигант по левой линии", steps: [
        ["Соперник потратил 5 эликсира, у него почти ничего не осталось. Что делать?", ["Всеми силами атаковать другую линию", "Подождать и посмотреть, кого он поставит позади", "Поставить своего танка на другой стороне"], "Ожидание бесплатно даёт информацию. Слепая атака — частая ошибка."],
        ["Предскажи: по какой линии пойдёт эта атака?", ["Слева, где появился Гигант", "Справа", "До моста она не дойдёт"], "Танк впереди и дальняя поддержка обычно идут по одной линии."],
        ["Атака дошла до твоей башни. Как защищаться?", ["Мини П.Е.К.К.А рядом с левой башней", "Скелеты на правой линии", "Ничего не ставить"], "Мини П.Е.К.К.А наносит большой урон одной цели. Защищай нужную линию и используй помощь башни."],
        ["Ты отбился, у соперника мало эликсира. Что дальше?", ["Контратаковать по свободной линии", "Ничего не делать", "Повторить защиту"], "Преврати выгодную защиту в давление, пока соперник не может ответить."],
      ]},
      { name: "Быстрый Всадник на кабане", steps: [
        ["Всадник на кабане идёт к правой башне. Как ответить?", ["Поставить Рыцаря рядом с башней", "Игнорировать и атаковать", "Потратить 8 эликсира на защиту"], "Ты защищаешься за 3 против 4 и пользуешься поддержкой башни."],
        ["Всадник снова появляется на другой линии. Что это значит?", ["У соперника быстрый цикл", "У него закончились идеи", "У него тяжёлая колода"], "Если условие победы быстро возвращается, следи за циклом и готовь дешёвую защиту."],
        ["Он потратил 8 эликсира, а ты 6. Как использовать преимущество?", ["Контратаковать, пока он восстанавливается", "Сохранить всё и ждать", "Продолжать только защищаться"], "Две выгодные защиты создали перевес. Используй его до возвращения Всадника."],
      ]},
      { name: "Терпеливый соперник", steps: [
        ["Прошло 15 секунд, соперник не играет и почти накопил весь эликсир. Что это может значить?", ["Он готовит мощную атаку", "Он новичок", "Его колода слабая"], "Полный эликсир и ожидание часто означают тяжёлую атаку. Подготовься и не нападай вслепую."],
        ["Он ставит Голема и Мушкетёра вместе. Что делать?", ["Спокойно защищаться и сохранить ответ", "Атаковать, не защищаясь", "Сыграть все карты"], "Он потратил 9 эликсира. Выбери выгодную защиту, потому что уже понял его план."],
        ["Атака закончилась. Где искать возможность?", ["На противоположной линии", "На той же линии", "Больше не атаковать"], "Дави там, где у соперника нет войск и эликсира для ответа."],
      ]},
    ],
  },
  de: {
    back: "Alle Strategien", practice: "Strategie 01 · Training", title: "Die Arena lesen", heartsRemaining: "{count} Leben übrig", arenaLabel: "Clash-Royale-Arena von oben mit zwei Lanes und einem Fluss", phases: ["👀 Beobachten", "🧠 Lesen", "🔮 Vorhersagen", "⚔️ Handeln"],
    level: "Level", of: "von", step: "Schritt", waiting: "Der Gegner spielt … beobachte die Arena.", tapBoard: "Tippe auf eine Spur, um sie zu wählen, oder auf eine Truppe, um sie anzusehen.", time: "Zeit", waited: "Gewartet", opponent: "Gegner", you: "Du",
    waitThree: "3 Sek. warten", nextStep: "Nächster Schritt", finishLevel: "Level beenden", showResult: "Ergebnis ansehen", retry: "Level wiederholen", replay: "Nochmal spielen", nextLevel: "Nächstes Level", correct: "Richtig!", incorrect: "Nicht ganz.",
    guide: "Kurzanleitung", use: "Wann", avoid: "Vermeiden", tip: "Tipp", guideSummary: "Lies das ganze Spielfeld, bevor du dich festlegst.",
    guideSteps: [["Beobachten", "Achte auf Karte, Lane und Platzierung."], ["Lesen", "Zähle das ausgegebene Elixier und erkenne den Plan."], ["Vorhersagen", "Überlege den wahrscheinlichsten nächsten Zug."], ["Handeln", "Verteidige effizient und gehe zum Gegenangriff über."]],
    whenToUse: "Lerne zu Beginn den Plan des Gegners kennen, bevor du dich festlegst.", commonMistake: "Zu früh angreifen, bevor du die Karten des Gegners kennst.",
    tips: ["Verrate deinen Plan nicht zuerst. Lass den Gegner anfangen.", "Jede gespielte Karte liefert Informationen. Nutze sie.", "Warte auf den richtigen Moment und greife dann an."],
    retryTitle: "💔 Keine Herzen mehr", retryAdvice: "Lies das Spielfeld, bevor du handelst: beobachten, lesen, vorhersagen, reagieren.", completeTitle: "🏆 Strategie 1 abgeschlossen", completeAdvice: "Nimm diese Gewohnheit ins nächste Match mit.", passedTitle: "Level geschafft", nextLabel: "Als Nächstes",
    scenarios: [
      { name: "Riese auf der linken Lane", steps: [
        ["Dein Gegner hat 5 Elixier ausgegeben und fast nichts mehr. Was tust du?", ["Mit allem auf der anderen Lane angreifen", "Warten, was hinter den Riesen kommt", "Einen eigenen Tank auf der anderen Seite spielen"], "Warten bringt kostenlose Informationen. Blind anzugreifen ist der typische Fehler."],
        ["Vorhersage: Welche Lane überquert dieser Push?", ["Links, wo der Riese gestartet ist", "Rechts", "Er erreicht die Brücke nicht"], "Ein Tank vorn und Fernkampf-Unterstützung dahinter laufen meist auf derselben Lane."],
        ["Der Push erreicht deinen Turm. Wie verteidigst du?", ["Mini-P.E.K.K.A neben dem linken Turm", "Skelette auf der rechten Lane", "Nichts spielen"], "Mini-P.E.K.K.A verursacht hohen Einzelschaden. Verteidige die richtige Lane und nutze den Turm."],
        ["Du hast überlebt und der Gegner hat wenig Elixier. Was nun?", ["Über die freie Lane kontern", "Nichts tun", "Die Verteidigung wiederholen"], "Mach aus einer effizienten Verteidigung Druck, solange der Gegner nicht antworten kann."],
      ]},
      { name: "Schneller Schweinereiter", steps: [
        ["Ein Schweinereiter läuft auf deinen rechten Turm zu. Wie reagierst du?", ["Ritter neben den Turm setzen", "Ignorieren und angreifen", "8 Elixier für die Abwehr ausgeben"], "Du verteidigst mit 3 gegen 4 und nutzt die Unterstützung deines Turms."],
        ["Der Schweinereiter kommt auf der anderen Lane zurück. Was verrät dir das?", ["Der Gegner hat einen schnellen Cycle", "Ihm fehlen Ideen", "Er spielt ein schweres Deck"], "Kommt seine Siegbedingung schnell zurück, verfolge den Cycle und bereite eine günstige Abwehr vor."],
        ["Er gab 8 Elixier aus, du 6. Wie nutzt du den Vorteil?", ["Kontern, während er Elixier sammelt", "Alles sparen und warten", "Ohne Druck weiter verteidigen"], "Zwei effiziente Verteidigungen verschaffen dir einen Vorteil. Nutze ihn vor dem nächsten Schweinereiter."],
      ]},
      { name: "Der geduldige Gegner", steps: [
        ["15 Sekunden sind vergangen. Der Gegner spielt nicht und hat fast volles Elixier. Was kann das bedeuten?", ["Er bereitet einen schweren Push vor", "Er ist Anfänger", "Sein Deck ist schwach"], "Viel Elixier und kein Zug deuten oft auf einen schweren Push hin. Bereite dich vor und greife nicht blind an."],
        ["Er spielt Golem und Musketier zusammen. Was tust du?", ["Ruhig verteidigen und eine Antwort bereithalten", "Ohne Verteidigung angreifen", "Alle Karten spielen"], "Er hat 9 Elixier ausgegeben. Nutze eine effiziente Verteidigung, weil du seinen Plan erkannt hast."],
        ["Der Push ist vorbei. Wo suchst du eine Chance?", ["Auf der anderen Lane", "Auf derselben Lane", "Nicht mehr angreifen"], "Übe Druck dort aus, wo Truppen und Elixier des Gegners fehlen."],
      ]},
    ],
  },
  tr: {
    back: "Tüm stratejiler", practice: "Strateji 01 · Antrenman", title: "Arenayı okumak", heartsRemaining: "Kalan can: {count}", arenaLabel: "İki koridor ve nehir bulunan Clash Royale arenasının üstten görünümü", phases: ["👀 Gözlemle", "🧠 Anla", "🔮 Tahmin et", "⚔️ Harekete geç"],
    level: "Seviye", of: "/", step: "adım", waiting: "Rakip oynuyor… arenayı izle.", tapBoard: "Bir koridora odaklanmak için dokun veya bir birimi incelemek için üzerine dokun.", time: "Süre", waited: "Bekleme", opponent: "Rakip", you: "Sen",
    waitThree: "3 sn bekle", nextStep: "Sonraki adım", finishLevel: "Seviyeyi bitir", showResult: "Sonucu gör", retry: "Seviyeyi yeniden dene", replay: "Tekrar oyna", nextLevel: "Sonraki seviye", correct: "Doğru!", incorrect: "Tam değil.",
    guide: "Kısa rehber", use: "Ne zaman", avoid: "Kaçın", tip: "İpucu", guideSummary: "Bir hamleye karar vermeden önce tüm arenayı oku.",
    guideSteps: [["Gözlemle", "Kartı, koridoru ve yerleşimi fark et."], ["Anla", "Harcanan iksiri say ve planı belirle."], ["Tahmin et", "Rakibin muhtemel sonraki hamlesini düşün."], ["Harekete geç", "Verimli savun, ardından karşı baskı kur."]],
    whenToUse: "Maçın başında, stratejini harcamadan önce rakibin planını öğren.", commonMistake: "Rakibin kartlarını öğrenmeden aceleyle saldırmak.",
    tips: ["Planını hemen açığa çıkarma; önce rakibin oynamasına izin ver.", "Oynadığı her kart bilgi verir. Bunu kullan.", "Doğru anı bekle, sonra saldır."],
    retryTitle: "💔 Canın kalmadı", retryAdvice: "Hamle yapmadan önce arenayı oku: gözlemle, anla, tahmin et ve cevap ver.", completeTitle: "🏆 1. strateji tamamlandı", completeAdvice: "Bu alışkanlığı sonraki maçında da uygula.", passedTitle: "Seviye geçildi", nextLabel: "Sonraki",
    scenarios: [
      { name: "Sol koridorda Dev", steps: [
        ["Rakip 5 iksir harcadı ve neredeyse iksiri kalmadı. Ne yaparsın?", ["Tüm gücümle diğer koridora saldırırım", "Arkasına ne ekleyeceğini beklerim", "Diğer tarafa kendi tankımı koyarım"], "Beklemek sana bedava bilgi verir. Körü körüne saldırmak yaygın hatadır."],
        ["Tahmin et: Bu saldırı hangi koridordan geçecek?", ["Dev'in başladığı sol koridordan", "Sağdan", "Köprüye ulaşamaz"], "Öndeki tank ile arkadaki menzilli destek genellikle aynı koridordan ilerler."],
        ["Saldırı kuleye ulaşıyor. Nasıl savunursun?", ["Sol kuleye yakın Mini P.E.K.K.A", "Sağ koridora İskeletler", "Kart oynamam"], "Mini P.E.K.K.A tek hedefe yüksek hasar verir. Doğru koridoru savun ve kuleden yararlan."],
        ["Hayatta kaldın ve rakibin iksiri az. Şimdi ne yaparsın?", ["Boş koridordan karşı saldırı", "Beklerim", "Savunmayı tekrarlarım"], "Rakip cevap veremiyorken verimli savunmayı baskıya çevir."],
      ]},
      { name: "Hızlı Domuz Binicisi", steps: [
        ["Domuz Binicisi sağ kuleye geliyor. Nasıl cevap verirsin?", ["Kulenin yanına Şövalye koyarım", "Yok sayıp saldırırım", "Durdurmak için 8 iksir harcarım"], "Kulenin desteğiyle 4'e karşı 3 iksir savunursun."],
        ["Domuz Binicisi diğer koridorda tekrar geliyor. Bu ne gösterir?", ["Rakibin hızlı döngüsü var", "Fikri kalmadı", "Ağır bir deste oynuyor"], "Kazanma koşulu hızlı dönüyorsa döngüyü takip et ve ucuz bir savunma hazırla."],
        ["Rakip 8, sen 6 iksir harcadın. Avantajı nasıl kullanırsın?", ["İksir toplarken karşı saldırırım", "Her şeyi saklarım", "Baskı kurmadan savunurum"], "İki verimli savunma avantaj sağladı. Domuz Binicisi dönmeden bu avantajı kullan."],
      ]},
      { name: "Sabırlı rakip", steps: [
        ["15 saniye geçti, rakip oynamadı ve iksiri dolmak üzere. Bu ne anlama gelebilir?", ["Ağır bir saldırı hazırlıyor", "Yeni bir oyuncu", "Destesi zayıf"], "Dolu iksir ve bekleyiş ağır saldırı işareti olabilir. Hazırlan ama körlemesine saldırma."],
        ["Dev ve Silahşör'ü birlikte oynuyor. Ne yaparsın?", ["Sakin savunur ve cevabımı saklarım", "Savunmadan saldırırım", "Tüm kartlarımı oynarım"], "9 iksir harcadı. Planını okuduğun için verimli şekilde savun."],
        ["Saldırı bitti. Açığı nerede ararsın?", ["Karşı koridorda", "Aynı koridorda", "Bir daha saldırmam"], "Rakibin birlik ve iksir bulundurmadığı koridorda baskı kur."],
      ]},
    ],
  },
  fr: {
    back: "Toutes les stratégies", practice: "Stratégie 01 · Entraînement", title: "Lire l'arène", heartsRemaining: "Cœurs restants : {count}", arenaLabel: "Arène Clash Royale vue du dessus, avec deux voies et une rivière", phases: ["👀 Observer", "🧠 Comprendre", "🔮 Prédire", "⚔️ Agir"],
    level: "Niveau", of: "sur", step: "étape", waiting: "L'adversaire joue… observe l'arène.", tapBoard: "Touchez une voie pour la cibler ou une troupe pour l’inspecter.", time: "Temps", waited: "Attente", opponent: "Adversaire", you: "Vous",
    waitThree: "Attendre 3 s", nextStep: "Étape suivante", finishLevel: "Terminer le niveau", showResult: "Voir le résultat", retry: "Recommencer le niveau", replay: "Rejouer", nextLevel: "Niveau suivant", correct: "Bien joué !", incorrect: "Pas tout à fait.",
    guide: "Guide rapide", use: "Quand", avoid: "À éviter", tip: "Conseil", guideSummary: "Analyse toute l'arène avant de t'engager.",
    guideSteps: [["Observer", "Repère la carte, la voie et son placement."], ["Comprendre", "Compte l'élixir dépensé et identifie le plan."], ["Prédire", "Anticipe le prochain mouvement probable."], ["Agir", "Défends efficacement, puis contre-attaque."]],
    whenToUse: "Au début du match, découvre le plan adverse avant de t'engager.", commonMistake: "Attaquer trop vite sans savoir quelles cartes joue l'adversaire.",
    tips: ["Garde ton plan secret. Laisse l'adversaire révéler le sien.", "Chaque carte jouée donne une information. Utilise-la.", "Attends le bon moment, puis frappe."],
    retryTitle: "💔 Plus de cœurs", retryAdvice: "Lis l'arène avant d'agir : observe, comprends, prédis, puis réponds.", completeTitle: "🏆 Stratégie 1 terminée", completeAdvice: "Applique cette habitude lors de ton prochain match.", passedTitle: "Niveau réussi", nextLabel: "Ensuite",
    scenarios: [
      { name: "Géant sur la voie gauche", steps: [
        ["Ton adversaire a dépensé 5 élixirs et en a presque plus. Que fais-tu ?", ["Tout miser sur l'autre voie", "Attendre de voir ce qu'il place derrière", "Placer ton tank de l'autre côté"], "Attendre donne des informations gratuites. Attaquer à l'aveugle est l'erreur classique."],
        ["Prédiction : sur quelle voie cette poussée va-t-elle passer ?", ["À gauche, là où le Géant a commencé", "À droite", "Elle n'atteindra pas le pont"], "Un tank devant et des dégâts à distance derrière avancent souvent sur la même voie."],
        ["La poussée arrive sur ta tour. Comment te défends-tu ?", ["Mini P.E.K.K.A près de la tour gauche", "Squelettes sur la voie droite", "Ne rien jouer"], "Mini P.E.K.K.A inflige de gros dégâts à une cible. Défends la bonne voie avec l'aide de ta tour."],
        ["Tu as survécu et l'adversaire manque d'élixir. Que fais-tu ?", ["Contre-attaquer sur la voie libre", "Ne rien faire", "Répéter la défense"], "Transforme une défense efficace en pression pendant qu'il ne peut pas répondre."],
      ]},
      { name: "Chevaucheur de cochon rapide", steps: [
        ["Un Chevaucheur de cochon fonce vers ta tour droite. Comment réponds-tu ?", ["Placer un Chevalier près de ma tour", "L'ignorer et attaquer", "Dépenser 8 élixirs pour l'arrêter"], "Tu défends pour 3 contre 4 et profites du soutien de ta tour."],
        ["Le Chevaucheur revient sur l'autre voie. Qu'apprends-tu ?", ["Il a un cycle rapide", "Il est à court d'idées", "Il joue un deck lourd"], "Si sa condition de victoire revient vite, suis son cycle et prépare une défense peu coûteuse."],
        ["Il a dépensé 8 élixirs, toi 6. Comment profiter de l'avantage ?", ["Contre-attaquer pendant qu'il récupère", "Tout garder et attendre", "Continuer à défendre sans pression"], "Deux défenses efficaces t'ont donné l'avantage. Utilise-le avant le retour du Chevaucheur."],
      ]},
      { name: "L'adversaire patient", steps: [
        ["15 secondes passent sans action et l'adversaire a presque tout son élixir. Qu'est-ce que cela signifie ?", ["Il prépare une grosse poussée", "C'est un nouveau joueur", "Son deck est faible"], "Un élixir presque plein et l'attente annoncent souvent une grosse poussée. Prépare-toi sans attaquer à l'aveugle."],
        ["Il joue Géant et Mousquetaire ensemble. Que fais-tu ?", ["Défendre calmement en gardant une réponse", "Attaquer sans défendre", "Jouer toutes mes cartes"], "Il a dépensé 9 élixirs. Choisis une défense efficace puisque tu as compris son plan."],
        ["La poussée est terminée. Où chercher une ouverture ?", ["Sur la voie opposée", "Sur la même voie", "Ne plus attaquer"], "Mets la pression là où ses troupes et son élixir ne peuvent pas répondre."],
      ]},
    ],
  },
  zh: {
    back: "所有策略", practice: "策略 01 · 训练", title: "读懂战场", heartsRemaining: "剩余生命：{count}", arenaLabel: "从上方俯瞰的皇室战争战场，包含两条路线和一条河流", phases: ["👀 观察", "🧠 分析", "🔮 预测", "⚔️ 行动"],
    level: "关卡", of: "/", step: "步", waiting: "对手正在出牌……观察战场。", tapBoard: "点击路线进行聚焦，点击部队查看详情。", time: "时间", waited: "等待", opponent: "对手", you: "你",
    waitThree: "等待 3 秒", nextStep: "下一步", finishLevel: "完成关卡", showResult: "查看结果", retry: "重试关卡", replay: "再玩一次", nextLevel: "下一关", correct: "正确！", incorrect: "差一点。",
    guide: "快速指南", use: "适用时机", avoid: "避免", tip: "提示", guideSummary: "出牌前先观察整个战场。",
    guideSteps: [["观察", "留意卡牌、路线和放置位置。"], ["分析", "计算对手花费的圣水并判断计划。"], ["预测", "推测对手最可能的下一步。"], ["行动", "高效防守，再转为反击压力。"]],
    whenToUse: "开局先了解对手的计划，再投入自己的策略。", commonMistake: "还不知道对手使用什么卡牌就急着进攻。",
    tips: ["先隐藏自己的计划，让对手先出牌。", "对手每张牌都透露信息，记得利用。", "等待合适时机再进攻。"],
    retryTitle: "💔 生命用完", retryAdvice: "行动前先读懂战场：观察、分析、预测，再回应。", completeTitle: "🏆 策略 1 完成", completeAdvice: "下一场比赛也记住这个习惯。", passedTitle: "关卡通过", nextLabel: "下一关",
    scenarios: [
      { name: "巨人走左路", steps: [
        ["对手花了 5 点圣水，所剩不多。你会怎么做？", ["全力进攻另一路", "等等看他会在后方放什么", "在另一路放自己的坦克"], "等待能免费获得信息。盲目进攻是常见错误。"],
        ["预测：这波推进会从哪一路过河？", ["左路，巨人开始的位置", "右路", "到不了桥头"], "坦克在前、远程输出在后，通常会沿同一路推进。"],
        ["推进来到你的公主塔前。怎么防守？", ["在左塔旁放迷你皮卡", "在右路放骷髅兵", "不出牌"], "迷你皮卡对单体伤害很高。守住正确路线并利用防御塔。"],
        ["你守住了，对手圣水不足。接下来呢？", ["从空路发起反击", "什么也不做", "重复刚才的防守"], "趁对手无法回应，把高效防守转成进攻压力。"],
      ]},
      { name: "快速野猪骑士", steps: [
        ["野猪骑士正冲向你的右塔。怎么回应？", ["在塔旁放骑士", "无视它并进攻", "花 8 点圣水拦截"], "你用 3 点对抗 4 点，还能借助防御塔。"],
        ["野猪骑士又从另一路出现。这说明什么？", ["对手卡牌循环很快", "他没招了", "他在玩重型卡组"], "如果对手很快循环回胜利条件，就记住循环并准备低费防守。"],
        ["对手花了 8 点，你花了 6 点。怎样利用优势？", ["趁他恢复圣水时反击", "全部留着等待", "继续防守，不施加压力"], "两次高效防守建立了优势。趁野猪骑士回来前利用它。"],
      ]},
      { name: "耐心等待的对手", steps: [
        ["15 秒过去了，对手还没出牌，圣水也快满了。这可能代表什么？", ["正在准备大型推进", "他是新手", "他的卡组很弱"], "圣水充足却不出牌，通常可能在准备重型推进。做好准备，别盲目进攻。"],
        ["他同时放下巨人和火枪手。你怎么做？", ["冷静防守并留好应对手段", "不防守直接进攻", "把手牌全部打出"], "他花了 9 点圣水。你已看懂计划，选择高效防守。"],
        ["推进结束后，去哪里寻找机会？", ["对面路线", "同一路线", "不再进攻"], "在对手没有部队和圣水回应的路线施压。"],
      ]},
    ],
  },
  ja: {
    back: "すべての戦略", practice: "戦略 01 · トレーニング", title: "アリーナを読む", heartsRemaining: "残りライフ：{count}", arenaLabel: "2つのレーンと川があるクラッシュ・ロワイヤルのアリーナを上から見た図", phases: ["👀 観察", "🧠 分析", "🔮 予測", "⚔️ 行動"],
    level: "レベル", of: "/", step: "手目", waiting: "相手がプレイ中…アリーナを観察しよう。", tapBoard: "レーンをタップして注目し、部隊をタップして確認します。", time: "時間", waited: "待機", opponent: "相手", you: "自分",
    waitThree: "3秒待つ", nextStep: "次の手", finishLevel: "レベル終了", showResult: "結果を見る", retry: "レベルを再挑戦", replay: "もう一度プレイ", nextLevel: "次のレベル", correct: "正解！", incorrect: "惜しい！",
    guide: "クイックガイド", use: "使う場面", avoid: "避けること", tip: "ヒント", guideSummary: "カードを出す前にアリーナ全体を見よう。",
    guideSteps: [["観察", "カード、レーン、配置を確認する。"], ["分析", "相手の消費エリクサーと狙いを読む。"], ["予測", "次に出すカードを考える。"], ["行動", "効率よく守り、反撃につなげる。"]],
    whenToUse: "試合開始時、自分の戦略を出す前に相手の狙いを知ろう。", commonMistake: "相手のカードが分かる前に急いで攻めること。",
    tips: ["先に自分の戦略を見せず、相手の動きを待とう。", "相手のカードはすべて情報。活用しよう。", "好機を待ってから攻めよう。"],
    retryTitle: "💔 ハート切れ", retryAdvice: "行動する前にアリーナを読む。観察、分析、予測してから答えよう。", completeTitle: "🏆 戦略 1 完了", completeAdvice: "次の対戦でもこの習慣を続けよう。", passedTitle: "レベルクリア", nextLabel: "次へ",
    scenarios: [
      { name: "左レーンのジャイアント", steps: [
        ["相手はエリクサーを5使い、残りわずか。どうする？", ["全力で逆レーンを攻める", "後ろに何を追加するか待つ", "逆側に自分のタンクを出す"], "待てば情報が得られる。考えずに攻めるのはよくある失敗。"],
        ["予測：この攻めはどちらのレーンを進む？", ["ジャイアントが出た左", "右", "橋まで届かない"], "前衛のタンクと後衛の遠距離支援は、同じレーンを進むことが多い。"],
        ["攻めがタワーに到達。どう守る？", ["左タワーのそばにミニP.E.K.K.A", "右レーンにスケルトン", "何も出さない"], "ミニP.E.K.K.Aは単体に大ダメージ。正しいレーンを守り、タワーも活用しよう。"],
        ["守り切り、相手のエリクサーは少ない。次は？", ["空いたレーンから反撃", "何もしない", "同じ防衛を繰り返す"], "相手が返せない間に、効率的な防衛を攻めに変えよう。"],
      ]},
      { name: "高速ホグライダー", steps: [
        ["ホグライダーが右タワーへ向かう。どう対応する？", ["タワーの近くにナイトを置く", "無視して攻める", "止めるためにエリクサーを8使う"], "タワーの援護を使い、4に対して3で守れる。"],
        ["ホグライダーが反対レーンに戻ってきた。何が分かる？", ["相手のサイクルが速い", "相手は手詰まり", "重いデッキを使っている"], "勝ち筋がすぐ戻るならサイクルを覚え、安い防衛を用意しよう。"],
        ["相手は8、自分は6エリクサーを使った。どう活かす？", ["相手が回復する間に反撃", "全部温存して待つ", "攻めずに守り続ける"], "2回の効率的な防衛で有利になった。ホグが戻る前に活用しよう。"],
      ]},
      { name: "待つ相手", steps: [
        ["15秒経っても相手は動かず、エリクサーは満タンに近い。何を意味する？", ["重い攻めを準備中", "初心者", "弱いデッキ"], "エリクサーをためて待つのは大型攻めの合図かも。準備し、無謀に攻めない。"],
        ["相手はゴーレムとマスケット銃士を同時に出した。どうする？", ["落ち着いて守り、対策を残す", "守らず攻める", "手札を全部出す"], "相手は9エリクサーを使った。狙いを読んだので効率的に守ろう。"],
        ["攻めが終わった。どこに隙を探す？", ["反対レーン", "同じレーン", "もう攻めない"], "相手の部隊とエリクサーが足りないレーンに圧力をかけよう。"],
      ]},
    ],
  },
  ko: {
    back: "모든 전략", practice: "전략 01 · 훈련", title: "아레나 읽기", heartsRemaining: "남은 하트 {count}개", arenaLabel: "두 개의 라인과 강이 보이는 클래시 로얄 아레나의 상단 모습", phases: ["👀 관찰", "🧠 분석", "🔮 예측", "⚔️ 행동"],
    level: "레벨", of: "/", step: "단계", waiting: "상대가 플레이 중… 아레나를 살펴보세요.", tapBoard: "라인을 눌러 집중하고 병력을 눌러 살펴보세요.", time: "시간", waited: "대기", opponent: "상대", you: "나",
    waitThree: "3초 기다리기", nextStep: "다음 단계", finishLevel: "레벨 완료", showResult: "결과 보기", retry: "레벨 다시 도전", replay: "다시 플레이", nextLevel: "다음 레벨", correct: "정답!", incorrect: "아쉬워요.",
    guide: "빠른 가이드", use: "사용 시점", avoid: "피하기", tip: "팁", guideSummary: "카드를 내기 전에 아레나 전체를 살펴보세요.",
    guideSteps: [["관찰", "카드, 라인, 배치 위치를 확인하세요."], ["분석", "사용한 엘릭서를 세고 상대의 계획을 파악하세요."], ["예측", "상대의 다음 수를 예상하세요."], ["행동", "효율적으로 방어한 뒤 역공하세요."]],
    whenToUse: "경기 초반에 내 전략을 쓰기 전에 상대의 계획을 파악하세요.", commonMistake: "상대가 어떤 카드를 쓰는지 알기 전에 서둘러 공격하는 것.",
    tips: ["먼저 전략을 드러내지 말고 상대가 보여주게 하세요.", "상대가 낸 모든 카드는 정보입니다. 활용하세요.", "좋은 순간을 기다린 뒤 공격하세요."],
    retryTitle: "💔 하트가 없습니다", retryAdvice: "행동하기 전에 아레나를 읽으세요. 관찰하고 분석하고 예측한 뒤 대응하세요.", completeTitle: "🏆 전략 1 완료", completeAdvice: "다음 경기에서도 이 습관을 이어가세요.", passedTitle: "레벨 통과", nextLabel: "다음",
    scenarios: [
      { name: "왼쪽 라인의 자이언트", steps: [
        ["상대가 엘릭서 5를 썼고 거의 남지 않았습니다. 어떻게 할까요?", ["모든 병력으로 반대 라인 공격", "뒤에 무엇을 추가하는지 기다리기", "반대편에 내 탱커 놓기"], "기다리면 정보를 얻습니다. 무작정 공격하는 것은 흔한 실수입니다."],
        ["예측: 이 공격은 어느 라인으로 다리를 건널까요?", ["자이언트가 나온 왼쪽", "오른쪽", "다리에 도달하지 못함"], "앞의 탱커와 뒤의 원거리 지원은 보통 같은 라인으로 이동합니다."],
        ["공격이 내 타워에 도착했습니다. 어떻게 방어할까요?", ["왼쪽 타워 옆에 미니 P.E.K.K.A", "오른쪽 라인에 해골 병사", "아무것도 내지 않기"], "미니 P.E.K.K.A는 단일 대상에게 큰 피해를 줍니다. 올바른 라인을 막고 타워 지원을 받으세요."],
        ["막아냈고 상대 엘릭서가 부족합니다. 다음은?", ["빈 라인으로 역공", "아무것도 하지 않기", "같은 방어 반복"], "상대가 대응하지 못할 때 효율적인 방어를 압박으로 바꾸세요."],
      ]},
      { name: "빠른 호그 라이더", steps: [
        ["호그 라이더가 오른쪽 타워로 옵니다. 어떻게 대응하나요?", ["타워 옆에 나이트 배치", "무시하고 공격", "막기 위해 엘릭서 8 사용"], "엘릭서 3으로 4를 막고 타워 지원을 활용합니다."],
        ["호그 라이더가 반대 라인으로 다시 옵니다. 무엇을 알 수 있나요?", ["상대의 순환이 빠름", "상대가 할 일이 없음", "무거운 덱 사용"], "승리 조건이 빠르게 돌아오면 순환을 파악하고 저렴한 방어를 준비하세요."],
        ["상대는 8, 나는 6 엘릭서를 썼습니다. 우위를 어떻게 쓰나요?", ["상대가 회복하는 동안 역공", "모두 아끼고 기다리기", "압박 없이 계속 방어"], "효율적인 방어 두 번으로 우위를 만들었습니다. 호그가 돌아오기 전에 활용하세요."],
      ]},
      { name: "기다리는 상대", steps: [
        ["15초 동안 상대가 움직이지 않았고 엘릭서가 거의 가득 찼습니다. 무슨 뜻일까요?", ["강한 공격 준비 중", "초보 플레이어", "약한 덱"], "엘릭서가 가득한 채 기다리는 것은 무거운 공격 신호일 수 있습니다. 준비하고 무작정 공격하지 마세요."],
        ["상대가 자이언트와 머스킷병을 함께 냈습니다. 어떻게 할까요?", ["침착하게 방어하고 대응 수단 보유", "방어 없이 공격", "모든 카드 사용"], "상대가 엘릭서 9를 썼습니다. 계획을 읽었으니 효율적으로 방어하세요."],
        ["공격이 끝났습니다. 어디서 기회를 찾나요?", ["반대 라인", "같은 라인", "더 이상 공격하지 않기"], "상대 병력과 엘릭서가 부족한 라인을 압박하세요."],
      ]},
    ],
  },
};
