type ActionButtonsProps = {
  horseName: string;
  onNope: () => void;
  onLike: () => void;
};

const baseButton =
  "grid place-items-center rounded-full transition-transform focus-visible:ring-4 focus-visible:ring-carrot-400 focus-visible:ring-offset-4 focus-visible:ring-offset-cream focus-visible:outline-none motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-90";

export function ActionButtons({
  horseName,
  onNope,
  onLike,
}: ActionButtonsProps) {
  return (
    <div className="flex shrink-0 items-center justify-center gap-10">
      <button
        type="button"
        onClick={onNope}
        aria-label={`Ne, ${horseName} mě netáhne`}
        title="Ne, cválej dál"
        className={`${baseButton} bg-milk text-ink-soft shadow-button ring-hay-400 size-18 ring-2`}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-8"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <button
        type="button"
        onClick={onLike}
        aria-label={`Ano, ${horseName} se mi líbí`}
        title="Íhaha, líbí se mi!"
        className={`${baseButton} text-milk shadow-heart size-18 bg-rose-500 ring-2 ring-rose-600`}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-8"
          fill="currentColor"
        >
          <path d="M12 21s-7.5-4.6-9.6-9.3C1 8.5 3 4.5 6.9 4.5c2.2 0 3.7 1.2 5.1 3 1.4-1.8 2.9-3 5.1-3 3.9 0 5.9 4 4.5 7.2C19.5 16.4 12 21 12 21z" />
        </svg>
      </button>
    </div>
  );
}
