# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Koníček 🐴, „Tinder pro koně“: jen frontend, bez backendu. Zadání je v `podklady/brief.md`, skica v `podklady/skica.png`.
Před prací na UI si přečti obojí. Složku `podklady/` nemaž ani nepřesouvej.

## Příkazy (jen npm)

- `npm run dev` spustí dev server, `npm run build` udělá `tsc -b` + vite build. Linter záměrně není.
- `npm test` spustí všechny testy, `npx vitest run src/lib/x.test.ts` jeden soubor, `-t "název"` testy podle názvu.
- `npm run format` / `npm run format:check` (Prettier + plugin na řazení Tailwind tříd).

## Pravidla

- Funkční komponenty s pojmenovaným exportem, jedna komponenta na soubor v `src/components/`.
- Logika bez Reactu patří do `src/lib/` a má vedle sebe test `*.test.ts`.
- Texty v UI česky a s humorem (koňské hříčky), kód anglicky.
- Barvy, fonty a zaoblení jen z design tokenů v `@theme` v `src/index.css`, žádné natvrdo zadané hodnoty.
- Žádné nové závislosti bez zeptání. Stack: React 19, TS, Vite, Tailwind v4, `motion`, Vitest.
- Než řekneš „hotovo“, musí projít `npm run build` i `npm test`.
- Commity malé, zprávy česky v rozkazovacím způsobu („Přidej kartu koně“).

## Jak to drží pohromadě

- Tailwind v4 jde přes `@tailwindcss/vite`. Neexistuje `tailwind.config.js`, téma je jen v CSS.
- Vitest má konfiguraci v bloku `test` ve `vite.config.ts` a běží v jsdom (funguje `localStorage`). Testing Library není.
- Data jsou v `podklady/kone.json`: `{ id, name, age, breed, distanceKm, likesYou, bio, interests, photo }`.
  `photo` je cesta relativní k `podklady/` (`kone/bara.svg`).
- Shoda = ♥ koni s `likesYou: true`. Shody a viděné koně se ukládají do `localStorage`.
- Design: teplé barvy, font s charakterem, **žádný fialový gradient**. Primárně mobil.
  Ovládání tažením (myš i prst), tlačítky ✕/♥ a šipkami. Respektuj `prefers-reduced-motion` a čtečky.
- Checkpointy workshopu jsou ve větvích `origin/krok-1` až `krok-6`. Git na Windows převádí konce řádků na CRLF,
  takže po checkoutu může `format:check` hlásit skoro všechny soubory.
