import { useEffect, useRef } from "react";
import type { Horse } from "../data/horses";
import { publicUrl } from "../lib/assets";

type MatchesScreenProps = {
  matches: Horse[];
  onBack: () => void;
};

/** Dashed "room for more love" circles after the matches, as in the sketch. */
const PLACEHOLDER_COUNT = 2;

const circle = "size-24 rounded-full border-4";

export function MatchesScreen({ matches, onBack }: MatchesScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // A whole new screen appeared, so tell keyboard and screen reader users.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section
      aria-labelledby="matches-title"
      className="motion-safe:animate-card-in flex min-h-0 flex-1 flex-col gap-5"
    >
      <button
        type="button"
        onClick={onBack}
        className="text-ink-soft hover:text-ink focus-visible:ring-carrot-400 -ml-2 self-start rounded-full px-2 py-1 font-bold focus-visible:ring-4 focus-visible:outline-none"
      >
        <span aria-hidden="true">← </span>Zpět
        <span className="sr-only"> na koně</span>
      </button>

      <h2
        id="matches-title"
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-ink text-4xl leading-none font-black tracking-tight outline-none"
      >
        Tvoje shody
      </h2>

      {matches.length === 0 ? (
        <div className="rounded-card border-hay-400 bg-milk/60 text-ink-soft border-4 border-dashed px-6 py-8 text-center text-lg font-semibold">
          <p>Zatím žádná shoda… Swipuj dál!</p>
          <p aria-hidden="true" className="mt-2 text-4xl">
            🐴💔
          </p>
          <p className="mt-2 text-base">
            Láska kvapem nechodí. Ale cvalem by mohla.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-3 gap-x-3 gap-y-5 overflow-y-auto pb-2">
          {matches.map((horse) => (
            <li key={horse.id} className="flex flex-col items-center gap-2">
              <img
                src={publicUrl(horse.photo)}
                alt=""
                draggable={false}
                className={`${circle} bg-hay-100 shadow-button border-rose-400 object-cover`}
              />
              <span className="text-ink text-center leading-tight font-extrabold">
                {horse.name}
              </span>
            </li>
          ))}
          {Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => (
            <li
              key={`placeholder-${i}`}
              aria-hidden="true"
              className="flex flex-col items-center"
            >
              <span className={`${circle} border-hay-400 border-dashed`} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
