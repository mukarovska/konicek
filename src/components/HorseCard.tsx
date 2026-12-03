import type { Horse } from "../data/horses";
import { publicUrl } from "../lib/assets";
import { formatDistance, formatNumber } from "../lib/format";

const tagColors = [
  "border-hay-400 bg-hay-100",
  "border-carrot-400 bg-carrot-100",
  "border-rose-400 bg-rose-100",
];

type HorseCardProps = {
  horse: Horse;
};

export function HorseCard({ horse }: HorseCardProps) {
  const headingId = `horse-${horse.id}-name`;

  return (
    <article
      aria-labelledby={headingId}
      className="rounded-card bg-milk shadow-card ring-hay-200 motion-safe:animate-card-in flex min-h-0 flex-1 flex-col overflow-hidden ring-2"
    >
      <div className="border-hay-400 bg-hay-100 relative min-h-40 flex-1 overflow-hidden border-b-2 border-dashed">
        {/* Blurred copy fills the letterbox so the contained photo never crops the horse. */}
        <img
          src={publicUrl(horse.photo)}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl"
        />
        <img
          src={publicUrl(horse.photo)}
          alt={`${horse.name}, ${horse.breed}`}
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>

      <div className="px-5 pt-4 pb-5">
        <h2
          id={headingId}
          className="font-display text-ink text-4xl leading-none font-black tracking-tight"
        >
          {horse.name},{" "}
          <span className="text-carrot-600">{formatNumber(horse.age)}</span>
        </h2>
        <p className="text-ink-soft mt-1.5 font-semibold">
          {horse.breed} · {formatDistance(horse.distanceKm)}
        </p>
        <hr className="border-hay-200 my-3 border-t-2" />
        <p className="leading-snug">{horse.bio}</p>
        <ul aria-label="Zájmy" className="mt-3 flex flex-wrap gap-2">
          {horse.interests.map((interest, i) => (
            <li
              key={interest}
              className={`text-ink rounded-full border-2 px-3 py-0.5 text-sm font-bold ${tagColors[i % tagColors.length]}`}
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
