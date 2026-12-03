type HeaderProps = {
  matchCount: number;
};

export function Header({ matchCount }: HeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between gap-3">
      <h1 className="font-display text-carrot-600 text-3xl font-black tracking-tight">
        <span aria-hidden="true">🐴 </span>Koníček
      </h1>
      <p className="bg-milk text-ink shadow-button rounded-full px-3 py-1.5 text-sm font-extrabold ring-2 ring-rose-400">
        <span aria-hidden="true">💘 </span>Shody ({matchCount})
      </p>
    </header>
  );
}
