import type { Ref } from "react";

type HeaderProps = {
  matchCount: number;
  onShowMatches: () => void;
  matchesButtonRef?: Ref<HTMLButtonElement>;
};

export function Header({
  matchCount,
  onShowMatches,
  matchesButtonRef,
}: HeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between gap-3">
      <h1 className="font-display text-carrot-600 text-3xl font-black tracking-tight">
        <span aria-hidden="true">🐴 </span>Koníček
      </h1>
      <button
        type="button"
        ref={matchesButtonRef}
        onClick={onShowMatches}
        className="bg-milk text-ink shadow-button focus-visible:ring-carrot-400 focus-visible:ring-offset-cream rounded-full px-3 py-1.5 text-sm font-extrabold whitespace-nowrap ring-2 ring-rose-400 transition-transform focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:outline-none motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95"
      >
        <span aria-hidden="true">💘 </span>Shody ({matchCount})
      </button>
    </header>
  );
}
