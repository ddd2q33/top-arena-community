"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Eye, Search } from "lucide-react";
import { X } from "lucide-react";
import Image from "next/image";

import { CARD_ARTWORK, CARD_CATALOG, CARD_HERO_ARTWORK, CARD_PREVIEWS, CARD_RARITIES, EVOLUTIONS, HEROES, type CardRarity } from "@/lib/card-catalog";
import { useSiteLanguage } from "@/components/site-language-provider";
import type { LanguageKey } from "@/lib/site-language";

type CardFilter = "All cards" | CardRarity | "Evolutions" | "Heroes";
type ArchersForm = "base" | "evolution" | "merge";
type WizardForm = "base" | "evolution" | "hero" | "heroCard";

const RARITY_STYLE: Record<CardRarity, string> = {
  Common: "border-slate-300 bg-slate-100 text-slate-700",
  Rare: "border-blue-300 bg-blue-100 text-blue-800",
  Epic: "border-violet-300 bg-violet-100 text-violet-800",
  Legendary: "border-amber-300 bg-amber-100 text-amber-800",
  Champion: "border-red-300 bg-red-100 text-red-800",
  "Tower Troop": "border-cyan-300 bg-cyan-100 text-cyan-800",
};

const RARITY_TRANSLATION: Record<CardRarity, LanguageKey> = {
  Common: "common", Rare: "rare", Epic: "epic", Legendary: "legendary", Champion: "champion", "Tower Troop": "towerTroop",
};

export function CardBrowser() {
  const { t } = useSiteLanguage();
  const [filter, setFilter] = useState<CardFilter>("All cards");
  const [query, setQuery] = useState("");
  const [previewCard, setPreviewCard] = useState<string | null>(null);
  const [daggerDuchessOpen, setDaggerDuchessOpen] = useState(false);
  const [towerPrincessOpen, setTowerPrincessOpen] = useState(false);
  const [royalChefOpen, setRoyalChefOpen] = useState(false);
  const [bossBanditOpen, setBossBanditOpen] = useState(false);
  const [cannoneerOpen, setCannoneerOpen] = useState(false);
  const [monkOpen, setMonkOpen] = useState(false);
  const [goblinsteinOpen, setGoblinsteinOpen] = useState(false);
  const [skeletonKingOpen, setSkeletonKingOpen] = useState(false);
  const [mightyMinerOpen, setMightyMinerOpen] = useState(false);
  const [littlePrinceOpen, setLittlePrinceOpen] = useState(false);
  const [megaKnightOpen, setMegaKnightOpen] = useState(false);
  const [lavaHoundOpen, setLavaHoundOpen] = useState(false);
  const [spiritEmpressOpen, setSpiritEmpressOpen] = useState(false);
  const [sparkyOpen, setSparkyOpen] = useState(false);
  const [roninOpen, setRoninOpen] = useState(false);
  const [ramRiderOpen, setRamRiderOpen] = useState(false);
  const [graveyardOpen, setGraveyardOpen] = useState(false);
  const [goblinMachineOpen, setGoblinMachineOpen] = useState(false);
  const [phoenixOpen, setPhoenixOpen] = useState(false);
  const [nightWitchOpen, setNightWitchOpen] = useState(false);
  const [motherWitchOpen, setMotherWitchOpen] = useState(false);
  const [magicArcherOpen, setMagicArcherOpen] = useState(false);
  const [lumberjackOpen, setLumberjackOpen] = useState(false);
  const [infernoDragonOpen, setInfernoDragonOpen] = useState(false);
  const [electroWizardOpen, setElectroWizardOpen] = useState(false);
  const [princessOpen, setPrincessOpen] = useState(false);
  const [royalGhostOpen, setRoyalGhostOpen] = useState(false);
  const [archersForm, setArchersForm] = useState<ArchersForm>("base");
  const [wizardForm, setWizardForm] = useState<WizardForm>("base");
  const [electroSpiritOpen, setElectroSpiritOpen] = useState(false);
  const [fireSpiritOpen, setFireSpiritOpen] = useState(false);
  const [iceSpiritOpen, setIceSpiritOpen] = useState(false);
  const [skeletonsOpen, setSkeletonsOpen] = useState(false);
  const [batsOpen, setBatsOpen] = useState(false);
  const [berserkerOpen, setBerserkerOpen] = useState(false);
  const [bomberOpen, setBomberOpen] = useState(false);
  const [giantSnowballOpen, setGiantSnowballOpen] = useState(false);
  const [giantSnowballForm, setGiantSnowballForm] = useState<"base" | "evolution">("base");
  const [goblinsOpen, setGoblinsOpen] = useState(false);
  const [spearGoblinsOpen, setSpearGoblinsOpen] = useState(false);
  const [zapOpen, setZapOpen] = useState(false);
  const [firecrackerOpen, setFirecrackerOpen] = useState(false);
  const [goblinGangOpen, setGoblinGangOpen] = useState(false);
  const [cannonOpen, setCannonOpen] = useState(false);
  const [arrowsOpen, setArrowsOpen] = useState(false);
  const [knightOpen, setKnightOpen] = useState(false);
  const [minionsOpen, setMinionsOpen] = useState(false);
  const [royalDeliveryOpen, setRoyalDeliveryOpen] = useState(false);
  const [skeletonBarrelOpen, setSkeletonBarrelOpen] = useState(false);
  const [skeletonDragonsOpen, setSkeletonDragonsOpen] = useState(false);
  const [teslaOpen, setTeslaOpen] = useState(false);
  const [barbariansOpen, setBarbariansOpen] = useState(false);
  const [minionHordeOpen, setMinionHordeOpen] = useState(false);
  const [rascalsOpen, setRascalsOpen] = useState(false);
  const [eliteBarbariansOpen, setEliteBarbariansOpen] = useState(false);
  const [fireballOpen, setFireballOpen] = useState(false);
  const [royalRecruitsOpen, setRoyalRecruitsOpen] = useState(false);
  const [goldenKnightOpen, setGoldenKnightOpen] = useState(false);
  const [healSpiritOpen, setHealSpiritOpen] = useState(false);
  const [iceGolemOpen, setIceGolemOpen] = useState(false);
  const [suspiciousBushOpen, setSuspiciousBushOpen] = useState(false);
  const [dartGoblinOpen, setDartGoblinOpen] = useState(false);
  const [elixirCollectorOpen, setElixirCollectorOpen] = useState(false);
  const [elixirGolemOpen, setElixirGolemOpen] = useState(false);
  const [furnaceOpen, setFurnaceOpen] = useState(false);
  const [cannonCartOpen, setCannonCartOpen] = useState(false);
  const [giantOpen, setGiantOpen] = useState(false);
  const [infernoTowerOpen, setInfernoTowerOpen] = useState(false);
  const [royalHogsOpen, setRoyalHogsOpen] = useState(false);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [guardsOpen, setGuardsOpen] = useState(false);
  const [skeletonArmyOpen, setSkeletonArmyOpen] = useState(false);
  const [tornadoOpen, setTornadoOpen] = useState(false);
  const [vinesOpen, setVinesOpen] = useState(false);
  const [babyDragonOpen, setBabyDragonOpen] = useState(false);
  const [darkPrinceOpen, setDarkPrinceOpen] = useState(false);
  const [freezeOpen, setFreezeOpen] = useState(false);
  const [goblinDrillOpen, setGoblinDrillOpen] = useState(false);
  const [hunterOpen, setHunterOpen] = useState(false);
  const [poisonOpen, setPoisonOpen] = useState(false);
  const [earthquakeOpen, setEarthquakeOpen] = useState(false);
  const [goblinGiantOpen, setGoblinGiantOpen] = useState(false);
  const [electroGiantOpen, setElectroGiantOpen] = useState(false);
  const [golemOpen, setGolemOpen] = useState(false);
  const [lightningOpen, setLightningOpen] = useState(false);
  const [mirrorOpen, setMirrorOpen] = useState(false);
  const [xBowOpen, setXBowOpen] = useState(false);
  const [pekkaOpen, setPekkaOpen] = useState(false);
  const [mortarOpen, setMortarOpen] = useState(false);
  const electroSpiritCloseRef = useRef<HTMLButtonElement>(null);
  const fireSpiritCloseRef = useRef<HTMLButtonElement>(null);
  const iceSpiritCloseRef = useRef<HTMLButtonElement>(null);
  const skeletonsCloseRef = useRef<HTMLButtonElement>(null);
  const batsCloseRef = useRef<HTMLButtonElement>(null);
  const berserkerCloseRef = useRef<HTMLButtonElement>(null);
  const bomberCloseRef = useRef<HTMLButtonElement>(null);
  const giantSnowballCloseRef = useRef<HTMLButtonElement>(null);
  const goblinsCloseRef = useRef<HTMLButtonElement>(null);
  const spearGoblinsCloseRef = useRef<HTMLButtonElement>(null);
  const zapCloseRef = useRef<HTMLButtonElement>(null);
  const firecrackerCloseRef = useRef<HTMLButtonElement>(null);
  const goblinGangCloseRef = useRef<HTMLButtonElement>(null);
  const cannonCloseRef = useRef<HTMLButtonElement>(null);
  const arrowsCloseRef = useRef<HTMLButtonElement>(null);
  const knightCloseRef = useRef<HTMLButtonElement>(null);
  const minionsCloseRef = useRef<HTMLButtonElement>(null);
  const royalDeliveryCloseRef = useRef<HTMLButtonElement>(null);
  const skeletonBarrelCloseRef = useRef<HTMLButtonElement>(null);
  const skeletonDragonsCloseRef = useRef<HTMLButtonElement>(null);
  const teslaCloseRef = useRef<HTMLButtonElement>(null);
  const barbariansCloseRef = useRef<HTMLButtonElement>(null);
  const minionHordeCloseRef = useRef<HTMLButtonElement>(null);
  const rascalsCloseRef = useRef<HTMLButtonElement>(null);
  const eliteBarbariansCloseRef = useRef<HTMLButtonElement>(null);
  const fireballCloseRef = useRef<HTMLButtonElement>(null);
  const royalRecruitsCloseRef = useRef<HTMLButtonElement>(null);
  const goldenKnightCloseRef = useRef<HTMLButtonElement>(null);
  const healSpiritCloseRef = useRef<HTMLButtonElement>(null);
  const iceGolemCloseRef = useRef<HTMLButtonElement>(null);
  const suspiciousBushCloseRef = useRef<HTMLButtonElement>(null);
  const dartGoblinCloseRef = useRef<HTMLButtonElement>(null);
  const elixirCollectorCloseRef = useRef<HTMLButtonElement>(null);
  const elixirGolemCloseRef = useRef<HTMLButtonElement>(null);
  const furnaceCloseRef = useRef<HTMLButtonElement>(null);
  const cannonCartCloseRef = useRef<HTMLButtonElement>(null);
  const giantCloseRef = useRef<HTMLButtonElement>(null);
  const infernoTowerCloseRef = useRef<HTMLButtonElement>(null);
  const royalHogsCloseRef = useRef<HTMLButtonElement>(null);
  const wizardCloseRef = useRef<HTMLButtonElement>(null);
  const guardsCloseRef = useRef<HTMLButtonElement>(null);
  const skeletonArmyCloseRef = useRef<HTMLButtonElement>(null);
  const tornadoCloseRef = useRef<HTMLButtonElement>(null);
  const vinesCloseRef = useRef<HTMLButtonElement>(null);
  const babyDragonCloseRef = useRef<HTMLButtonElement>(null);
  const darkPrinceCloseRef = useRef<HTMLButtonElement>(null);
  const freezeCloseRef = useRef<HTMLButtonElement>(null);
  const goblinDrillCloseRef = useRef<HTMLButtonElement>(null);
  const hunterCloseRef = useRef<HTMLButtonElement>(null);
  const poisonCloseRef = useRef<HTMLButtonElement>(null);
  const earthquakeCloseRef = useRef<HTMLButtonElement>(null);
  const goblinGiantCloseRef = useRef<HTMLButtonElement>(null);
  const electroGiantCloseRef = useRef<HTMLButtonElement>(null);
  const golemCloseRef = useRef<HTMLButtonElement>(null);
  const lightningCloseRef = useRef<HTMLButtonElement>(null);
  const mirrorCloseRef = useRef<HTMLButtonElement>(null);
  const xBowCloseRef = useRef<HTMLButtonElement>(null);
  const pekkaCloseRef = useRef<HTMLButtonElement>(null);
  const mortarCloseRef = useRef<HTMLButtonElement>(null);
  const daggerDuchessCloseRef = useRef<HTMLButtonElement>(null);
  const towerPrincessCloseRef = useRef<HTMLButtonElement>(null);
  const royalChefCloseRef = useRef<HTMLButtonElement>(null);
  const bossBanditCloseRef = useRef<HTMLButtonElement>(null);
  const cannoneerCloseRef = useRef<HTMLButtonElement>(null);
  const monkCloseRef = useRef<HTMLButtonElement>(null);
  const goblinsteinCloseRef = useRef<HTMLButtonElement>(null);
  const skeletonKingCloseRef = useRef<HTMLButtonElement>(null);
  const mightyMinerCloseRef = useRef<HTMLButtonElement>(null);
  const littlePrinceCloseRef = useRef<HTMLButtonElement>(null);
  const megaKnightCloseRef = useRef<HTMLButtonElement>(null);
  const lavaHoundCloseRef = useRef<HTMLButtonElement>(null);
  const spiritEmpressCloseRef = useRef<HTMLButtonElement>(null);
  const sparkyCloseRef = useRef<HTMLButtonElement>(null);
  const roninCloseRef = useRef<HTMLButtonElement>(null);
  const ramRiderCloseRef = useRef<HTMLButtonElement>(null);
  const graveyardCloseRef = useRef<HTMLButtonElement>(null);
  const goblinMachineCloseRef = useRef<HTMLButtonElement>(null);
  const phoenixCloseRef = useRef<HTMLButtonElement>(null);
  const nightWitchCloseRef = useRef<HTMLButtonElement>(null);
  const motherWitchCloseRef = useRef<HTMLButtonElement>(null);
  const magicArcherCloseRef = useRef<HTMLButtonElement>(null);
  const lumberjackCloseRef = useRef<HTMLButtonElement>(null);
  const infernoDragonCloseRef = useRef<HTMLButtonElement>(null);
  const electroWizardCloseRef = useRef<HTMLButtonElement>(null);
  const princessCloseRef = useRef<HTMLButtonElement>(null);
  const royalGhostCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!daggerDuchessOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDaggerDuchessOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    daggerDuchessCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [daggerDuchessOpen]);

  useEffect(() => {
    if (!towerPrincessOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTowerPrincessOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    towerPrincessCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [towerPrincessOpen]);

  useEffect(() => {
    if (!royalChefOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRoyalChefOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    royalChefCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [royalChefOpen]);

  useEffect(() => {
    if (!bossBanditOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBossBanditOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    bossBanditCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [bossBanditOpen]);

  useEffect(() => {
    if (!cannoneerOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCannoneerOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    cannoneerCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [cannoneerOpen]);

  useEffect(() => {
    if (!monkOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMonkOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    monkCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [monkOpen]);

  useEffect(() => {
    if (!goblinsteinOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGoblinsteinOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    goblinsteinCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [goblinsteinOpen]);

  useEffect(() => {
    if (!skeletonKingOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSkeletonKingOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    skeletonKingCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [skeletonKingOpen]);

  useEffect(() => {
    if (!mightyMinerOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMightyMinerOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    mightyMinerCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [mightyMinerOpen]);

  useEffect(() => {
    if (!littlePrinceOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLittlePrinceOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    littlePrinceCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [littlePrinceOpen]);

  useEffect(() => {
    if (!megaKnightOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMegaKnightOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    megaKnightCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [megaKnightOpen]);

  useEffect(() => {
    if (!lavaHoundOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLavaHoundOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    lavaHoundCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [lavaHoundOpen]);

  useEffect(() => {
    if (!spiritEmpressOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSpiritEmpressOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    spiritEmpressCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [spiritEmpressOpen]);

  useEffect(() => {
    if (!sparkyOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSparkyOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    sparkyCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [sparkyOpen]);

  useEffect(() => {
    if (!roninOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRoninOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    roninCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [roninOpen]);

  useEffect(() => {
    if (!ramRiderOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRamRiderOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    ramRiderCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [ramRiderOpen]);

  useEffect(() => {
    if (!graveyardOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGraveyardOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    graveyardCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [graveyardOpen]);

  useEffect(() => {
    if (!goblinMachineOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGoblinMachineOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    goblinMachineCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [goblinMachineOpen]);

  useEffect(() => {
    if (!phoenixOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhoenixOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    phoenixCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [phoenixOpen]);

  useEffect(() => {
    if (!nightWitchOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNightWitchOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    nightWitchCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [nightWitchOpen]);

  useEffect(() => {
    if (!motherWitchOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMotherWitchOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    motherWitchCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [motherWitchOpen]);

  useEffect(() => {
    if (!magicArcherOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMagicArcherOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    magicArcherCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [magicArcherOpen]);

  useEffect(() => {
    if (!lumberjackOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLumberjackOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    lumberjackCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [lumberjackOpen]);

  useEffect(() => {
    if (!infernoDragonOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setInfernoDragonOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    infernoDragonCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [infernoDragonOpen]);

  useEffect(() => {
    if (!electroWizardOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setElectroWizardOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    electroWizardCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [electroWizardOpen]);

  useEffect(() => {
    if (!princessOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPrincessOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    princessCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [princessOpen]);

  useEffect(() => {
    if (!royalGhostOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRoyalGhostOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    royalGhostCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [royalGhostOpen]);

  useEffect(() => {
    if (!electroSpiritOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setElectroSpiritOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    electroSpiritCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [electroSpiritOpen]);

  useEffect(() => {
    if (!fireSpiritOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFireSpiritOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    fireSpiritCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [fireSpiritOpen]);

  useEffect(() => {
    if (!iceSpiritOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIceSpiritOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    iceSpiritCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [iceSpiritOpen]);

  useEffect(() => {
    if (!skeletonsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSkeletonsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    skeletonsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [skeletonsOpen]);

  useEffect(() => {
    if (!batsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBatsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    batsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [batsOpen]);

  useEffect(() => {
    if (!berserkerOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBerserkerOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    berserkerCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [berserkerOpen]);

  useEffect(() => {
    if (!bomberOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBomberOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    bomberCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [bomberOpen]);

  useEffect(() => {
    if (!giantSnowballOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGiantSnowballOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    giantSnowballCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [giantSnowballOpen]);

  useEffect(() => {
    if (!goblinsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGoblinsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    goblinsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [goblinsOpen]);

  useEffect(() => {
    if (!spearGoblinsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSpearGoblinsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    spearGoblinsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [spearGoblinsOpen]);

  useEffect(() => {
    if (!zapOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZapOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    zapCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [zapOpen]);

  useEffect(() => {
    if (!firecrackerOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFirecrackerOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    firecrackerCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [firecrackerOpen]);

  useEffect(() => {
    if (!goblinGangOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGoblinGangOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    goblinGangCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [goblinGangOpen]);

  useEffect(() => {
    if (!cannonOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCannonOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    cannonCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [cannonOpen]);

  useEffect(() => {
    if (!arrowsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setArrowsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    arrowsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [arrowsOpen]);

  useEffect(() => {
    if (!knightOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setKnightOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    knightCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [knightOpen]);

  useEffect(() => {
    if (!minionsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMinionsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    minionsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [minionsOpen]);

  useEffect(() => {
    if (!royalDeliveryOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRoyalDeliveryOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    royalDeliveryCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [royalDeliveryOpen]);

  useEffect(() => {
    if (!mortarOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMortarOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    mortarCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [mortarOpen]);

  useEffect(() => {
    if (!skeletonBarrelOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSkeletonBarrelOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    skeletonBarrelCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [skeletonBarrelOpen]);

  useEffect(() => {
    if (!skeletonDragonsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSkeletonDragonsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    skeletonDragonsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [skeletonDragonsOpen]);

  useEffect(() => {
    if (!teslaOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTeslaOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    teslaCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [teslaOpen]);

  useEffect(() => {
    if (!barbariansOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBarbariansOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    barbariansCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [barbariansOpen]);

  useEffect(() => {
    if (!minionHordeOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMinionHordeOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    minionHordeCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [minionHordeOpen]);

  useEffect(() => {
    if (!rascalsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRascalsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    rascalsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [rascalsOpen]);

  useEffect(() => {
    if (!eliteBarbariansOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setEliteBarbariansOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    eliteBarbariansCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [eliteBarbariansOpen]);

  useEffect(() => {
    if (!fireballOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFireballOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    fireballCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [fireballOpen]);

  useEffect(() => {
    if (!royalRecruitsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRoyalRecruitsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    royalRecruitsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [royalRecruitsOpen]);

  useEffect(() => {
    if (!goldenKnightOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGoldenKnightOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    goldenKnightCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [goldenKnightOpen]);

  useEffect(() => {
    if (!healSpiritOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setHealSpiritOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    healSpiritCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [healSpiritOpen]);

  useEffect(() => {
    if (!iceGolemOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIceGolemOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    iceGolemCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [iceGolemOpen]);

  useEffect(() => {
    if (!suspiciousBushOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSuspiciousBushOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    suspiciousBushCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [suspiciousBushOpen]);

  useEffect(() => {
    if (!dartGoblinOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDartGoblinOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    dartGoblinCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [dartGoblinOpen]);

  useEffect(() => {
    if (!elixirCollectorOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setElixirCollectorOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    elixirCollectorCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [elixirCollectorOpen]);

  useEffect(() => {
    if (!elixirGolemOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setElixirGolemOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    elixirGolemCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [elixirGolemOpen]);

  useEffect(() => {
    if (!furnaceOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFurnaceOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    furnaceCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [furnaceOpen]);

  useEffect(() => {
    if (!cannonCartOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCannonCartOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    cannonCartCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [cannonCartOpen]);

  useEffect(() => {
    if (!giantOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGiantOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    giantCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [giantOpen]);

  useEffect(() => {
    if (!infernoTowerOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setInfernoTowerOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    infernoTowerCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [infernoTowerOpen]);

  useEffect(() => {
    if (!royalHogsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRoyalHogsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    royalHogsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [royalHogsOpen]);

  useEffect(() => {
    if (!wizardOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setWizardOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    wizardCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [wizardOpen]);

  useEffect(() => {
    if (!guardsOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGuardsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    guardsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [guardsOpen]);

  useEffect(() => {
    if (!skeletonArmyOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSkeletonArmyOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    skeletonArmyCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [skeletonArmyOpen]);

  useEffect(() => {
    if (!tornadoOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTornadoOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    tornadoCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [tornadoOpen]);

  useEffect(() => {
    if (!vinesOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVinesOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    vinesCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [vinesOpen]);

  useEffect(() => {
    if (!babyDragonOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBabyDragonOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    babyDragonCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [babyDragonOpen]);

  useEffect(() => {
    if (!darkPrinceOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDarkPrinceOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    darkPrinceCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [darkPrinceOpen]);

  useEffect(() => {
    if (!freezeOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFreezeOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    freezeCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [freezeOpen]);

  useEffect(() => {
    if (!goblinDrillOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGoblinDrillOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    goblinDrillCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [goblinDrillOpen]);

  useEffect(() => {
    if (!hunterOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setHunterOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    hunterCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [hunterOpen]);

  useEffect(() => {
    if (!poisonOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPoisonOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    poisonCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [poisonOpen]);

  useEffect(() => {
    if (!earthquakeOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setEarthquakeOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    earthquakeCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [earthquakeOpen]);

  useEffect(() => {
    if (!goblinGiantOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGoblinGiantOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    goblinGiantCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [goblinGiantOpen]);

  useEffect(() => {
    if (!electroGiantOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setElectroGiantOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    electroGiantCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [electroGiantOpen]);

  useEffect(() => {
    if (!golemOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGolemOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    golemCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [golemOpen]);

  useEffect(() => {
    if (!lightningOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightningOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    lightningCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [lightningOpen]);

  useEffect(() => {
    if (!mirrorOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMirrorOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    mirrorCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [mirrorOpen]);

  useEffect(() => {
    if (!xBowOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setXBowOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    xBowCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [xBowOpen]);

  useEffect(() => {
    if (!pekkaOpen) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPekkaOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    pekkaCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [pekkaOpen]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return CARD_CATALOG.filter((card) => {
      let matchesFilter = filter === "All cards";
      if (filter === "Evolutions") matchesFilter = EVOLUTIONS.includes(card.name);
      else if (filter === "Heroes") matchesFilter = HEROES.includes(card.name);
      else if (filter !== "All cards") matchesFilter = card.rarity === filter;
      return matchesFilter && (!needle || card.name.toLowerCase().includes(needle));
    });
  }, [filter, query]);

  const variantResults = useMemo(() => {
    if (filter !== "Evolutions" && filter !== "Heroes") return [];
    const names = filter === "Evolutions" ? EVOLUTIONS : HEROES;
    const needle = query.trim().toLowerCase();
    return names.filter((name) => !needle || name.toLowerCase().includes(needle));
  }, [filter, query]);

  const count = filter === "Evolutions" || filter === "Heroes" ? variantResults.length : results.length;
  const filters: CardFilter[] = ["All cards", ...CARD_RARITIES, "Evolutions", "Heroes"];
  const hasActiveFilters = filter !== "All cards" || query.trim() !== "";
  const filterLabel = (value: CardFilter) => {
    if (value === "All cards") return t("allCards");
    if (value === "Evolutions") return t("evolutions");
    if (value === "Heroes") return t("heroes");
    return t(RARITY_TRANSLATION[value]);
  };
  const electroSpiritStats: [LanguageKey, string][] = [
    ["hitpoints", "215"], ["damage", "99"], ["stunDuration", "0.5 sec"], ["movementSpeed", t("veryFast")],
    ["range", "2.5 tiles"], ["chainRange", "3 tiles"], ["targets", t("airAndGround")], ["maximumChainTargets", "9"],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-8 lg:items-start">
      <aside className="cr-card h-fit border-2 border-navy/10 bg-white p-5 lg:sticky lg:top-28" aria-labelledby="card-filters-heading">
        <div className="mb-4">
          <h2 id="card-filters-heading" className="mb-1 font-display text-2xl text-navy">{t("categories")}</h2>
          <p className="mb-0 text-sm font-semibold text-muted-foreground">{t("filterByRarity")}</p>
        </div>
        <div className="space-y-2" role="group" aria-labelledby="card-filters-heading">
          {filters.map((option) => {
            const active = filter === option;
            const optionCount = option === "All cards" ? CARD_CATALOG.length : option === "Evolutions" ? EVOLUTIONS.length : option === "Heroes" ? HEROES.length : CARD_CATALOG.filter((card) => card.rarity === option).length;
            return (
              <button key={option} type="button" aria-pressed={active} onClick={() => setFilter(option)} className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-2.5 text-left font-extrabold transition-colors ${active ? "border-navy bg-navy text-gold" : "border-navy/10 bg-cream text-navy hover:border-navy"}`}>
                <span>{filterLabel(option)}</span>
                <span className={`min-w-8 rounded-full px-2 py-0.5 text-center text-xs ${active ? "bg-white/15 text-gold" : "bg-navy/5 text-navy/65"}`}>{optionCount}</span>
              </button>
            );
          })}
        </div>
        {hasActiveFilters && <button type="button" onClick={() => { setFilter("All cards"); setQuery(""); }} className="mt-5 font-extrabold text-navy underline decoration-2 underline-offset-4">{t("clearFilters")}</button>}
      </aside>

      <section className="min-w-0" aria-label="Card results">
        <div className="cr-card mb-5 border-2 border-navy/10 bg-white p-5 sm:p-6">
          <label htmlFor="card-search" className="mb-2 block font-extrabold text-navy">{t("searchCards")}</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-navy/55" aria-hidden="true" />
            <input id="card-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("searchPlaceholder")} className="cr-input w-full pl-12" />
          </div>
        </div>

        <p className="mb-5 font-bold text-muted-foreground" aria-live="polite">{t("showing")} {count} {filterLabel(filter).toLowerCase()}</p>
      {count === 0 ? (
        <div className="cr-card text-center"><p className="mb-1 font-display text-2xl text-navy">{t("noCardsFound")}</p><p className="mb-0 font-semibold text-muted-foreground">{t("tryAnotherCategory")}</p></div>
      ) : (
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-2 lg:gap-5 2xl:grid-cols-3">
          {(filter === "Evolutions" || filter === "Heroes" ? variantResults.map((name) => ({ name, rarity: CARD_CATALOG.find((card) => card.name === name)?.rarity ?? "Common" as CardRarity })) : results).map((card) => {
            const isEvolution = EVOLUTIONS.includes(card.name);
            const isHero = HEROES.includes(card.name);

            if (card.name === "Inferno Dragon") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setInfernoDragonOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/inferno-dragon.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Inferno Dragon</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Electro Wizard") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setElectroWizardOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/electro-wizard.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Electro Wizard</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Royal Ghost") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setRoyalGhostOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/royal-ghost.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Royal Ghost</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Princess") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setPrincessOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/princess.webp" width={218} height={262} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Princess</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Lumberjack") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setLumberjackOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/lumberjack.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Lumberjack</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Magic Archer") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setMagicArcherOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/magic-archer.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Magic Archer</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Mother Witch") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setMotherWitchOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/mother-witch.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Mother Witch</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Night Witch") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setNightWitchOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/night-witch.webp" width={302} height={363} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Night Witch</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Phoenix") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setPhoenixOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/phoenix.webp" width={358} height={400} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Phoenix</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Goblin Machine") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setGoblinMachineOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/goblin-machine.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Goblin Machine</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Graveyard") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setGraveyardOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/graveyard.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Graveyard</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Ronin") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setRoninOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/ronin.webp" width={459} height={625} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Ronin</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Ram Rider") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setRamRiderOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/ram-rider.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Ram Rider</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Sparky") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSparkyOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/sparky.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Sparky</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Spirit Empress") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSpiritEmpressOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/spirit-empress.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Spirit Empress</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Lava Hound") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setLavaHoundOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/lava-hound.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Lava Hound</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Mega Knight") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setMegaKnightOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/mega-knight.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Mega Knight</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Little Prince") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setLittlePrinceOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/little-prince.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Little Prince</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Mighty Miner") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setMightyMinerOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/mighty-miner.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Mighty Miner</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Skeleton King") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSkeletonKingOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/skeleton-king.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Skeleton King</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Goblinstein") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setGoblinsteinOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/goblinstein.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Goblinstein</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Monk") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setMonkOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/monk.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Monk</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Cannoneer") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setCannoneerOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/cannoneer.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Cannoneer</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Boss Bandit") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setBossBanditOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/boss-bandit.webp" width={150} height={180} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Boss Bandit</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Royal Chef") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setRoyalChefOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/royal-chef.webp" width={486} height={687} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Royal Chef</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Tower Princess") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setTowerPrincessOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/tower-princess.webp" width={481} height={681} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Tower Princess</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Dagger Duchess") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setDaggerDuchessOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/dagger-duchess.webp" width={320} height={408} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Dagger Duchess</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Electro Spirit") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setElectroSpiritOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/electro-spirit.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Electro Spirit</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Fire Spirit") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setFireSpiritOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/fire-spirit.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Fire Spirit</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Ice Spirit") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setIceSpiritOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/ice-spirit.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Ice Spirit</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Skeletons") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSkeletonsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/skeletons.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Skeletons</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Bats") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setBatsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/bats.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Bats</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Berserker") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setBerserkerOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/berserker.webp" width={302} height={363} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Berserker</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Bomber") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setBomberOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/bomber.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Bomber</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Giant Snowball") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <div className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <button type="button" onClick={() => setGiantSnowballOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                      <Image src={giantSnowballForm === "evolution" ? "/cards/giant-snowball-evolution.webp" : "/cards/giant-snowball.webp"} width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-extrabold leading-tight text-navy">Giant Snowball</span>
                        {giantSnowballForm === "evolution" && <span className="mt-1 block text-[10px] font-black uppercase tracking-wide text-violet-700">Evolution form</span>}
                        <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                      </span>
                    </button>
                  </div>
                  {giantSnowballForm === "evolution" && (
                    <span className="mt-2 flex items-center gap-1">
                      <button
                        type="button"
                        title="Show Giant Snowball base form"
                        aria-label="Show Giant Snowball base form"
                        aria-pressed={false}
                        onClick={() => setGiantSnowballForm("base")}
                        className="grid size-7 place-items-center rounded-lg border-2 bg-white transition-transform hover:scale-110 border-navy/15"
                      >
                        <Image src="/cards/evolution-symbol.webp" width={28} height={28} alt="" className="size-5 object-contain" />
                      </button>
                    </span>
                  )}
                </li>
              );
            }

            if (card.name === "Goblins") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setGoblinsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/goblins.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Goblins</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Spear Goblins") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSpearGoblinsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/spear-goblins.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Spear Goblins</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Zap") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setZapOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/zap.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Zap</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Firecracker") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setFirecrackerOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/firecracker.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Firecracker</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Goblin Gang") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setGoblinGangOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/goblin-gang.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Goblin Gang</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Cannon") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setCannonOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/cannon.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Cannon</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Arrows") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setArrowsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/arrows.png" width={255} height={320} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Arrows</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Knight") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setKnightOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/knight.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Knight</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Minions") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setMinionsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/minions.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Minions</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Royal Delivery") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setRoyalDeliveryOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/royal-delivery.webp" width={280} height={306} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Royal Delivery</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Mortar") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setMortarOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/mortar.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Mortar</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Skeleton Dragons") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSkeletonDragonsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/skeleton-dragons-card.png" width={320} height={408} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Skeleton Dragons</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Tesla") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setTeslaOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/tesla-card.png" width={320} height={408} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Tesla</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Barbarians") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setBarbariansOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/barbarians-card.png" width={320} height={408} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Barbarians</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Minion Horde") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setMinionHordeOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/minion-horde-card.png" width={320} height={408} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Minion Horde</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Rascals") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setRascalsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/rascals-card.png" width={320} height={408} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Rascals</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Elite Barbarians") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setEliteBarbariansOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/elite-barbarians-card.png" width={320} height={408} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Elite Barbarians</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Fireball") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setFireballOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/fireball-card.png" width={320} height={408} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Fireball</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Royal Recruits") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setRoyalRecruitsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/royal-recruits.webp" width={277} height={329} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Royal Recruits</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Golden Knight") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setGoldenKnightOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/golden-knight.webp" width={460} height={567} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Golden Knight</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Heal Spirit") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setHealSpiritOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/heal-spirit.webp" width={230} height={280} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Heal Spirit</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Ice Golem") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setIceGolemOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/ice-golem.webp" width={302} height={363} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Ice Golem</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Suspicious Bush") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSuspiciousBushOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/suspicious-bush.webp" width={302} height={363} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Suspicious Bush</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Dart Goblin") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setDartGoblinOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/dart-goblin.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Dart Goblin</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Elixir Collector") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setElixirCollectorOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/elixir-collector.webp" width={302} height={363} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Elixir Collector</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Elixir Golem") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setElixirGolemOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/elixir-golem.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Elixir Golem</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Furnace") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setFurnaceOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/furnace.webp" width={500} height={600} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Furnace</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Cannon Cart") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setCannonCartOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/cannon-cart.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Cannon Cart</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Giant") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setGiantOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/giant.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Giant</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Inferno Tower") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setInfernoTowerOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/inferno-tower.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Inferno Tower</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Royal Hogs") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setRoyalHogsOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/royal-hogs.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Royal Hogs</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Wizard") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setWizardOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/wizard.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Wizard</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            {
              const epicBranch = ({
                "Guards": [setGuardsOpen, "guards.webp", 277, 330],
                "Skeleton Army": [setSkeletonArmyOpen, "skeleton-army.webp", 277, 330],
                "Tornado": [setTornadoOpen, "tornado.webp", 277, 330],
                "Vines": [setVinesOpen, "vines.webp", 302, 363],
                "Baby Dragon": [setBabyDragonOpen, "baby-dragon.webp", 277, 330],
                "Dark Prince": [setDarkPrinceOpen, "dark-prince.webp", 277, 330],
                "Freeze": [setFreezeOpen, "freeze.webp", 277, 330],
                "Goblin Drill": [setGoblinDrillOpen, "goblin-drill.webp", 277, 330],
                "Hunter": [setHunterOpen, "hunter.webp", 277, 329],
                "Poison": [setPoisonOpen, "poison.webp", 277, 330],
                "Goblin Giant": [setGoblinGiantOpen, "goblin-giant.webp", 277, 330],
                "Electro Giant": [setElectroGiantOpen, "electro-giant.webp", 299, 359],
                "Golem": [setGolemOpen, "golem.webp", 277, 330],
                "Lightning": [setLightningOpen, "lightning.webp", 277, 330],
                "Mirror": [setMirrorOpen, "mirror.webp", 302, 363],
                "X-Bow": [setXBowOpen, "x-bow.webp", 277, 330],
                "P.E.K.K.A": [setPekkaOpen, "pekka.webp", 277, 330],
              } as Record<string, [(open: boolean) => void, string, number, number]>)[card.name];
              if (epicBranch) {
                const [open, file, width, height] = epicBranch;
                return (
                  <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                    <button type="button" onClick={() => open(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                      <Image src={`/cards/${file}`} width={width} height={height} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-extrabold leading-tight text-navy">{card.name}</span>
                        <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                      </span>
                    </button>
                  </li>
                );
              }
            }

            if (card.name === "Earthquake") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setEarthquakeOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/earthquake-card.png" width={320} height={408} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Earthquake</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            if (card.name === "Skeleton Barrel") {
              return (
                <li key={`${filter}-${card.name}`} className="cr-card min-h-28 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 lg:p-5">
                  <button type="button" onClick={() => setSkeletonBarrelOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 text-left sm:gap-4">
                    <Image src="/cards/skeleton-barrel.webp" width={277} height={330} alt="" className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-tight text-navy">Skeleton Barrel</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                    </span>
                  </button>
                </li>
              );
            }

            return (
              <li key={`${filter}-${card.name}`} className="cr-card flex min-h-28 items-center gap-3 border-2 border-navy/10 bg-white p-4 shadow-[0_4px_0_rgba(11,37,69,0.1)] sm:min-h-32 sm:gap-4 lg:p-5">
                <div className="flex w-full items-center gap-3 sm:gap-4">
                {card.name === "Wizard" ? (
                  <span className="flex shrink-0 flex-col items-center gap-1.5">
                    <Image src={wizardForm === "evolution" ? "/cards/wizard-evolution.webp" : wizardForm === "hero" ? "/cards/wizard-hero.webp" : wizardForm === "heroCard" ? "/cards/wizard-hero-card.webp" : "/cards/wizard.webp"} width={320} height={408} alt="" className="h-14 w-12 rounded-xl border-2 border-navy/10 object-cover sm:h-16 sm:w-14" />
                    <span className="flex items-center gap-1" aria-label="Wizard forms">
                      <button type="button" title="Show Wizard base form" aria-label="Show Wizard base form" aria-pressed={wizardForm === "base"} onClick={() => setWizardForm("base")} className={`rounded-md border px-1 text-[9px] font-black ${wizardForm === "base" ? "border-navy bg-navy text-white" : "border-navy/15 bg-white text-navy"}`}>Base</button>
                      <button type="button" title="Show Wizard Evolution" aria-label="Show Wizard Evolution" aria-pressed={wizardForm === "evolution"} onClick={() => setWizardForm("evolution")} className={`rounded-md border px-1 text-[9px] font-black ${wizardForm === "evolution" ? "border-violet-700 bg-violet-700 text-white" : "border-navy/15 bg-white text-navy"}`}>Evo</button>
                      <button type="button" title="Show Wizard Hero" aria-label="Show Wizard Hero" aria-pressed={wizardForm === "hero"} onClick={() => setWizardForm("hero")} className={`rounded-md border px-1 text-[9px] font-black ${wizardForm === "hero" ? "border-amber-500 bg-amber-500 text-navy" : "border-navy/15 bg-white text-navy"}`}>Hero</button>
                      <button type="button" title="Show Wizard Hero card" aria-label="Show Wizard Hero card" aria-pressed={wizardForm === "heroCard"} onClick={() => setWizardForm("heroCard")} className={`rounded-md border px-1 text-[9px] font-black ${wizardForm === "heroCard" ? "border-amber-500 bg-amber-500 text-navy" : "border-navy/15 bg-white text-navy"}`}>Card</button>
                    </span>
                  </span>
                ) : (CARD_HERO_ARTWORK[card.name] && (filter === "Heroes" || card.name === "Archer Queen" || card.name === "Monk")) || CARD_ARTWORK[card.name] ? (
                  <Image src={CARD_HERO_ARTWORK[card.name] && (filter === "Heroes" || card.name === "Archer Queen" || card.name === "Monk") ? CARD_HERO_ARTWORK[card.name] : CARD_ARTWORK[card.name]} width={280} height={306} alt={`${card.name} card artwork`} className="h-14 w-12 shrink-0 object-contain sm:h-16 sm:w-14" />
                ) : card.name === "Archers" ? (
                  <span className="flex shrink-0 flex-col items-center gap-1.5">
                    <Image
                      src={archersForm === "evolution" ? "/cards/archers-evolution.webp" : archersForm === "merge" ? "/cards/archers-merge-tactics.webp" : "/cards/archers.webp"}
                      width={460}
                      height={568}
                      alt=""
                      className="h-14 w-12 rounded-xl border-2 border-navy/10 object-cover sm:h-16 sm:w-14"
                    />
                    <span className="flex items-center gap-1" aria-label="Archers transformations">
                      <button
                        type="button"
                        title="Show Archers Evolution"
                        aria-label="Show Archers Evolution"
                        aria-pressed={archersForm === "evolution"}
                        onClick={() => setArchersForm(archersForm === "evolution" ? "base" : "evolution")}
                        className={`grid size-7 place-items-center rounded-lg border-2 bg-white transition-transform hover:scale-110 ${archersForm === "evolution" ? "border-violet-700 shadow-[0_0_0_2px_rgba(109,40,217,0.2)]" : "border-navy/15"}`}
                      >
                        <Image src="/cards/evolution-symbol.webp" width={28} height={28} alt="" className="size-5 object-contain" />
                      </button>
                      <button
                        type="button"
                        title="Show Archers Merge Tactics form"
                        aria-label="Show Archers Merge Tactics form"
                        aria-pressed={archersForm === "merge"}
                        onClick={() => setArchersForm(archersForm === "merge" ? "base" : "merge")}
                        className={`grid size-7 place-items-center rounded-lg border-2 bg-white transition-transform hover:scale-110 ${archersForm === "merge" ? "border-amber-500 shadow-[0_0_0_2px_rgba(245,158,11,0.22)]" : "border-navy/15"}`}
                      >
                        <Image src="/cards/mergestaticstart.webp" width={28} height={28} alt="" className="size-5 object-contain" />
                      </button>
                    </span>
                  </span>
                ) : (
                  <span aria-hidden="true" className={`grid size-12 shrink-0 place-items-center rounded-xl border-2 font-display text-xl sm:size-14 sm:text-2xl ${RARITY_STYLE[card.rarity]}`}>{card.name.split(/\s+/).map((word) => word[0]).join("").slice(0, 2)}</span>
                )}
                <span className="min-w-0">
                  <span className="block break-words font-extrabold leading-tight text-navy">{card.name}</span>
                  {card.name === "Archers" && archersForm !== "base" && <span className="mt-1 block text-[10px] font-black uppercase tracking-wide text-violet-700">{archersForm === "evolution" ? "Evolution form" : "Merge Tactics form"}</span>}
                  <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${RARITY_STYLE[card.rarity]}`}>{t(RARITY_TRANSLATION[card.rarity])}</span>
                  {CARD_PREVIEWS[card.name] && <button type="button" onClick={() => setPreviewCard(card.name)} aria-label={`Open gameplay preview for ${card.name}`} title={`Open gameplay preview for ${card.name}`} className="mt-2 grid size-8 place-items-center rounded-lg border border-navy/15 text-[#1d6fb8] hover:bg-cream"><Eye className="size-4" aria-hidden="true" /></button>}
                  {(isEvolution || isHero) && filter !== "Evolutions" && filter !== "Heroes" && <span className="mt-2 flex flex-wrap gap-1">{isEvolution && <span className="rounded-full bg-violet-700 px-2 py-0.5 text-[10px] font-black uppercase text-white">Evo</span>}{isHero && <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-black uppercase text-navy">Hero</span>}</span>}
                  {(filter === "Evolutions" || filter === "Heroes") && <span className="mt-2 block text-[10px] font-black uppercase tracking-wide text-navy/55">{filter.slice(0, -1)} form</span>}
                </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {electroSpiritOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="electro-spirit-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setElectroSpiritOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={electroSpiritCloseRef} type="button" onClick={() => setElectroSpiritOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/electro-spirit-preview.webp" width={624} height={405} alt="Electro Spirit jumping into a battle and chaining an electric attack" className="aspect-[624/405] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-blue-300 bg-blue-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-blue-800">{t("common")} · {t("troop")} · 1 {t("elixir")}</span>
                <h2 id="electro-spirit-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Electro Spirit</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("electroSpiritDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {electroSpiritStats.map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/electro-spirit" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {fireSpiritOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="fire-spirit-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setFireSpiritOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={fireSpiritCloseRef} type="button" onClick={() => setFireSpiritOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/fire-spirit-preview.webp" width={624} height={444} alt="Fire Spirit jumping into a Clash Royale battle" className="aspect-[624/444] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 1 {t("elixir")}</span>
                <h2 id="fire-spirit-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Fire Spirit</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">A fiery spirit that leaps onto nearby enemies and explodes, dealing area damage.</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "215"], ["damage", "215"], ["movementSpeed", t("veryFast")], ["range", "2.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/fire-spirit" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {iceSpiritOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="ice-spirit-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setIceSpiritOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={iceSpiritCloseRef} type="button" onClick={() => setIceSpiritOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/ice-spirit-preview.webp" width={670} height={412} alt="Ice Spirit jumping into a Clash Royale battle and freezing nearby enemies" className="aspect-[670/412] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-cyan-300 bg-cyan-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-cyan-800">{t("common")} · {t("troop")} · 1 {t("elixir")}</span>
                <h2 id="ice-spirit-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Ice Spirit</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("iceSpiritDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "215"], ["damage", "110"], ["freezeDuration", "1.1 sec"], ["movementSpeed", t("veryFast")], ["range", "2.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/ice-spirit" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {skeletonsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="skeletons-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSkeletonsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={skeletonsCloseRef} type="button" onClick={() => setSkeletonsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/skeletons-preview.webp" width={736} height={476} alt="Skeletons swarming enemies in a Clash Royale battle" className="aspect-[736/476] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 1 {t("elixir")}</span>
                <h2 id="skeletons-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Skeletons</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("skeletonsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "81"], ["damage", "81"], ["hitSpeed", "1.1 sec"], ["movementSpeed", t("fast")], ["targets", t("ground")], ["count", "3"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/skeletons" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {batsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="bats-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setBatsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={batsCloseRef} type="button" onClick={() => setBatsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/bats-preview.webp" width={896} height={580} alt="Bats flying into a Clash Royale battle" className="aspect-[896/580] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 2 {t("elixir")}</span>
                <h2 id="bats-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Bats</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("batsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "81"], ["damage", "81"], ["hitSpeed", "1.2 sec"], ["movementSpeed", t("veryFast")], ["targets", t("airAndGround")], ["count", "5"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/bats" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {berserkerOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="berserker-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setBerserkerOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={berserkerCloseRef} type="button" onClick={() => setBerserkerOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/berserker-preview.webp" width={384} height={251} alt="Berserker charging into a Clash Royale battle" unoptimized className="aspect-[384/251] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("hero")} · 2 {t("elixir")}</span>
                <h2 id="berserker-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Berserker</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("berserkerDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "896"], ["damage", "102"], ["hitSpeed", "0.6 sec"], ["movementSpeed", t("fast")], ["range", "Short"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/berserker" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {bomberOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="bomber-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setBomberOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={bomberCloseRef} type="button" onClick={() => setBomberOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/bomber-preview.webp" width={862} height={548} alt="Bomber dropping explosive bombs in a Clash Royale battle" className="aspect-[862/548] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 2 {t("elixir")}</span>
                <h2 id="bomber-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Bomber</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("bomberDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "304"], ["damage", "212"], ["hitSpeed", "1.8 sec"], ["movementSpeed", "Medium"], ["range", "4.5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/bomber" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {giantSnowballOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="giant-snowball-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGiantSnowballOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={giantSnowballCloseRef} type="button" onClick={() => setGiantSnowballOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/giant-snowball-preview.webp" width={752} height={481} alt="Giant Snowball rolling into battle and exploding" className="aspect-[752/481] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("spell")} · 2 {t("elixir")}</span>
                <h2 id="giant-snowball-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Giant Snowball</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t(giantSnowballForm === "evolution" ? "giantSnowballEvolutionDescription" : "giantSnowballDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["areaDamage", "179"], ["slowDuration", "3s"], ["range", giantSnowballForm === "evolution" ? "4" : "2.5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/giant-snowball" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {goblinsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="goblins-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGoblinsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={goblinsCloseRef} type="button" onClick={() => setGoblinsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/goblins-preview.webp" width={718} height={456} alt="Goblins swarming enemies in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 2 {t("elixir")}</span>
                <h2 id="goblins-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Goblins</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("goblinsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "202"], ["damage", "125"], ["hitSpeed", "1.1 sec"], ["movementSpeed", t("veryFast")], ["range", "Short"], ["targets", t("ground")], ["count", "4"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/goblins" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {spearGoblinsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="spear-goblins-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSpearGoblinsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={spearGoblinsCloseRef} type="button" onClick={() => setSpearGoblinsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/spear-goblins-preview.gif" width={718} height={472} alt="" className="aspect-[718/472] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 2 {t("elixir")}</span>
                <h2 id="spear-goblins-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Spear Goblins</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("spearGoblinsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "133"], ["damage", "81"], ["hitSpeed", "1.6 sec"], ["movementSpeed", t("veryFast")], ["range", "5"], ["targets", t("airAndGround")], ["count", "3"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/spear-goblins" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {zapOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="zap-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setZapOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={zapCloseRef} type="button" onClick={() => setZapOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/zap-preview.webp" width={718} height={456} alt="Zap exploding over enemies in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("spell")} · 2 {t("elixir")}</span>
                <h2 id="zap-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Zap</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("zapDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["damage", "192"], ["stunDuration", "0.5s"], ["range", "2.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/zap" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {firecrackerOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="firecracker-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setFirecrackerOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={firecrackerCloseRef} type="button" onClick={() => setFirecrackerOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/firecracker-preview.webp" width={718} height={456} alt="Firecracker blasting enemies in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="firecracker-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Firecracker</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("firecrackerDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "304"], ["areaDamage", "64"], ["hitSpeed", "3s"], ["movementSpeed", t("fast")], ["range", "6"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/firecracker" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {goblinGangOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="goblin-gang-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGoblinGangOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={goblinGangCloseRef} type="button" onClick={() => setGoblinGangOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/goblin-gang-preview.webp" width={718} height={523} alt="Goblin Gang swarming enemies in a Clash Royale battle" className="aspect-[718/523] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="goblin-gang-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Goblin Gang</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("goblinGangDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "202"], ["damage", "125"], ["hitSpeed", "1.1 sec"], ["movementSpeed", t("veryFast")], ["range", "Short"], ["targets", t("ground")], ["count", "3"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/goblin-gang" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {cannonOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="cannon-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setCannonOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={cannonCloseRef} type="button" onClick={() => setCannonOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/cannon-preview.webp" width={718} height={457} alt="" className="aspect-[718/457] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("building")} · 3 {t("elixir")}</span>
                <h2 id="cannon-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Cannon</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("cannonDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "824"], ["damage", "202"], ["hitSpeed", "1s"], ["range", "5.5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/cannon" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {knightOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="knight-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setKnightOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={knightCloseRef} type="button" onClick={() => setKnightOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/knight-preview.webp" width={718} height={448} alt="Knight charging into battle in a Clash Royale battle" className="aspect-[718/448] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="knight-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Knight</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("knightDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1766"], ["damage", "202"], ["hitSpeed", "1.2 sec"], ["range", "Medium"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/knight" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {minionsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="minions-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMinionsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={minionsCloseRef} type="button" onClick={() => setMinionsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/minions-preview.webp" width={718} height={462} alt="Minions swarming enemies in a Clash Royale battle" className="aspect-[718/462] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="minions-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Minions</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("minionsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "230"], ["damage", "107"], ["hitSpeed", "1.2 sec"], ["movementSpeed", t("fast")], ["range", "2.5 tiles"], ["targets", t("airAndGround")], ["count", "3"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/minions" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {royalDeliveryOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="royal-delivery-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setRoyalDeliveryOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={royalDeliveryCloseRef} type="button" onClick={() => setRoyalDeliveryOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/royal-delivery-preview.webp" width={718} height={453} alt="Royal Delivery hurling a troop onto the battlefield in a Clash Royale battle" className="aspect-[718/453] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("spell")} · 3 {t("elixir")}</span>
                <h2 id="royal-delivery-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Royal Delivery</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("royalDeliveryDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["areaDamage", "384"], ["range", "3"], ["hitpoints", "547"], ["damage", "133"], ["hitSpeed", "1.3 sec"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/royal-delivery" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {mortarOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="mortar-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMortarOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={mortarCloseRef} type="button" onClick={() => setMortarOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/mortar-preview.gif" width={718} height={470} alt="" className="aspect-[439/287] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("building")} · 4 {t("elixir")}</span>
                <h2 id="mortar-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Mortar</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("mortarDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1369"], ["areaDamage", "266"], ["hitSpeed", "4.7 sec"], ["range", "11.5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/mortar" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {skeletonDragonsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="skeleton-dragons-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSkeletonDragonsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={skeletonDragonsCloseRef} type="button" onClick={() => setSkeletonDragonsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/skeleton-dragons-card.png" width={320} height={408} alt="Skeleton Dragons card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="skeleton-dragons-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Skeleton Dragons</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("skeletonDragonsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "560"], ["areaDamage", "151"], ["hitSpeed", "2 sec"], ["movementSpeed", t("fast")], ["range", "3.5 tiles"], ["targets", t("airAndGround")], ["count", "2"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/skeleton-dragons" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {teslaOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="tesla-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setTeslaOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={teslaCloseRef} type="button" onClick={() => setTeslaOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/tesla-card.png" width={320} height={408} alt="Tesla card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("building")} · 4 {t("elixir")}</span>
                <h2 id="tesla-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Tesla</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("teslaDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1182"], ["damage", "220"], ["hitSpeed", "1.1 sec"], ["range", "5.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/tesla" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {barbariansOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="barbarians-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setBarbariansOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={barbariansCloseRef} type="button" onClick={() => setBarbariansOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/barbarians-card.png" width={320} height={408} alt="Barbarians card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="barbarians-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Barbarians</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("barbariansDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "716"], ["damage", "192"], ["hitSpeed", "1.4 sec"], ["movementSpeed", "Medium"], ["range", "Short"], ["targets", t("ground")], ["count", "5"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/barbarians" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {minionHordeOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="minion-horde-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMinionHordeOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={minionHordeCloseRef} type="button" onClick={() => setMinionHordeOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/minion-horde-card.png" width={320} height={408} alt="Minion Horde card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="minion-horde-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Minion Horde</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("minionHordeDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "230"], ["damage", "107"], ["hitSpeed", "1.2 sec"], ["movementSpeed", t("fast")], ["range", "2.5 tiles"], ["targets", t("airAndGround")], ["count", "6"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/minion-horde" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {rascalsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="rascals-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setRascalsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={rascalsCloseRef} type="button" onClick={() => setRascalsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/rascals-card.png" width={320} height={408} alt="Rascals card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="rascals-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Rascals</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("rascalsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1832"], ["damage", "217"], ["hitSpeed", "1.5 sec"], ["movementSpeed", "Medium"], ["range", "Short"], ["targets", t("ground")], ["count", "1 boy + 2 girls"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/rascals" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {eliteBarbariansOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="elite-barbarians-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setEliteBarbariansOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={eliteBarbariansCloseRef} type="button" onClick={() => setEliteBarbariansOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/elite-barbarians-card.png" width={320} height={408} alt="Elite Barbarians card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 6 {t("elixir")}</span>
                <h2 id="elite-barbarians-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Elite Barbarians</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("eliteBarbariansDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1341"], ["damage", "384"], ["hitSpeed", "1.4 sec"], ["movementSpeed", t("fast")], ["range", "Medium"], ["targets", t("ground")], ["count", "2"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/elite-barbarians" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {fireballOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="fireball-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setFireballOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={fireballCloseRef} type="button" onClick={() => setFireballOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/fireball-card.png" width={320} height={408} alt="Fireball card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("spell")} · 4 {t("elixir")}</span>
                <h2 id="fireball-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Fireball</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("fireballDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["areaDamage", "688"], ["damage", "159 to Crown Towers"], ["range", "2.5 tiles radius"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/fireball" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {royalRecruitsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="royal-recruits-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setRoyalRecruitsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={royalRecruitsCloseRef} type="button" onClick={() => setRoyalRecruitsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/royal-recruits.webp" width={277} height={329} alt="Royal Recruits card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 7 {t("elixir")}</span>
                <h2 id="royal-recruits-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Royal Recruits</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("royalRecruitsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "547 + 240 shield"], ["damage", "133"], ["hitSpeed", "1.3 sec"], ["movementSpeed", "Medium"], ["range", "Long"], ["targets", t("ground")], ["count", "6"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/royal-recruits" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {goldenKnightOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="golden-knight-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGoldenKnightOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={goldenKnightCloseRef} type="button" onClick={() => setGoldenKnightOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/golden-knight.webp" width={460} height={567} alt="Golden Knight card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("champion")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="golden-knight-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Golden Knight</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("goldenKnightDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1799"], ["damage", "184"], ["hitSpeed", "0.9 sec"], ["movementSpeed", "Medium"], ["range", "Medium"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/golden-knight" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {healSpiritOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="heal-spirit-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setHealSpiritOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={healSpiritCloseRef} type="button" onClick={() => setHealSpiritOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/heal-spirit.webp" width={230} height={280} alt="Heal Spirit card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("troop")} · 1 {t("elixir")}</span>
                <h2 id="heal-spirit-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Heal Spirit</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("healSpiritDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "215"], ["areaDamage", "110"], ["movementSpeed", t("veryFast")], ["range", "2.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/heal-spirit" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {iceGolemOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="ice-golem-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setIceGolemOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={iceGolemCloseRef} type="button" onClick={() => setIceGolemOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/ice-golem.webp" width={302} height={363} alt="Ice Golem card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("troop")} · 2 {t("elixir")}</span>
                <h2 id="ice-golem-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Ice Golem</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("iceGolemDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1228"], ["damage", "84"], ["hitSpeed", "2.5 sec"], ["movementSpeed", "Slow"], ["range", "Short"], ["targets", "Buildings"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/ice-golem" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {suspiciousBushOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="suspicious-bush-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSuspiciousBushOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={suspiciousBushCloseRef} type="button" onClick={() => setSuspiciousBushOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/suspicious-bush.webp" width={302} height={363} alt="Suspicious Bush card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("troop")} · 2 {t("elixir")}</span>
                <h2 id="suspicious-bush-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Suspicious Bush</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("suspiciousBushDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "81"], ["hitSpeed", "1.4 sec"], ["movementSpeed", "Medium"], ["targets", t("ground")], ["count", "2 Bush Goblins"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/suspicious-bush" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {dartGoblinOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="dart-goblin-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setDartGoblinOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={dartGoblinCloseRef} type="button" onClick={() => setDartGoblinOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/dart-goblin.webp" width={277} height={330} alt="Dart Goblin card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="dart-goblin-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Dart Goblin</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("dartGoblinDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "261"], ["damage", "143"], ["hitSpeed", "0.8 sec"], ["movementSpeed", t("veryFast")], ["range", "6.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/dart-goblin" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {elixirCollectorOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="elixir-collector-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setElixirCollectorOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={elixirCollectorCloseRef} type="button" onClick={() => setElixirCollectorOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/elixir-collector.webp" width={302} height={363} alt="Elixir Collector card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("building")} · 6 {t("elixir")}</span>
                <h2 id="elixir-collector-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Elixir Collector</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("elixirCollectorDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1070"], ["hitSpeed", "1 elixir every 15 sec"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/elixir-collector" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {elixirGolemOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="elixir-golem-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setElixirGolemOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={elixirGolemCloseRef} type="button" onClick={() => setElixirGolemOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/elixir-golem.webp" width={277} height={330} alt="Elixir Golem card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="elixir-golem-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Elixir Golem</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("elixirGolemDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1569"], ["damage", "253"], ["hitSpeed", "1.1 sec"], ["movementSpeed", "Slow"], ["range", "Short"], ["targets", "Buildings"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/elixir-golem" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {furnaceOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="furnace-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setFurnaceOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={furnaceCloseRef} type="button" onClick={() => setFurnaceOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/furnace-preview.webp" width={320} height={203} alt="Furnace spawning Fire Spirits in a Clash Royale battle" unoptimized className="aspect-[320/203] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("building")} · 4 {t("elixir")}</span>
                <h2 id="furnace-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Furnace</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("furnaceDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "727"], ["damage", "179"], ["hitSpeed", "1.7 sec"], ["range", "5.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/furnace" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {cannonCartOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="cannon-cart-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setCannonCartOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={cannonCartCloseRef} type="button" onClick={() => setCannonCartOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/cannon-cart-preview.gif" width={479} height={313} alt="Cannon Cart rolling into a Clash Royale battle" unoptimized className="aspect-[479/313] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="cannon-cart-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Cannon Cart</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("cannonCartDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1809"], ["damage", "202"], ["hitSpeed", "0.9 sec"], ["movementSpeed", "Medium"], ["range", "5.5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/cannon-cart" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {giantOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="giant-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGiantOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={giantCloseRef} type="button" onClick={() => setGiantOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/giant.webp" width={277} height={330} alt="Giant card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="giant-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Giant</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("giantDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "3968"], ["damage", "253"], ["hitSpeed", "1.5 sec"], ["movementSpeed", "Slow"], ["range", "Medium"], ["targets", "Buildings"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/giant" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {infernoTowerOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="inferno-tower-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setInfernoTowerOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={infernoTowerCloseRef} type="button" onClick={() => setInfernoTowerOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/inferno-tower.webp" width={277} height={330} alt="Inferno Tower card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("building")} · 5 {t("elixir")}</span>
                <h2 id="inferno-tower-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Inferno Tower</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("infernoTowerDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1748"], ["damage", "43 → 158 → 847"], ["hitSpeed", "0.4 sec"], ["range", "6 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/inferno-tower" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {royalHogsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="royal-hogs-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setRoyalHogsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={royalHogsCloseRef} type="button" onClick={() => setRoyalHogsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/royal-hogs.webp" width={277} height={330} alt="Royal Hogs card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="royal-hogs-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Royal Hogs</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("royalHogsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "837"], ["damage", "74"], ["hitSpeed", "1.2 sec"], ["movementSpeed", t("veryFast")], ["range", "Short"], ["targets", "Buildings"], ["count", "4"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/royal-hogs" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {wizardOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="wizard-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setWizardOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={wizardCloseRef} type="button" onClick={() => setWizardOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/wizard.webp" width={277} height={330} alt="Wizard card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="wizard-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Wizard</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("wizardDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "755"], ["areaDamage", "304"], ["hitSpeed", "1.4 sec"], ["movementSpeed", "Medium"], ["range", "5.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/wizard" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {guardsOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="guards-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGuardsOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={guardsCloseRef} type="button" onClick={() => setGuardsOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/guards-preview.webp" width={718} height={456} alt="Guards in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="guards-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Guards</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("guardsDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "81 + 256 shield"], ["damage", "117"], ["hitSpeed", "1 sec"], ["movementSpeed", "Fast"], ["range", "Long"], ["targets", t("ground")], ["count", "3"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/guards" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {skeletonArmyOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="skeleton-army-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSkeletonArmyOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={skeletonArmyCloseRef} type="button" onClick={() => setSkeletonArmyOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/skeleton-army-preview.gif" width={718} height={456} alt="Skeleton Army swarming enemies in a Clash Royale battle" unoptimized className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="skeleton-army-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Skeleton Army</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("skeletonArmyDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "81"], ["damage", "81"], ["hitSpeed", "1.1 sec"], ["movementSpeed", "Fast"], ["range", "Short"], ["targets", t("ground")], ["count", "15"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/skeleton-army" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {tornadoOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="tornado-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setTornadoOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={tornadoCloseRef} type="button" onClick={() => setTornadoOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/tornado-preview.webp" width={718} height={456} alt="Tornado pulling enemies in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("spell")} · 3 {t("elixir")}</span>
                <h2 id="tornado-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Tornado</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("tornadoDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["areaDamage", "84"], ["damage", "23 to Crown Towers"], ["range", "5.5 tiles radius"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/tornado" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {vinesOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="vines-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setVinesOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={vinesCloseRef} type="button" onClick={() => setVinesOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/vines-preview.webp" width={718} height={456} alt="Vines trapping enemies in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("spell")} · 3 {t("elixir")}</span>
                <h2 id="vines-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Vines</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("vinesDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["damage", "153 per second"], ["range", "2.5 tiles radius"], ["count", "3"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/vines" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {babyDragonOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="baby-dragon-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setBabyDragonOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={babyDragonCloseRef} type="button" onClick={() => setBabyDragonOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/baby-dragon-preview.webp" width={718} height={456} alt="Baby Dragon flying over a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="baby-dragon-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Baby Dragon</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("babyDragonDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1152"], ["areaDamage", "168"], ["hitSpeed", "1.5 sec"], ["movementSpeed", "Fast"], ["range", "3.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/baby-dragon" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {darkPrinceOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="dark-prince-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setDarkPrinceOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={darkPrinceCloseRef} type="button" onClick={() => setDarkPrinceOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/dark-prince-preview.webp" width={718} height={456} alt="Dark Prince charging into a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="dark-prince-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Dark Prince</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("darkPrinceDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1200 + 240 shield"], ["areaDamage", "266"], ["damage", "532 charge"], ["hitSpeed", "1.4 sec"], ["movementSpeed", "Medium"], ["range", "Medium"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/dark-prince" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {freezeOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="freeze-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setFreezeOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={freezeCloseRef} type="button" onClick={() => setFreezeOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/freeze.webp" width={277} height={330} alt="Freeze card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("spell")} · 4 {t("elixir")}</span>
                <h2 id="freeze-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Freeze</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("freezeDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["damage", "148"], ["freezeDuration", "3.5 sec"], ["range", "3 tiles radius"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/freeze" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {goblinDrillOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="goblin-drill-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGoblinDrillOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={goblinDrillCloseRef} type="button" onClick={() => setGoblinDrillOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/goblin-drill.webp" width={277} height={330} alt="Goblin Drill card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("building")} · 4 {t("elixir")}</span>
                <h2 id="goblin-drill-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Goblin Drill</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("goblinDrillDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1313"], ["areaDamage", "84"], ["count", "2 goblins every 3 sec"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/goblin-drill" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {hunterOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="hunter-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setHunterOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={hunterCloseRef} type="button" onClick={() => setHunterOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/hunter-preview.webp" width={718} height={456} alt="Hunter firing at enemies in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="hunter-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Hunter</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("hunterDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "885"], ["damage", "84"], ["hitSpeed", "2.2 sec"], ["movementSpeed", "Medium"], ["range", "4 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/hunter" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {poisonOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="poison-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setPoisonOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={poisonCloseRef} type="button" onClick={() => setPoisonOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/poison-preview.webp" width={718} height={456} alt="Poison cloud over enemies in a Clash Royale battle" className="aspect-[718/456] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("spell")} · 4 {t("elixir")}</span>
                <h2 id="poison-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Poison</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("poisonDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["damage", "92 per second"], ["range", "3.5 tiles radius"], ["slowDuration", "8 sec"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/poison" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {goblinGiantOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="goblin-giant-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGoblinGiantOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={goblinGiantCloseRef} type="button" onClick={() => setGoblinGiantOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/goblin-giant-preview.webp" width={456} height={295} alt="Goblin Giant in a Clash Royale battle" className="aspect-[456/295] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 6 {t("elixir")}</span>
                <h2 id="goblin-giant-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Goblin Giant</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("goblinGiantDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "3110"], ["damage", "176"], ["hitSpeed", "1.5 sec"], ["movementSpeed", "Medium"], ["range", "Medium"], ["targets", "Buildings"], ["count", "2 Spear Goblins"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/goblin-giant" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {electroGiantOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="electro-giant-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setElectroGiantOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={electroGiantCloseRef} type="button" onClick={() => setElectroGiantOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/electro-giant.webp" width={299} height={359} alt="Electro Giant card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 7 {t("elixir")}</span>
                <h2 id="electro-giant-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Electro Giant</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("electroGiantDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "3952"], ["damage", "184"], ["hitSpeed", "1.8 sec"], ["movementSpeed", "Slow"], ["range", "Medium"], ["targets", "Buildings"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/electro-giant" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {golemOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="golem-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGolemOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={golemCloseRef} type="button" onClick={() => setGolemOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/golem.webp" width={277} height={330} alt="Golem card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 8 {t("elixir")}</span>
                <h2 id="golem-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Golem</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("golemDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "5120"], ["damage", "312"], ["hitSpeed", "2.5 sec"], ["movementSpeed", "Slow"], ["range", "Short"], ["targets", "Buildings"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/golem" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {lightningOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="lightning-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setLightningOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={lightningCloseRef} type="button" onClick={() => setLightningOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/lightning.webp" width={277} height={330} alt="Lightning card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("spell")} · 6 {t("elixir")}</span>
                <h2 id="lightning-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Lightning</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("lightningDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["damage", "1057"], ["range", "3.5 tiles radius"], ["count", "3 strikes"], ["slowDuration", "0.5 sec stun"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/lightning" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {mirrorOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="mirror-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMirrorOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={mirrorCloseRef} type="button" onClick={() => setMirrorOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/mirror.webp" width={302} height={363} alt="Mirror card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("spell")} · {t("elixir")} +1</span>
                <h2 id="mirror-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Mirror</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("mirrorDescription")}</p>
                <a href="https://www.royaletools.com/cards/mirror" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {xBowOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="x-bow-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setXBowOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={xBowCloseRef} type="button" onClick={() => setXBowOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/x-bow.webp" width={277} height={330} alt="X-Bow card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("building")} · 6 {t("elixir")}</span>
                <h2 id="x-bow-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">X-Bow</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("xBowDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1600"], ["damage", "61"], ["hitSpeed", "0.4 sec"], ["range", "11.5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/x-bow" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {pekkaOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="pekka-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setPekkaOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={pekkaCloseRef} type="button" onClick={() => setPekkaOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/pekka-preview.webp" width={359} height={228} alt="P.E.K.K.A in a Clash Royale battle" className="aspect-[359/228] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 7 {t("elixir")}</span>
                <h2 id="pekka-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">P.E.K.K.A</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("pekkaDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "3891"], ["damage", "867"], ["hitSpeed", "1.8 sec"], ["movementSpeed", "Slow"], ["range", "Medium"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/pekka" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {earthquakeOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="earthquake-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setEarthquakeOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={earthquakeCloseRef} type="button" onClick={() => setEarthquakeOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/earthquake-card.png" width={320} height={408} alt="Earthquake card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("rare")} · {t("spell")} · 3 {t("elixir")}</span>
                <h2 id="earthquake-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Earthquake</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("earthquakeDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["damage", "81 per second"], ["range", "3.5 tiles radius"], ["slowDuration", "3 sec, 50% slow"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/earthquake" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {skeletonBarrelOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="skeleton-barrel-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSkeletonBarrelOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={skeletonBarrelCloseRef} type="button" onClick={() => setSkeletonBarrelOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/skeleton-barrel-preview.webp" width={335} height={217} alt="Skeleton Barrel rolling into battle and exploding" className="aspect-[335/217] w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-slate-300 bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-700">{t("common")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="skeleton-barrel-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Skeleton Barrel</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("skeletonBarrelDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "532"], ["damage", "163"], ["hitSpeed", "1.1 sec"], ["movementSpeed", t("fast")], ["range", "Short"], ["targets", t("ground")], ["count", "7"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/skeleton-barrel" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {infernoDragonOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="inferno-dragon-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setInfernoDragonOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={infernoDragonCloseRef} type="button" onClick={() => setInfernoDragonOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/inferno-dragon.webp" width={150} height={180} alt="Inferno Dragon card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="inferno-dragon-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Inferno Dragon</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("infernoDragonDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1295"], ["stage1Damage", "35"], ["stage2Damage", "120"], ["stage3Damage", "422"], ["hitSpeed", "0.4 sec"], ["stage1Duration", "2 sec"], ["stage2Duration", "2 sec"], ["movementSpeed", "Medium"], ["range", "3.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/inferno-dragon" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {electroWizardOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="electro-wizard-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setElectroWizardOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={electroWizardCloseRef} type="button" onClick={() => setElectroWizardOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/electro-wizard.webp" width={150} height={180} alt="Electro Wizard card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="electro-wizard-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Electro Wizard</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("electroWizardDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "714"], ["damage", "117"], ["spawnDamage", "192"], ["hitSpeed", "1.8 sec"], ["stunDuration", "0.5 sec"], ["movementSpeed", "Fast"], ["range", "5 tiles"], ["targets", t("airAndGround")], ["targetsPerAttack", "2"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/electro-wizard" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {royalGhostOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="royal-ghost-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setRoyalGhostOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={royalGhostCloseRef} type="button" onClick={() => setRoyalGhostOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/royal-ghost.webp" width={150} height={180} alt="Royal Ghost card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="royal-ghost-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Royal Ghost</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("royalGhostDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1152"], ["areaDamage", "263"], ["damagePerSecond", "146"], ["hitSpeed", "1.8 sec"], ["movementSpeed", "Fast"], ["range", "Medium (melee)"], ["targets", t("ground")], ["invisibility", "1.2 sec after 3.5 sec idle"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/royal-ghost" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {princessOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="princess-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setPrincessOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={princessCloseRef} type="button" onClick={() => setPrincessOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/princess.webp" width={218} height={262} alt="Princess card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="princess-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Princess</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("princessDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "261"], ["areaDamage", "168"], ["hitSpeed", "3 sec"], ["deployTime", "1.2 sec"], ["movementSpeed", "Medium"], ["range", "9 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/princess" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {lumberjackOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="lumberjack-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setLumberjackOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={lumberjackCloseRef} type="button" onClick={() => setLumberjackOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/lumberjack.webp" width={150} height={180} alt="Lumberjack card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="lumberjack-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Lumberjack</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("lumberjackDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1282"], ["damage", "256"], ["damagePerSecond", "320"], ["hitSpeed", "0.8 sec"], ["movementSpeed", "Very Fast"], ["range", "Short (melee)"], ["targets", t("ground")], ["rage", "179 damage · 5.5 sec · 3 tiles · +30% boost"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/lumberjack" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {magicArcherOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="magic-archer-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMagicArcherOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={magicArcherCloseRef} type="button" onClick={() => setMagicArcherOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/magic-archer.webp" width={150} height={180} alt="Magic Archer card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="magic-archer-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Magic Archer</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("magicArcherDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "529"], ["areaDamage", "135"], ["damagePerSecond", "122"], ["hitSpeed", "1.1 sec"], ["movementSpeed", "Medium"], ["range", "7 tiles"], ["projectileRange", "11 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/magic-archer" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {motherWitchOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="mother-witch-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMotherWitchOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={motherWitchCloseRef} type="button" onClick={() => setMotherWitchOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/mother-witch.webp" width={150} height={180} alt="Mother Witch card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="mother-witch-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Mother Witch</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("motherWitchDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "529"], ["damage", "133"], ["damagePerSecond", "133"], ["hitSpeed", "1 sec"], ["curseDuration", "5 sec"], ["movementSpeed", "Medium"], ["range", "5.5 tiles"], ["targets", t("airAndGround")], ["cursedHog", "629 HP · 53 damage · 44 DPS · 1.2 sec · Very Fast · targets buildings"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/mother-witch" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {nightWitchOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="night-witch-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setNightWitchOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={nightWitchCloseRef} type="button" onClick={() => setNightWitchOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/night-witch.webp" width={302} height={363} alt="Night Witch card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="night-witch-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Night Witch</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("nightWitchDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "906"], ["damage", "314"], ["damagePerSecond", "241"], ["hitSpeed", "1.3 sec"], ["spawnSpeed", "5 sec"], ["spawnCount", "2 Bats"], ["movementSpeed", "Medium"], ["range", "Long (melee)"], ["targets", t("ground")], ["deathSpawn", "1 Bat"], ["bat", "81 HP · 81 damage · 67 DPS · 1.2 sec · Very Fast · air and ground"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/night-witch" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {phoenixOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="phoenix-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setPhoenixOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={phoenixCloseRef} type="button" onClick={() => setPhoenixOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/phoenix-preview.webp" width={375} height={238} alt="Phoenix rising in a Clash Royale battle" unoptimized className="aspect-[375/238] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="phoenix-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Phoenix</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("phoenixDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1052"], ["damage", "217"], ["deathDamage", "163"], ["damagePerSecond", "217"], ["hitSpeed", "1 sec"], ["movementSpeed", "Medium"], ["range", "Long (melee)"], ["targets", t("airAndGround")], ["deathSpawn", "1 Phoenix Egg"], ["hatchTime", "3.8 sec"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/phoenix" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {goblinMachineOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="goblin-machine-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGoblinMachineOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={goblinMachineCloseRef} type="button" onClick={() => setGoblinMachineOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/goblin-machine.webp" width={150} height={180} alt="Goblin Machine card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="goblin-machine-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Goblin Machine</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("goblinMachineDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "2265"], ["damage", "232"], ["damagePerSecond", "193"], ["hitSpeed", "1.2 sec"], ["movementSpeed", "Medium"], ["range", "Medium (melee)"], ["targets", t("ground")], ["rocket", "304 area damage · 5 sec hit speed · range 2.5–5 tiles · air and ground"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/goblin-machine" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {graveyardOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="graveyard-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGraveyardOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={graveyardCloseRef} type="button" onClick={() => setGraveyardOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/graveyard.webp" width={150} height={180} alt="Graveyard card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("spell")} · 5 {t("elixir")}</span>
                <h2 id="graveyard-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Graveyard</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("graveyardDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["duration", "9 sec"], ["radius", "4 tiles"], ["skeletonCount", "12"], ["skeleton", "81 HP · 81 damage · 1.1 sec hit speed · Fast · Short melee · ground"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/graveyard" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {roninOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="ronin-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setRoninOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={roninCloseRef} type="button" onClick={() => setRoninOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/ronin.webp" width={459} height={625} alt="Ronin card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="ronin-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Ronin</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("roninDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1779"], ["damage", "371"], ["damagePerSecond", "285"], ["hitSpeed", "1.3 sec"], ["parryCooldown", "3.5 sec"], ["movementSpeed", "Fast"], ["range", "Medium (melee)"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/ronin" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {ramRiderOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="ram-rider-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setRamRiderOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={ramRiderCloseRef} type="button" onClick={() => setRamRiderOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/ram-rider.webp" width={150} height={180} alt="Ram Rider card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="ram-rider-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Ram Rider</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("ramRiderDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1861"], ["damage", "271"], ["chargeDamage", "542"], ["damagePerSecond", "159"], ["hitSpeed", "1.7 sec"], ["movementSpeed", "Medium"], ["range", "Short (melee)"], ["targets", "Buildings"], ["rider", "593 HP · 104 damage · 104 DPS · 1 sec · 2 sec slow · range 5.5 · air and ground"], ["slow", "70%"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/ram-rider" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {sparkyOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="sparky-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSparkyOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={sparkyCloseRef} type="button" onClick={() => setSparkyOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/sparky.webp" width={277} height={330} alt="Sparky card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 6 {t("elixir")}</span>
                <h2 id="sparky-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Sparky</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("sparkyDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "1451"], ["areaDamage", "1331"], ["damagePerSecond", "332"], ["hitSpeed", "4 sec"], ["movementSpeed", "Slow"], ["range", "5 tiles"], ["recoil", "0.75 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/sparky" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {spiritEmpressOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="spirit-empress-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSpiritEmpressOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={spiritEmpressCloseRef} type="button" onClick={() => setSpiritEmpressOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/spirit-empress.webp" width={150} height={180} alt="Spirit Empress card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 3 / 6 {t("elixir")}</span>
                <h2 id="spirit-empress-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Spirit Empress</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("spiritEmpressDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["airForm", "6 elixir · 1121 HP · 320 damage · 1.4 sec · range 5 · air and ground"], ["groundForm", "3 elixir · 1121 HP · 320 damage · 266 DPS · 1.2 sec · ground"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/spirit-empress" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {lavaHoundOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="lava-hound-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setLavaHoundOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={lavaHoundCloseRef} type="button" onClick={() => setLavaHoundOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/lava-hound.webp" width={150} height={180} alt="Lava Hound card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-amber-300 bg-amber-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800">{t("legendary")} · {t("troop")} · 7 {t("elixir")}</span>
                <h2 id="lava-hound-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Lava Hound</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("lavaHoundDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "3581"], ["damage", "71"], ["damagePerSecond", "47"], ["hitSpeed", "1.5 sec"], ["movementSpeed", "Slow"], ["range", "3.5 tiles"], ["targets", "Buildings"], ["deathSpawn", "6 Lava Pups"], ["lavaPups", "215 HP · 81 damage · 47 DPS · air and ground"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/lava-hound" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {megaKnightOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="mega-knight-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMegaKnightOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={megaKnightCloseRef} type="button" onClick={() => setMegaKnightOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/mega-knight.webp" width={150} height={180} alt="Mega Knight card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-violet-300 bg-violet-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-violet-800">{t("epic")} · {t("troop")} · 7 {t("elixir")}</span>
                <h2 id="mega-knight-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Mega Knight</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("megaKnightDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "3993"], ["areaDamage", "268"], ["jumpDamage", "537"], ["spawnDamage", "430"], ["damagePerSecond", "157"], ["hitSpeed", "1.7 sec"], ["movementSpeed", "Medium"], ["range", "Medium (melee)"], ["jumpRange", "3.5–5 tiles"], ["targets", t("ground")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/mega-knight" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {littlePrinceOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="little-prince-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setLittlePrinceOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={littlePrinceCloseRef} type="button" onClick={() => setLittlePrinceOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/little-prince.webp" width={150} height={180} alt="Little Prince card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-red-300 bg-red-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-red-800">{t("champion")} · {t("troop")} · 3 {t("elixir")}</span>
                <h2 id="little-prince-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Little Prince</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("littlePrinceDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "698"], ["damage", "110"], ["hitSpeed", "0.4–1.2 sec"], ["movementSpeed", "Medium"], ["range", "5.5 tiles"], ["targets", t("airAndGround")], ["guardian", "1600 HP · 232 damage · 320 charge damage · 1.2 sec hit speed"], ["ability", "3 elixir · single use"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/little-prince" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {mightyMinerOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="mighty-miner-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMightyMinerOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={mightyMinerCloseRef} type="button" onClick={() => setMightyMinerOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/mighty-miner.webp" width={150} height={180} alt="Mighty Miner card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-red-300 bg-red-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-red-800">{t("champion")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="mighty-miner-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Mighty Miner</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("mightyMinerDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "2250"], ["damage", "43–409"], ["damagePerSecond", "107–1022"], ["hitSpeed", "0.4 sec"], ["movementSpeed", "Medium"], ["range", "Long (melee)"], ["targets", t("ground")], ["ability", "1 elixir · single use · 332 area damage · air and ground"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/mighty-miner" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {skeletonKingOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="skeleton-king-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSkeletonKingOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={skeletonKingCloseRef} type="button" onClick={() => setSkeletonKingOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/skeleton-king.webp" width={150} height={180} alt="Skeleton King card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-red-300 bg-red-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-red-800">{t("champion")} · {t("troop")} · 4 {t("elixir")}</span>
                <h2 id="skeleton-king-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Skeleton King</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("skeletonKingDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "2298"], ["areaDamage", "222"], ["damagePerSecond", "138"], ["hitSpeed", "1.6 sec"], ["movementSpeed", "Medium"], ["range", "Medium (melee)"], ["targets", t("ground")], ["souls", "6–16"], ["ability", "2 elixir · single use"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/skeleton-king" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {goblinsteinOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="goblinstein-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setGoblinsteinOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={goblinsteinCloseRef} type="button" onClick={() => setGoblinsteinOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/goblinstein.webp" width={150} height={180} alt="Goblinstein card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-red-300 bg-red-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-red-800">{t("champion")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="goblinstein-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Goblinstein</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("goblinsteinDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "721"], ["damage", "135"], ["hitSpeed", "1.8 sec"], ["stunDuration", "0.5 sec"], ["movementSpeed", "Medium"], ["range", "5.5 tiles"], ["targets", t("airAndGround")], ["monster", "2240 HP · 128 damage · 85 DPS · buildings"], ["ability", "2 elixir · single use · 188 DPS · 0.5 sec hit speed · 3.5 sec · 2 tiles wide · air and ground"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/goblinstein" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {monkOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="monk-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setMonkOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={monkCloseRef} type="button" onClick={() => setMonkOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/monk.webp" width={150} height={180} alt="Monk card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-red-300 bg-red-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-red-800">{t("champion")} · {t("troop")} · 5 {t("elixir")}</span>
                <h2 id="monk-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Monk</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("monkDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "2214"], ["damage", "140"], ["thirdHitDamage", "422"], ["hitSpeed", "0.8 sec"], ["movementSpeed", "Medium"], ["range", "Medium (melee)"], ["targets", t("ground")], ["ability", "1 elixir · single use · 4 sec · 65% damage reduction"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/monk" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {cannoneerOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="cannoneer-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setCannoneerOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={cannoneerCloseRef} type="button" onClick={() => setCannoneerOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/cannoneer.webp" width={150} height={180} alt="Cannoneer card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-cyan-300 bg-cyan-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-cyan-800">{t("towerTroop")}</span>
                <h2 id="cannoneer-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Cannoneer</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("cannoneerDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "2616"], ["damage", "320"], ["damagePerSecond", "145"], ["hitSpeed", "2.2 sec"], ["range", "7.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/cannoneer" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {bossBanditOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="boss-bandit-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setBossBanditOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={bossBanditCloseRef} type="button" onClick={() => setBossBanditOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/boss-bandit.webp" width={150} height={180} alt="Boss Bandit card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-red-300 bg-red-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-red-800">{t("champion")} · {t("troop")} · 6 {t("elixir")}</span>
                <h2 id="boss-bandit-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Boss Bandit</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("bossBanditDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "2624"], ["damage", "245"], ["dashDamage", "491"], ["damagePerSecond", "222"], ["hitSpeed", "1.1 sec"], ["movementSpeed", t("fast")], ["range", "Short (melee)"], ["dashRange", "3.5–6 tiles"], ["targets", t("ground")], ["ability", "1 elixir · 3 sec cooldown · 2 charges · 1 sec invisible · 6 tile teleport"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/boss-bandit" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {royalChefOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="royal-chef-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setRoyalChefOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={royalChefCloseRef} type="button" onClick={() => setRoyalChefOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/royal-chef-preview.webp" width={280} height={172} alt="Royal Chef cooking in a Clash Royale battle" unoptimized className="aspect-[280/172] w-full rounded-2xl border-2 border-navy/10 object-cover" />
                <p className="mb-0 mt-2 text-xs font-semibold text-muted-foreground">{t("gameplayPreview")}</p>
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-cyan-300 bg-cyan-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-cyan-800">{t("towerTroop")}</span>
                <h2 id="royal-chef-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Royal Chef</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("royalChefDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "2703"], ["damage", "109"], ["damagePerSecond", "109"], ["hitSpeed", "1 sec"], ["cookingTime", "28.8–76.7 sec"], ["range", "7.5 tiles"], ["targets", t("airAndGround")], ["pancakeDamage", "33% of target HP"]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/royal-chef" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {towerPrincessOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="tower-princess-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setTowerPrincessOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={towerPrincessCloseRef} type="button" onClick={() => setTowerPrincessOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream">
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-center justify-center rounded-2xl border-2 border-navy/10 bg-cream p-6">
                <Image src="/cards/tower-princess.webp" width={481} height={681} alt="Tower Princess card" className="h-auto w-56 object-contain" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-cyan-300 bg-cyan-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-cyan-800">{t("towerTroop")}</span>
                <h2 id="tower-princess-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Tower Princess</h2>
                <p className="mb-5 font-semibold leading-relaxed text-muted-foreground">{t("towerPrincessDescription")}</p>
                <h3 className="mb-3 font-display text-xl text-navy">{t("cardStats")}</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([["hitpoints", "3052"], ["damage", "109"], ["damagePerSecond", "136"], ["hitSpeed", "0.8 sec"], ["range", "7.5 tiles"], ["targets", t("airAndGround")]] as [LanguageKey, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{t(label)}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/tower-princess" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">{t("statsSource")}</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {daggerDuchessOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="dagger-duchess-title" className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setDaggerDuchessOpen(false); }}>
          <div className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button ref={daggerDuchessCloseRef} type="button" onClick={() => setDaggerDuchessOpen(false)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream"><X className="size-5" aria-hidden="true" /></button>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Image src="/cards/dagger-duchess-preview.webp" width={718} height={457} alt="Dagger Duchess defending a Clash Royale tower" className="w-full rounded-2xl border-2 border-navy/10 object-cover" />
              </div>
              <div className="pt-2 lg:pt-0">
                <span className="inline-block rounded-full border-2 border-cyan-300 bg-cyan-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-cyan-800">Legendary · Tower Troop</span>
                <h2 id="dagger-duchess-title" className="mb-3 mt-4 font-display text-3xl text-navy sm:text-4xl">Dagger Duchess</h2>
                <h3 className="mb-3 font-display text-xl text-navy">Card stats · level 11</h3>
                <dl className="grid grid-cols-2 gap-2">
                  {([ ["Hitpoints", "2,768"], ["Damage per dagger", "107"], ["Damage per second", "214"], ["Hit speed", "0.5 sec"], ["Dagger reload", "0.9 sec"], ["Range", "7.5 tiles"], ["Targets", "Air and ground"], ["Daggers per burst", "8"] ] as [string, string][]).map(([label, value]) => (
                    <div key={label} className="rounded-xl border-2 border-navy/10 bg-cream p-3">
                      <dt className="text-[10px] font-black uppercase tracking-wide text-navy/55">{label}</dt>
                      <dd className="mb-0 mt-1 font-extrabold text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="https://www.royaletools.com/cards/dagger-duchess" target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs font-bold text-[#1d6fb8] underline underline-offset-2">Stats source · Tournament Standard data</a>
              </div>
            </div>
          </div>
        </div>
      )}
      {previewCard && (
        <div role="dialog" aria-modal="true" aria-label={`${previewCard} gameplay preview`} className="fixed inset-0 z-[100] grid place-items-center bg-navy/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setPreviewCard(null); }}>
          <div className="relative w-full max-w-3xl rounded-3xl border-[3px] border-navy bg-white p-5 shadow-[0_14px_50px_rgba(0,0,0,0.35)] sm:p-8">
            <button type="button" onClick={() => setPreviewCard(null)} aria-label={t("closeCardDetails")} className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-cream"><X className="size-5" aria-hidden="true" /></button>
            <h2 className="mb-4 pr-12 font-display text-3xl text-navy">{previewCard}</h2>
            <Image src={CARD_PREVIEWS[previewCard]} width={718} height={457} unoptimized={CARD_PREVIEWS[previewCard].endsWith(".gif")} alt={`${previewCard} gameplay`} className="w-full rounded-2xl border-2 border-navy/10 object-cover" />
          </div>
        </div>
      )}
      </section>
    </div>
  );
}



