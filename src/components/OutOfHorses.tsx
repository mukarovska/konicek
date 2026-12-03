import { useEffect, useRef } from "react";

type OutOfHorsesProps = {
  matchCount: number;
  onRestart: () => void;
};

function matchSummary(count: number): string {
  if (count === 0) return "Shoda zatím žádná, ale hlavu nevěš. Ani hřívu.";
  if (count === 1) return "Odnášíš si 1 shodu. Kvalita před kvantitou!";
  if (count < 5) return `Odnášíš si ${count} shody. Pěkný úlovek!`;
  return `Odnášíš si ${count} shod. Ty jsi ale koňská hvězda!`;
}

export function OutOfHorses({ matchCount, onRestart }: OutOfHorsesProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The card and its buttons just vanished, so give focus a new home.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section
      aria-labelledby="out-title"
      className="rounded-card bg-milk shadow-card ring-hay-200 motion-safe:animate-card-in flex h-full flex-col items-center justify-center gap-4 px-6 py-8 text-center ring-2"
    >
      <p aria-hidden="true" className="text-7xl whitespace-nowrap">
        🐴💨
      </p>
      <h2
        id="out-title"
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-carrot-600 text-4xl leading-none font-black tracking-tight outline-none"
      >
        Došli koně!
      </h2>
      <p className="text-lg leading-snug">
        Prohledala jsi celou stáj. Teď už zbývá jen seno a sny.
      </p>
      <p className="text-ink-soft font-semibold">{matchSummary(matchCount)}</p>
      <button
        type="button"
        onClick={onRestart}
        className="text-milk bg-carrot-500 shadow-button ring-carrot-600 focus-visible:ring-offset-milk mt-2 rounded-full px-7 py-3 text-lg font-extrabold ring-2 transition-transform focus-visible:ring-4 focus-visible:ring-rose-400 focus-visible:ring-offset-4 focus-visible:outline-none motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95"
      >
        Začít znovu
      </button>
    </section>
  );
}
