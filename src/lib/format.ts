const numberFormat = new Intl.NumberFormat("cs-CZ", {
  maximumFractionDigits: 1,
});

/** Formats a number Czech-style, e.g. 3200 → "3 200", 0.5 → "0,5". */
export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

/** Human-friendly distance: meters under 1 km, kilometers otherwise. */
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${formatNumber(Math.round(km * 1000))} m od tebe`;
  }
  return `${formatNumber(km)} km od tebe`;
}
