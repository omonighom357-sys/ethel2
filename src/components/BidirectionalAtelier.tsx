import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  DoorOpen,
  Eye,
  Lock,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { BRAND_LOGO_URL, buildWhatsAppUrl, PRODUCTS } from '../data/catalog';
import { Product } from '../types/shop';
import { EthelCrownIcon, ResilientImage } from './BrandMark';

interface BidirectionalAtelierProps {
  onAddToCart: (product: Product, length: number, colour: string, quantity: number) => void;
  onOpenCart: () => void;
  onViewProduct: (product: Product) => void;
  onGoToShop: () => void;
}

const SHOWCASE_IDS = [
  'eth-bs-studio-02', // 1. Bone Straight
  'eth-dw-studio-03', // 2. Deep Wave
  'eth-bw-studio-03', // 3. Body Wave
  'eth-kc-studio-01', // 4. Kinky Curly
  'eth-bc-studio-01', // 5. Bouncing Curls
  'eth-px-studio-01', // 6. Pixie Curls
  'eth-omotola-01',   // 7. Omotola Wig
  'eth-burmese-01',   // 8. Burmese Curls
  'eth-sc-wavy-bob',  // 9. Short Cap Wigs
];

interface CrownTheme {
  shortName: string;
  ritualSubtitle: string;
  darkBg: string;
  glowColor: string;
  textureNote: string;
  silhouetteType: 'straight' | 'deep-wave' | 'body-wave' | 'kinky' | 'bouncing' | 'pixie' | 'short-cap';
}

const CROWN_THEMES: Record<string, CrownTheme> = {
  'eth-bs-studio-02': {
    shortName: 'Bone Straight',
    ritualSubtitle: 'Mirror-Sleek Double-Drawn Silk',
    darkBg: '#190D11',
    glowColor: 'rgba(212, 180, 117, 0.20)',
    textureNote: 'Flat-pressed glass luster with thick even ends',
    silhouetteType: 'straight',
  },
  'eth-dw-studio-03': {
    shortName: 'Deep Wave',
    ritualSubtitle: 'Sculpted High-Luster S-Waves',
    darkBg: '#230D16',
    glowColor: 'rgba(184, 102, 134, 0.20)',
    textureNote: 'Hydrated cascading wave memory from root to ends',
    silhouetteType: 'deep-wave',
  },
  'eth-bw-studio-03': {
    shortName: 'Body Wave',
    ritualSubtitle: 'Soft Cascading Editorial Waves',
    darkBg: '#201311',
    glowColor: 'rgba(212, 168, 122, 0.18)',
    textureNote: 'Supple feather-soft Hollywood wave movement',
    silhouetteType: 'body-wave',
  },
  'eth-kc-studio-01': {
    shortName: 'Kinky Curly',
    ritualSubtitle: 'Rich Tight Coily Volume',
    darkBg: '#1F0F14',
    glowColor: 'rgba(196, 145, 110, 0.18)',
    textureNote: 'Dense 220% authentic natural curl bounce',
    silhouetteType: 'kinky',
  },
  'eth-bc-studio-01': {
    shortName: 'Bouncing Curls',
    ritualSubtitle: 'Voluminous Lively Spiral Ringlets',
    darkBg: '#241016',
    glowColor: 'rgba(212, 180, 117, 0.20)',
    textureNote: 'Springy defined ringlets with full crown lift',
    silhouetteType: 'bouncing',
  },
  'eth-px-studio-01': {
    shortName: 'Pixie Curls',
    ritualSubtitle: 'Tailored Sculpted Short Curls',
    darkBg: '#170E14',
    glowColor: 'rgba(214, 160, 178, 0.18)',
    textureNote: 'Feather-light contoured curls for effortless wear',
    silhouetteType: 'pixie',
  },
  'eth-omotola-01': {
    shortName: 'Omotola Wig',
    ritualSubtitle: 'Ultra-Sleek Silky Straight Layers',
    darkBg: '#180E11',
    glowColor: 'rgba(212, 180, 117, 0.22)',
    textureNote: 'Silky flat-laying strands with soft layered movement',
    silhouetteType: 'straight',
  },
  'eth-burmese-01': {
    shortName: 'Burmese Curls',
    ritualSubtitle: 'Soft Bouncy Defined Coils',
    darkBg: '#200F16',
    glowColor: 'rgba(196, 152, 112, 0.20)',
    textureNote: 'Voluminous springy coils with lasting natural sheen',
    silhouetteType: 'bouncing',
  },
  'eth-sc-wavy-bob': {
    shortName: 'Short Cap Wigs',
    ritualSubtitle: 'Ready-to-Wear 6"–12" Styles',
    darkBg: '#1A1314',
    glowColor: 'rgba(212, 180, 117, 0.22)',
    textureNote: 'Lightweight pre-styled cap — effortless put-on-and-go glam',
    silhouetteType: 'short-cap',
  },
};

const SHADE_SWATCHES: Record<string, string> = {
  'Jet Silk (1)': '#0D0B0C',
  'Natural Black (1B)': '#1C1615',
  'Rich Espresso': '#3B231D',
  'Warm Espresso': '#472B21',
  'Soft Mocha': '#5F4133',
  'Warm Chestnut': '#6B422B',
  'Honey Blonde': '#C79B59',
};

const CRAFT_CHAPTERS = [
  {
    step: '01',
    title: 'Hand-Sorted Virgin Hair',
    getBody: (p: Product) =>
      `We select 100% unprocessed human hair bundles with aligned cuticles for smooth, tangle-free ${p.density.toLowerCase()}.`,
  },
  {
    step: '02',
    title: 'Soft Invisible HD Lace',
    getBody: (p: Product) =>
      `Strands are carefully knotted onto breathable ${p.laceType} and lightly pre-plucked to blend naturally into your skin tone.`,
  },
  {
    step: '03',
    title: 'Steam-Styled Texture',
    getBody: (p: Product, theme: CrownTheme) =>
      `${theme.textureNote} — shaped gently with steam so the ${p.texture} pattern holds beautifully every day.`,
  },
  {
    step: '04',
    title: 'Glueless Ready-to-Wear Fit',
    getBody: () =>
      `Finished with an adjustable elastic strap and comfortable cap so you can slip your crown on effortlessly in seconds.`,
  },
];

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export const BidirectionalAtelier: React.FC<BidirectionalAtelierProps> = ({
  onAddToCart,
  onOpenCart,
  onViewProduct,
  onGoToShop,
}) => {
  const showcaseUnits = useMemo(
    () =>
      SHOWCASE_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
        (p): p is Product => Boolean(p)
      ),
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCraftStep, setActiveCraftStep] = useState(0);
  const [activeZone, setActiveZone] = useState<'doors' | 'shelf' | 'customise' | 'craft'>('doors');
  const [selectedLength, setSelectedLength] = useState<number>(
    showcaseUnits[0]?.availableLengths[2] ?? 22
  );
  const [selectedColour, setSelectedColour] = useState<string>(
    showcaseUnits[0]?.availableColours[0] ?? 'Natural Black (1B)'
  );
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [addedPulse, setAddedPulse] = useState(false);

  // Section container refs
  const vaultSectionRef = useRef<HTMLDivElement>(null);
  const stageSectionRef = useRef<HTMLDivElement>(null);
  const craftSectionRef = useRef<HTMLDivElement>(null);

  // Direct DOM animation refs (zero React re-renders during scroll!)
  const doorsOverlayRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const centerPromptRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const shelfStageRef = useRef<HTMLDivElement>(null);
  const progressCircleRef = useRef<SVGCircleElement>(null);

  // Horizontal overflow container & item refs (for smooth container-only scrolling)
  const shelfTrackRef = useRef<HTMLDivElement>(null);
  const shelfCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabBarRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Damped RAF physics refs
  const manualDoorsOpenRef = useRef(false);
  const lastStepRef = useRef(0);
  const lastZoneRef = useRef<'doors' | 'shelf' | 'customise' | 'craft'>('doors');

  const activeProduct = showcaseUnits[activeIndex] ?? showcaseUnits[0];
  const activeTheme = CROWN_THEMES[activeProduct.id] ?? CROWN_THEMES['eth-bs-studio-02'];
  const nextIndex = (activeIndex + 1) % showcaseUnits.length;
  const prevIndex = (activeIndex - 1 + showcaseUnits.length) % showcaseUnits.length;
  const nextProduct = showcaseUnits[nextIndex];

  const circleRadius = 24;
  const circleCircumference = 2 * Math.PI * circleRadius;

  // Pre-decode all 6 showcase hero & gallery images so horizontal 1–6 slides never stutter
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urls = new Set<string>();
    showcaseUnits.forEach((unit) => {
      urls.add(unit.image);
      unit.galleryImages?.forEach((g) => urls.add(g));
    });
    urls.forEach((src) => {
      const preImg = new window.Image();
      preImg.src = src;
      if (typeof preImg.decode === 'function') {
        preImg.decode().catch(() => {});
      }
    });
  }, [showcaseUnits]);

  // Smooth horizontal-only centering inside Shelf & Tab bar (never hijacks vertical window scroll!)
  useEffect(() => {
    const centerWithinContainer = (
      container: HTMLElement | null,
      item: HTMLElement | null
    ) => {
      if (!container || !item) return;
      if (container.scrollWidth <= container.clientWidth + 2) return;
      const targetLeft =
        item.offsetLeft - container.clientWidth / 2 + item.clientWidth / 2;
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
    };

    centerWithinContainer(shelfTrackRef.current, shelfCardRefs.current[activeIndex]);
    centerWithinContainer(tabBarRef.current, tabButtonRefs.current[activeIndex]);
  }, [activeIndex]);

  // 60FPS Smooth RAF Physics Loop (Zero React Re-renders During Scroll)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentDoor = 0;
    let currentShelf = 0;
    let currentCraft = 0;
    let lastScrollY = window.scrollY;
    let rafId = 0;

    const tick = () => {
      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY;

      // Only release manual open state when actively scrolling back to top from below
      if (scrollY < 8 && lastScrollY >= 8) {
        manualDoorsOpenRef.current = false;
      }
      lastScrollY = scrollY;

      // 1. Target vault progress
      let vProg = 0;
      if (vaultSectionRef.current) {
        const rect = vaultSectionRef.current.getBoundingClientRect();
        const scrollable = Math.max(rect.height - vh, 1);
        vProg = clamp(-rect.top / scrollable, 0, 1);
      }

      const targetDoor = manualDoorsOpenRef.current ? 1 : clamp(vProg / 0.34, 0, 1);
      const targetShelf = clamp(
        (Math.max(vProg, manualDoorsOpenRef.current ? 0.55 : 0) - 0.16) / 0.45,
        0,
        1
      );

      // 2. Target craft progress
      let targetCraft = 0;
      if (craftSectionRef.current) {
        const rect = craftSectionRef.current.getBoundingClientRect();
        const scrollable = Math.max(rect.height - vh, 1);
        targetCraft = clamp(-rect.top / scrollable, 0, 1);
      }

      // Smooth lerp toward target values (or instant if reduced-motion)
      const factor = prefersReducedMotion ? 1 : 0.15;
      currentDoor += (targetDoor - currentDoor) * factor;
      currentShelf += (targetShelf - currentShelf) * factor;
      currentCraft += (targetCraft - currentCraft) * factor;

      if (Math.abs(targetDoor - currentDoor) < 0.001) currentDoor = targetDoor;
      if (Math.abs(targetShelf - currentShelf) < 0.001) currentShelf = targetShelf;
      if (Math.abs(targetCraft - currentCraft) < 0.001) currentCraft = targetCraft;

      // Direct GPU transforms on Vault Doors (zero React re-renders)
      const angle = currentDoor * 104;
      const doorOpacity = currentDoor > 0.9 ? String(clamp((1 - currentDoor) / 0.1, 0, 1)) : '1';
      if (leftDoorRef.current) {
        leftDoorRef.current.style.transform = `rotateY(${-angle}deg) translateZ(0)`;
        leftDoorRef.current.style.opacity = doorOpacity;
      }
      if (rightDoorRef.current) {
        rightDoorRef.current.style.transform = `rotateY(${angle}deg) translateZ(0)`;
        rightDoorRef.current.style.opacity = doorOpacity;
      }
      if (doorsOverlayRef.current) {
        const doorsCleared = currentDoor > 0.85;
        doorsOverlayRef.current.style.pointerEvents = doorsCleared ? 'none' : 'auto';
        doorsOverlayRef.current.style.visibility = currentDoor > 0.98 ? 'hidden' : 'visible';
        doorsOverlayRef.current.setAttribute('aria-hidden', doorsCleared ? 'true' : 'false');
      }
      if (centerPromptRef.current) {
        const promptOp = clamp(1 - currentDoor * 2.4, 0, 1);
        centerPromptRef.current.style.opacity = String(promptOp);
        centerPromptRef.current.style.transform = `scale(${1 - currentDoor * 0.04}) translateZ(0)`;
        centerPromptRef.current.style.visibility = promptOp < 0.03 ? 'hidden' : 'visible';
        if (centerCardRef.current) {
          centerCardRef.current.style.pointerEvents = promptOp < 0.15 ? 'none' : 'auto';
        }
      }
      if (shelfStageRef.current) {
        shelfStageRef.current.style.transform = `scale(${0.95 + currentShelf * 0.05}) translateZ(0)`;
      }
      if (progressCircleRef.current) {
        progressCircleRef.current.style.strokeDashoffset = String(
          circleCircumference * (1 - currentCraft)
        );
      }

      // Discrete step & zone updates ONLY when crossing thresholds
      const nextStep =
        targetCraft < 0.24 ? 0 : targetCraft < 0.5 ? 1 : targetCraft < 0.76 ? 2 : 3;
      if (nextStep !== lastStepRef.current) {
        lastStepRef.current = nextStep;
        setActiveCraftStep(nextStep);
      }

      const craftTop = craftSectionRef.current?.getBoundingClientRect().top ?? 9999;
      const stageTop = stageSectionRef.current?.getBoundingClientRect().top ?? 9999;
      const nextZone: 'doors' | 'shelf' | 'customise' | 'craft' =
        craftTop < vh * 0.45
          ? 'craft'
          : stageTop < vh * 0.45
            ? 'customise'
            : vProg > 0.18 || manualDoorsOpenRef.current
              ? 'shelf'
              : 'doors';

      if (nextZone !== lastZoneRef.current) {
        lastZoneRef.current = nextZone;
        setActiveZone(nextZone);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [circleCircumference]);

  const switchCrown = useCallback(
    (targetIdx: number, scrollToStageSection = false) => {
      const nextUnit = showcaseUnits[targetIdx] ?? showcaseUnits[0];
      if (nextUnit) {
        const midIdx = Math.min(2, nextUnit.availableLengths.length - 1);
        setSelectedLength(nextUnit.availableLengths[midIdx] ?? nextUnit.availableLengths[0]);
        setSelectedColour(nextUnit.availableColours[0]);
        setActiveGalleryIdx(0);
        setAddedPulse(false);
      }
      setActiveIndex(targetIdx);
      if (scrollToStageSection && stageSectionRef.current) {
        stageSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [showcaseUnits]
  );

  // Smooth keyboard Left/Right switching across styles
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        switchCrown((activeIndex + 1) % showcaseUnits.length, false);
      } else if (e.key === 'ArrowLeft') {
        switchCrown((activeIndex - 1 + showcaseUnits.length) % showcaseUnits.length, false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, showcaseUnits.length, switchCrown]);

  const handleOpenVault = () => {
    manualDoorsOpenRef.current = true;
    if (vaultSectionRef.current) {
      const rect = vaultSectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const scrollable = Math.max(rect.height - window.innerHeight, 120);
      window.scrollTo({ top: sectionTop + Math.round(scrollable * 0.55), behavior: 'smooth' });
    }
  };

  const handleCloseVault = () => {
    manualDoorsOpenRef.current = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToStage = () => {
    manualDoorsOpenRef.current = true;
    stageSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToCraftStep = (stepIndex: number) => {
    if (!craftSectionRef.current) return;
    const sectionTop = craftSectionRef.current.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(craftSectionRef.current.offsetHeight - window.innerHeight, 1);
    const fractions = [0.06, 0.34, 0.62, 0.88];
    window.scrollTo({
      top: sectionTop + scrollable * (fractions[stepIndex] ?? 0.06),
      behavior: 'smooth',
    });
  };

  const handleAddActiveToBag = () => {
    onAddToCart(activeProduct, selectedLength, selectedColour, 1);
    setAddedPulse(true);
    window.setTimeout(() => setAddedPulse(false), 2600);
  };

  const gallery = activeProduct.galleryImages?.length
    ? activeProduct.galleryImages
    : [activeProduct.image];
  const displayImage = gallery[activeGalleryIdx] || activeProduct.image;

  const minLen = Math.min(...activeProduct.availableLengths);
  const maxLen = Math.max(...activeProduct.availableLengths);
  const lenRatio = maxLen > minLen ? (selectedLength - minLen) / (maxLen - minLen) : 0.5;

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Ethel Luxury Hair Studio, I would like a quote for:\n• Wig: ${activeProduct.name}\n• Length: ${selectedLength}"\n• Shade: ${selectedColour}\n• Lace: ${activeProduct.laceType}`
  );

  return (
    <div className="relative">
      {/* 4-STEP QUICK GUIDE RAIL (DESKTOP) */}
      <aside
        aria-label="Boutique Section Guide"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-1.5 bg-[#FBF8F5]/94 backdrop-blur-md border border-[#B89352]/35 rounded-xl p-2 shadow-[0_12px_30px_rgba(38,24,26,0.10)]"
      >
        {[
          { id: 'doors', label: '01 Doors', onClick: handleCloseVault },
          { id: 'shelf', label: '02 Shelf', onClick: handleOpenVault },
          { id: 'customise', label: '03 Customise', onClick: scrollToStage },
          { id: 'craft', label: '04 Craft', onClick: () => scrollToCraftStep(0) },
        ].map((stop) => {
          const isCurrent = activeZone === stop.id;
          return (
            <button
              key={stop.id}
              type="button"
              onClick={stop.onClick}
              className={`px-3 py-1.5 text-[11px] font-semibold rounded-lg text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer whitespace-nowrap ${
                isCurrent
                  ? 'bg-[#8F2D49] text-white'
                  : 'text-[#4A3538] hover:bg-[#F4ECE6] hover:text-[#26181A]'
              }`}
            >
              {stop.label}
            </button>
          );
        })}
      </aside>

      {/* =====================================================================
          ACT I & ACT II: DOUBLE BOUTIQUE DOORS & ILLUMINATED HAIR DISPLAY SHELF
      ===================================================================== */}
      <section
        id="atelier-vault"
        ref={vaultSectionRef}
        aria-label="Ethel Luxury Hair Boutique Showcase"
        className="relative min-h-[132vh] bg-[#14090C] text-[#FBF8F5]"
      >
        <div className="sticky top-16 sm:top-20 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] w-full overflow-hidden atelier-perspective">
          {/* ILLUMINATED HAIR DISPLAY SHELF */}
          <div
            ref={shelfStageRef}
            className="absolute inset-0 flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-4 sm:py-6 bg-[radial-gradient(circle_at_50%_20%,rgba(212,180,117,0.20)_0%,rgba(52,18,28,0.92)_48%,rgba(16,8,10,1)_90%)] will-change-transform"
          >
            {/* Shelf Header Controls */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <EthelCrownIcon className="w-5 h-5 text-[#D4B475]" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4B475] font-semibold">
                    Step 2 · Signature Hair Shelf
                  </p>
                  <p className="font-serif text-lg sm:text-xl text-[#FBF8F5] leading-tight">
                    Tap any wig 1–9 to scroll it into view
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => switchCrown(prevIndex, false)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#D4B475]/35 bg-white/5 hover:bg-white/15 text-xs font-medium text-[#F5E6C8] transition-colors duration-300 cursor-pointer min-h-[38px]"
                  aria-label="Previous wig"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                <span className="text-xs font-semibold text-[#E6D5B8] tabular-nums px-1.5">
                  {activeIndex + 1} / {showcaseUnits.length}
                </span>

                <button
                  type="button"
                  onClick={() => switchCrown(nextIndex, false)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#D4B475]/35 bg-white/5 hover:bg-white/15 text-xs font-medium text-[#F5E6C8] transition-colors duration-300 cursor-pointer min-h-[38px]"
                  aria-label="Next wig"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleCloseVault}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1A1012] bg-[#D4B475] hover:bg-[#E7C98F] rounded-lg transition-colors duration-300 cursor-pointer whitespace-nowrap min-h-[38px] ml-1"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Close Doors</span>
                </button>
              </div>
            </div>

            {/* ILLUMINATED DISPLAY PEDESTAL ROW */}
            <div className="relative z-10 flex-1 flex flex-col justify-center my-2">
              <div
                aria-hidden="true"
                className="mx-auto w-full max-w-6xl h-[2px] bg-gradient-to-r from-transparent via-[#D4B475]/75 to-transparent shadow-[0_0_20px_rgba(212,180,117,0.65)] mb-4 sm:mb-6"
              />

              <div
                ref={shelfTrackRef}
                className="relative flex items-end justify-start gap-4 sm:gap-5 overflow-x-auto pt-5 pb-5 px-4 scroll-smooth"
              >
                {showcaseUnits.map((unit, idx) => {
                  const isActive = idx === activeIndex;
                  const unitTheme = CROWN_THEMES[unit.id];
                  return (
                    <button
                      key={unit.id}
                      ref={(el) => {
                        shelfCardRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => switchCrown(idx, isActive)}
                      className={`group relative shrink-0 w-36 sm:w-40 xl:w-44 flex flex-col items-center will-change-transform transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4B475] ${
                        isActive
                          ? '-translate-y-2.5 scale-[1.06] opacity-100 z-10'
                          : 'opacity-80 hover:opacity-100 hover:-translate-y-1'
                      }`}
                      aria-label={`Select and inspect ${idx + 1}. ${unit.name}`}
                    >
                      <div
                        className={`w-full aspect-[3/4] rounded-t-xl overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] relative bg-[#1E0F14] ${
                          isActive
                            ? 'border-[#D4B475] shadow-[0_20px_42px_rgba(212,180,117,0.26)]'
                            : 'border-[#D4B475]/25 shadow-[0_10px_22px_rgba(0,0,0,0.45)]'
                        }`}
                      >
                        <ResilientImage
                          src={unit.image}
                          alt={unit.name}
                          fallbackTitle={unit.collectionLabel}
                          className={`w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isActive ? 'scale-105' : 'group-hover:scale-105'
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14090C]/95 via-[#14090C]/45 to-transparent"
                        />
                        <div className="absolute inset-x-0 bottom-2.5 px-2.5 text-center">
                          <span className="block font-serif text-base sm:text-lg font-semibold text-[#FBF8F5] leading-tight">
                            <span className="text-[#D4B475] mr-1 tabular-nums">{idx + 1}.</span>
                            {unitTheme?.shortName || unit.collectionLabel}
                          </span>
                          <span className="block text-[10px] uppercase tracking-[0.14em] text-[#D4B475] mt-0.5">
                            {isActive ? 'Click to Customise' : 'Tap to Select'}
                          </span>
                        </div>
                      </div>

                      <div
                        aria-hidden="true"
                        className={`w-[105%] h-2 rounded-b-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive
                            ? 'bg-gradient-to-r from-[#8C6D3F] via-[#F2D99C] to-[#8C6D3F]'
                            : 'bg-gradient-to-r from-[#3D2B24] via-[#7A5D3B] to-[#3D2B24]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div
                aria-hidden="true"
                className="mx-auto w-full max-w-6xl h-2.5 rounded-sm bg-gradient-to-r from-transparent via-[#D4B475]/50 to-transparent border-t border-[#F5E6C8]/35 shadow-[0_12px_28px_rgba(0,0,0,0.6)]"
              />
            </div>

            {/* Bottom Bar */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4B475]/20 pt-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#D4B475] font-semibold shrink-0">
                  Selected:
                </span>
                <span className="font-serif text-base sm:text-xl text-white truncate">
                  {activeProduct.name}
                </span>
              </div>

              <button
                type="button"
                onClick={scrollToStage}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-lg transition-colors duration-300 cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                <span>Customise Selected Wig</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* DOUBLE BOUTIQUE DOORS (DIRECT 60FPS GPU RAF LERP) */}
          <div
            ref={doorsOverlayRef}
            aria-hidden="false"
            className="absolute inset-0 z-30 flex atelier-preserve-3d"
          >
            {/* LEFT DOOR */}
            <div
              ref={leftDoorRef}
              onClick={handleOpenVault}
              style={{ transformOrigin: 'left center' }}
              className="relative w-1/2 h-full atelier-backface-hidden will-change-transform cursor-pointer bg-gradient-to-br from-[#241016] via-[#170A0D] to-[#110709] border-r border-[#D4B475]/45 shadow-[inset_-14px_0_36px_rgba(0,0,0,0.6)] overflow-hidden"
            >
              <div className="absolute inset-4 sm:inset-8 border border-[#D4B475]/20 pointer-events-none" />
              <div className="absolute inset-7 sm:inset-12 border border-[#D4B475]/10 pointer-events-none" />
              <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-3 sm:w-3.5 h-32 sm:h-44 rounded-full bg-gradient-to-r from-[#8C6D3F] via-[#F6E4B6] to-[#9E7B47] shadow-[0_10px_24px_rgba(0,0,0,0.65)] border border-[#FFF4D6]/35" />
              </div>
            </div>

            {/* RIGHT DOOR */}
            <div
              ref={rightDoorRef}
              onClick={handleOpenVault}
              style={{ transformOrigin: 'right center' }}
              className="relative w-1/2 h-full atelier-backface-hidden will-change-transform cursor-pointer bg-gradient-to-bl from-[#241016] via-[#170A0D] to-[#110709] border-l border-[#D4B475]/45 shadow-[inset_14px_0_36px_rgba(0,0,0,0.6)] overflow-hidden"
            >
              <div className="absolute inset-4 sm:inset-8 border border-[#D4B475]/20 pointer-events-none" />
              <div className="absolute inset-7 sm:inset-12 border border-[#D4B475]/10 pointer-events-none" />
              <div className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-3 sm:w-3.5 h-32 sm:h-44 rounded-full bg-gradient-to-r from-[#9E7B47] via-[#F6E4B6] to-[#8C6D3F] shadow-[0_10px_24px_rgba(0,0,0,0.65)] border border-[#FFF4D6]/35" />
              </div>
            </div>

            {/* WELCOMING CENTER MEDALLION & PROMPT */}
            <div
              ref={centerPromptRef}
              className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center pointer-events-none will-change-transform"
            >
              <div className="mb-4 w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#D4B475]/75 bg-[#FBF8F5] p-1.5 shadow-[0_0_45px_rgba(212,180,117,0.3)] overflow-hidden flex items-center justify-center">
                <img
                  src={BRAND_LOGO_URL}
                  alt="Ethel Luxury Hair Studio"
                  className="w-full h-full object-contain"
                />
              </div>

              <div
                ref={centerCardRef}
                className="max-w-lg bg-[#14090C]/90 backdrop-blur-md border border-[#D4B475]/45 rounded-2xl px-6 sm:px-9 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] pointer-events-auto"
              >
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#D4B475] font-semibold">
                  100% Virgin Human Hair Studio
                </p>
                <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#FBF8F5] leading-[1.08] text-balance">
                  Luxury Wigs That Feel Like Your{' '}
                  <span className="italic text-[#D4B475]">Crown</span>
                </h1>
                <p className="mt-2.5 text-xs sm:text-sm text-[#E6D5B8] leading-relaxed">
                  Open the boutique doors below to explore each style from shelf to finish — scroll
                  down or tap directly anytime.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenVault}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-[#1A1012] bg-[#D4B475] hover:bg-[#E7C98F] rounded-lg transition-colors duration-300 cursor-pointer min-h-[44px] whitespace-nowrap"
                  >
                    <DoorOpen className="w-4 h-4" />
                    <span>Open Boutique Doors</span>
                  </button>
                  <button
                    type="button"
                    onClick={onGoToShop}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#FBF8F5] border border-[#D4B475]/45 hover:bg-white/10 rounded-lg transition-colors duration-300 cursor-pointer min-h-[44px] whitespace-nowrap"
                  >
                    <span>Shop All Wigs</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT III: HORIZONTAL 1–9 SCROLLING WIG STAGE & CUSTOMISER
      ===================================================================== */}
      <section
        id="couture-stage"
        ref={stageSectionRef}
        aria-label="Customise Selected Wig"
        className="relative py-14 sm:py-20 bg-[#FBF8F5] border-b border-[#B89352]/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Numbered 1–9 Style Switcher Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-7 border-b border-[#B89352]/20">
            <div ref={tabBarRef} className="relative flex items-center gap-2 overflow-x-auto pb-1 scroll-smooth">
              <button
                type="button"
                onClick={() => switchCrown(prevIndex, false)}
                className="p-2.5 rounded-lg border border-[#B89352]/35 bg-white hover:border-[#8F2D49] text-[#26181A] transition-colors duration-300 cursor-pointer shrink-0 min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Previous wig style"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              {showcaseUnits.map((unit, idx) => {
                const isSelected = idx === activeIndex;
                const shortLabel = CROWN_THEMES[unit.id]?.shortName || unit.collectionLabel;
                return (
                  <button
                    key={unit.id}
                    ref={(el) => {
                      tabButtonRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => switchCrown(idx, false)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                      isSelected
                        ? 'bg-[#26181A] text-[#FBF8F5] border-[#26181A] shadow-sm'
                        : 'bg-white text-[#4A3538] border-[#B89352]/25 hover:border-[#8F2D49]'
                    }`}
                  >
                    <span className="tabular-nums mr-1 opacity-75">{idx + 1}.</span>
                    {shortLabel}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => switchCrown(nextIndex, false)}
                className="p-2.5 rounded-lg border border-[#B89352]/35 bg-white hover:border-[#8F2D49] text-[#26181A] transition-colors duration-300 cursor-pointer shrink-0 min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Next wig style"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleOpenVault}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D3F] hover:text-[#8F2D49] transition-colors duration-300 cursor-pointer self-start lg:self-center whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Back to Display Shelf</span>
            </button>
          </div>

          {/* 2-Column Customiser */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* LEFT 6 COLS: SILKY 1–9 HORIZONTAL PORTRAIT CAROUSEL */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative w-full max-w-[450px]">
                <div className="relative rounded-2xl overflow-hidden bg-[#F4ECE6] border border-[#B89352]/30 shadow-[0_24px_54px_rgba(38,24,26,0.10)]">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <div
                      data-testid="customiser-hair-track"
                      style={{
                        transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
                      }}
                      className="flex h-full w-full will-change-transform transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      {showcaseUnits.map((unit, idx) => {
                        const isCurrent = idx === activeIndex;
                        const slideImg = isCurrent ? displayImage : unit.image;
                        return (
                          <div
                            key={unit.id}
                            className="w-full h-full shrink-0 relative overflow-hidden"
                          >
                            <img
                              src={slideImg}
                              alt={`${unit.name} — style ${idx + 1}`}
                              loading="eager"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-cover transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                isCurrent ? 'scale-100' : 'scale-[0.97]'
                              } ${unit.imagePosition || 'object-top'}`}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clean Right Length Gauge */}
                  <div
                    aria-hidden="true"
                    className="absolute right-3 top-6 bottom-6 z-20 w-10 flex flex-col justify-between items-end pointer-events-none"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FBF8F5] bg-[#26181A]/80 px-1.5 py-0.5 tabular-nums">
                      Top
                    </span>
                    <div className="flex-1 w-px bg-white/45 my-2 relative self-end mr-3">
                      <div
                        style={{ height: `${35 + lenRatio * 65}%` }}
                        className="w-[2px] bg-[#D4B475] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] relative"
                      >
                        <span className="absolute -bottom-2.5 right-2 bg-[#8F2D49] text-white text-[10px] font-semibold px-1.5 py-0.5 tabular-nums whitespace-nowrap shadow">
                          {selectedLength}&quot;
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FBF8F5] bg-[#26181A]/80 px-1.5 py-0.5 tabular-nums">
                      Ends
                    </span>
                  </div>
                </div>

                {/* Simple Photo Thumbnails */}
                {gallery.length > 1 && (
                  <div className="mt-4 flex items-center justify-center gap-2.5">
                    {gallery.map((imgUrl, idx) => (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        onClick={() => setActiveGalleryIdx(idx)}
                        className={`relative w-14 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                          activeGalleryIdx === idx
                            ? 'border-[#8F2D49] shadow-sm'
                            : 'border-[#B89352]/25 opacity-75 hover:opacity-100'
                        }`}
                        aria-label={`View photo ${idx + 1} of ${activeProduct.name}`}
                      >
                        <ResilientImage
                          src={imgUrl}
                          alt={`${activeProduct.name} photo ${idx + 1}`}
                          fallbackTitle={activeProduct.collectionLabel}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT 6 COLS: CLEAR STEP-BY-STEP CUSTOMISER */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold">
                <span>{activeProduct.collectionLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProduct.availability}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProduct.laceType}</span>
              </div>

              <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl font-semibold text-[#26181A] leading-[1.08] text-balance transition-opacity duration-500">
                {activeTheme.shortName}
              </h2>

              <p className="mt-1 font-serif italic text-xl text-[#8F2D49]">
                {activeProduct.name}
              </p>

              <p className="mt-3.5 text-sm sm:text-base text-[#4A3538] leading-relaxed max-w-xl">
                {activeProduct.shortDescription}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4 py-4 border-y border-[#B89352]/25">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-[#8C6D3F]">
                    Fullness
                  </span>
                  <span className="mt-0.5 block text-xs sm:text-sm font-semibold text-[#26181A] tabular-nums">
                    {activeProduct.density}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-[#8C6D3F]">
                    Fit Style
                  </span>
                  <span className="mt-0.5 block text-xs sm:text-sm font-semibold text-[#26181A]">
                    {activeProduct.styleCategory}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-[#8C6D3F]">
                    Price
                  </span>
                  <span className="mt-0.5 block text-xs sm:text-sm font-semibold text-[#8F2D49]">
                    Quote on Enquiry
                  </span>
                </div>
              </div>

              {/* 1. Pick Length */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#26181A]">
                    1. Pick Hair Length
                  </span>
                  <span className="text-xs font-semibold text-[#8F2D49] tabular-nums">
                    {selectedLength}&quot; selected
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.availableLengths.map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => setSelectedLength(len)}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer tabular-nums min-h-[40px] ${
                        selectedLength === len
                          ? 'bg-[#8F2D49] text-white border-[#8F2D49]'
                          : 'bg-white text-[#26181A] border-[#B89352]/35 hover:border-[#8F2D49]'
                      }`}
                    >
                      {len}&quot;
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Pick Shade */}
              <div className="mt-5">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#26181A] mb-2">
                  2. Pick Hair Shade
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {activeProduct.availableColours.map((col) => {
                    const hex = SHADE_SWATCHES[col] || '#1C1615';
                    const isActiveCol = selectedColour === col;
                    return (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setSelectedColour(col)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer min-h-[40px] ${
                          isActiveCol
                            ? 'bg-[#26181A] text-white border-[#26181A]'
                            : 'bg-white text-[#26181A] border-[#B89352]/35 hover:border-[#26181A]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: hex }}
                          className="w-3.5 h-3.5 rounded-full border border-white/40 shrink-0"
                        />
                        <span>{col}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Clear Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddActiveToBag}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-lg shadow-[0_10px_24px_rgba(143,45,73,0.22)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] cursor-pointer min-h-[46px] whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{addedPulse ? 'Added to Bag' : 'Add to Bag'}</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#1F7A4C] bg-white hover:bg-[#1F7A4C]/5 border border-[#1F7A4C]/40 rounded-lg transition-colors duration-300 cursor-pointer min-h-[46px] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask Price on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => onViewProduct(activeProduct)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-xs font-semibold text-[#26181A] border border-[#B89352]/40 hover:border-[#26181A] bg-white rounded-lg transition-colors duration-300 cursor-pointer min-h-[46px] whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Full Details</span>
                </button>
              </div>

              {addedPulse && (
                <div className="mt-3 flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#F4ECE6] border border-[#B89352]/40 text-xs text-[#26181A]">
                  <span>
                    Added {activeTheme.shortName} ({selectedLength}&quot; · {selectedColour}) to your
                    bag.
                  </span>
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="font-semibold text-[#8F2D49] underline cursor-pointer shrink-0"
                  >
                    Open Bag
                  </button>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-[#B89352]/20 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => scrollToCraftStep(0)}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8F2D49] hover:text-[#26181A] transition-colors duration-300 cursor-pointer"
                >
                  <span>See How It&apos;s Crafted (4 Steps)</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => switchCrown(nextIndex, false)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B5356] hover:text-[#26181A] transition-colors duration-300 cursor-pointer"
                >
                  <span>Next Style: {CROWN_THEMES[nextProduct.id]?.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT IV: GENTLE 4-STEP CRAFTSMANSHIP JOURNEY
      ===================================================================== */}
      <section
        id="strand-to-crown"
        ref={craftSectionRef}
        aria-label="How Every Ethel Wig Is Crafted"
        style={{ backgroundColor: activeTheme.darkBg }}
        className="relative min-h-[190vh] text-[#FBF8F5] transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      >
        <div className="sticky top-16 sm:top-20 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] w-full overflow-y-auto lg:overflow-hidden flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-4 sm:py-7">
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at 30% 50%, ${activeTheme.glowColor} 0%, transparent 62%)`,
            }}
            className="pointer-events-none absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          />

          {/* Top Bar */}
          <div className="relative z-20 max-w-7xl w-full mx-auto flex items-center justify-between gap-4 shrink-0">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4B475] font-semibold">
                {activeTheme.shortName} · Step {activeCraftStep + 1} of 4
              </span>
              <p className="text-[11px] text-[#C7B3B6] hidden sm:block">
                Scroll gently or tap any step card to preview the craft
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => switchCrown(prevIndex, false)}
                className="px-3 py-1.5 text-xs font-medium text-[#E6D5B8] border border-[#D4B475]/30 hover:border-[#D4B475] rounded-lg transition-colors duration-300 cursor-pointer whitespace-nowrap"
              >
                ← Prev Wig
              </button>
              <button
                type="button"
                onClick={() => switchCrown(nextIndex, false)}
                className="px-3 py-1.5 text-xs font-medium text-[#1A1012] bg-[#D4B475] hover:bg-[#E7C98F] rounded-lg transition-colors duration-300 cursor-pointer whitespace-nowrap"
              >
                Next Wig →
              </button>
            </div>
          </div>

          {/* MAIN SPLIT STAGE */}
          <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-14 items-center my-auto py-3">
            {/* LEFT 6 COLS: HORIZONTAL 1–6 SCROLLING CRAFT TRACK */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-[250px] sm:max-w-[330px] lg:max-w-[430px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#D4B475]/35 bg-[#12070A] shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
                <div
                  data-testid="craft-hair-track"
                  style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
                  className="flex h-full w-full will-change-transform transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  {showcaseUnits.map((unit, idx) => {
                    const unitGallery = unit.galleryImages?.length
                      ? unit.galleryImages
                      : [unit.image];
                    const hasDetailPhoto = Boolean(unitGallery[1]);
                    const showDetail = idx === activeIndex && activeCraftStep >= 2 && hasDetailPhoto;
                    const scaleClass =
                      activeCraftStep === 0
                        ? 'scale-115 brightness-95'
                        : activeCraftStep === 1
                          ? 'scale-108 brightness-95'
                          : activeCraftStep === 2
                            ? 'scale-104 brightness-100'
                            : 'scale-100 brightness-105';
                    return (
                      <div key={unit.id} className="w-full h-full shrink-0 relative overflow-hidden">
                        <img
                          src={unitGallery[0]}
                          alt={`${unit.name} step ${activeCraftStep + 1}`}
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${scaleClass}`}
                        />
                        {hasDetailPhoto && (
                          <img
                            src={unitGallery[1]}
                            alt={`${unit.name} finish view`}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${scaleClass} ${
                              showDetail ? 'opacity-100' : 'opacity-0'
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Step 01 Overlay: Soft Silk Sweep */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    activeCraftStep === 0 ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="animate-ethel-silk-beam absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#D4B475]/25 to-transparent" />
                </div>

                {/* Step 02 Overlay: Clean Subtle Lace Pattern */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    activeCraftStep === 1 ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <svg viewBox="0 0 400 500" className="w-full h-full">
                    <defs>
                      <pattern
                        id="ethel-hd-lace-grid"
                        width="16"
                        height="16"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 8 0 L 16 8 L 8 16 L 0 8 Z"
                          fill="none"
                          stroke="#D4B475"
                          strokeWidth="0.6"
                          strokeOpacity="0.4"
                        />
                      </pattern>
                    </defs>
                    <ellipse
                      cx="200"
                      cy="125"
                      rx="135"
                      ry="90"
                      fill="url(#ethel-hd-lace-grid)"
                      stroke="#F5E6C8"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                  </svg>
                </div>

                {/* Bottom Scrim & Active Step Label */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#12070A] via-[#12070A]/75 to-transparent">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#D4B475] font-semibold">
                        Step {CRAFT_CHAPTERS[activeCraftStep].step} of 04
                      </span>
                      <p className="font-serif text-lg sm:text-xl text-white leading-tight mt-0.5">
                        {CRAFT_CHAPTERS[activeCraftStep].title}
                      </p>
                    </div>
                    {activeCraftStep === 3 && (
                      <Sparkles className="w-5 h-5 text-[#D4B475] shrink-0" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 6 COLS: EASY CLICKABLE 4-STEP CARDS + STEP BUTTONS */}
            <div className="lg:col-span-6 space-y-2.5 sm:space-y-3">
              {CRAFT_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeCraftStep;
                const isDone = idx < activeCraftStep;
                return (
                  <button
                    key={chapter.step}
                    type="button"
                    onClick={() => scrollToCraftStep(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer block ${
                      isActive
                        ? 'bg-white/10 border-[#D4B475] shadow-[0_12px_28px_rgba(0,0,0,0.28)]'
                        : 'bg-white/[0.03] border-white/10 opacity-75 hover:opacity-100 hover:border-[#D4B475]/45'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 w-7 h-7 rounded-md text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#D4B475] text-[#1A1012]'
                            : isDone
                              ? 'bg-[#8F2D49] text-white'
                              : 'bg-white/10 text-[#E6D5B8]'
                        }`}
                      >
                        {isDone ? <Check className="w-3.5 h-3.5" /> : chapter.step}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3
                          className={`font-serif text-lg sm:text-xl font-semibold transition-colors duration-300 ${
                            isActive ? 'text-white' : 'text-[#E6D5B8]'
                          }`}
                        >
                          {chapter.title}
                        </h3>
                        {isActive && (
                          <p className="mt-1 text-xs sm:text-sm text-[#F5E6C8]/90 leading-relaxed max-w-lg">
                            {chapter.getBody(activeProduct, activeTheme)}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}

              {/* Easy Click Navigation Controls */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                {activeCraftStep > 0 && (
                  <button
                    type="button"
                    onClick={() => scrollToCraftStep(activeCraftStep - 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#E6D5B8] border border-[#D4B475]/35 hover:bg-white/10 rounded-lg transition-colors duration-300 cursor-pointer min-h-[40px]"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span>Previous Step</span>
                  </button>
                )}

                {activeCraftStep < 3 ? (
                  <button
                    type="button"
                    onClick={() => scrollToCraftStep(activeCraftStep + 1)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-[#1A1012] bg-[#D4B475] hover:bg-[#E7C98F] rounded-lg transition-colors duration-300 cursor-pointer min-h-[40px]"
                  >
                    <span>Next Step</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => switchCrown(nextIndex, true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1A1012] bg-[#D4B475] hover:bg-[#E7C98F] rounded-lg transition-colors duration-300 cursor-pointer min-h-[42px] whitespace-nowrap"
                  >
                    <span>Explore Next Wig: {CROWN_THEMES[nextProduct.id]?.shortName}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={scrollToStage}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#E6D5B8] hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  <span>Back to Customiser</span>
                </button>
              </div>
            </div>
          </div>

          {/* BOTTOM FLOATING QUICK-ADD ANCHOR */}
          <div className="relative z-20 max-w-7xl w-full mx-auto flex items-center justify-between gap-4 pt-2 shrink-0">
            <span className="text-[11px] text-[#C7B3B6] hidden sm:inline">
              Scroll up anytime to rewind · Continue down to browse all styles
            </span>

            <div className="ml-auto flex items-center gap-3 bg-[#1A0E12]/92 backdrop-blur-md border border-[#D4B475]/45 rounded-xl p-2 pr-3 shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
              <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                <svg className="w-12 h-12 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
                  <circle
                    cx="28"
                    cy="28"
                    r={circleRadius}
                    fill="none"
                    stroke="rgba(212,180,117,0.22)"
                    strokeWidth="2.5"
                  />
                  <circle
                    ref={progressCircleRef}
                    cx="28"
                    cy="28"
                    r={circleRadius}
                    fill="none"
                    stroke="#D4B475"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={circleCircumference}
                    strokeDashoffset={circleCircumference}
                  />
                </svg>
                <div className="absolute inset-1.5 rounded-full overflow-hidden border border-white/15">
                  <ResilientImage
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    fallbackTitle={activeTheme.shortName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="min-w-0">
                <p className="font-serif text-sm font-semibold text-white truncate max-w-[120px]">
                  {activeTheme.shortName}
                </p>
                <p className="text-[11px] text-[#D4B475] tabular-nums">{selectedLength}&quot;</p>
              </div>

              <button
                type="button"
                onClick={handleAddActiveToBag}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#8F2D49] hover:bg-[#74223A] text-white text-xs font-semibold transition-colors duration-300 cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Quick Add</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
