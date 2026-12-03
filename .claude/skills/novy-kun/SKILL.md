---
name: novy-kun
description: Přidá do Koníčka nového koně podle popisu uživatelky. Vymyslí český profil (vtipné bio do 90 znaků, 3 zájmy), nakreslí SVG portrét ve stylu ostatních koní v public/kone/ a zapíše ho do src/data/horses.ts. Použij, když chce přidat, vymyslet nebo nakreslit nového koně.
argument-hint: "[popis koně, např. „líná fjordská klisna, co miluje jógu“]"
---

# Nový kůň do stáje 🐴

Popis od uživatelky: **$ARGUMENTS**

Když je popis prázdný, zeptej se na něj jednou větou („Jakého koníčka chceš? Stačí pár slov.“).
Všechno ostatní si domysli sama a na konci řekni, co jsi vymyslela.

## 1. Rozhlédni se

- Přečti `src/data/horses.ts`: typ `Horse` a už existující koně. Nový kůň nesmí mít stejné
  `id`, jméno ani podobný vtip jako někdo, kdo už ve stáji je.
- Otevři jeden obrázek z `public/kone/` (třeba `bara.svg`) a `sablona.svg` vedle tohohle souboru,
  ať víš, jak výsledek vypadá.

## 2. Vymysli profil

Přidej nový objekt **na konec** pole `horses` v `src/data/horses.ts`:

| pole         | pravidlo                                                                                                   |
| ------------ | ---------------------------------------------------------------------------------------------------------- |
| `id`         | jméno malými písmeny, bez diakritiky a mezer (`Žofka` → `zofka`, `Pan Hříbě` → `pan-hribe`)                |
| `name`       | česky, s diakritikou, klidně hravé                                                                         |
| `age`        | celé číslo; odpovídá popisu (hříbě 1–2, senior 15+, vtipné výjimky jako Trojan 3200 jsou OK)               |
| `breed`      | skutečné plemeno, nebo vtipné „plemeno“ v duchu `Jednorožec (startup)`                                     |
| `distanceKm` | kladné číslo, desetinná místa smí (0.2 se ukáže jako „200 m od tebe“)                                      |
| `likesYou`   | podle popisu; když z něj nic neplyne, vyber sama a na konci to řekni (je to spoiler, jestli bude shoda)    |
| `bio`        | **nejvýš 90 znaků**, česky, v první osobě, vtipně, ideálně s koňskou hříčkou (seno, cval, hříva, podkova…) |
| `interests`  | **přesně 3**, krátké, malými písmeny, česky (`"louky"`, `"špatné vtipy"`)                                  |
| `photo`      | `"/kone/<id>.svg"`                                                                                         |

Délku bio si ověř spočítáním (`node -e "console.log('…'.length)"`), ne odhadem.
`podklady/kone.json` neměň, to je původní zadání.

## 3. Nakresli portrét

Vytvoř `public/kone/<id>.svg` ze šablony `sablona.svg`: zkopíruj ji, nahraď všechna `{{…}}`
a smaž komentáře. Tvary hlavy, uší, krku, čumáku, nozder ani úsměvu **neměň**, jen barvy.
Tím zůstane styl stejný jako u ostatních. Kresli jednoduše: plné barvy, žádné obrysy,
žádné filtry, stíny ani text. Výsledek má mít 4–6 kB jako ostatní.

### Barvy

- `POZADI_NAHORE` / `POZADI_DOLE`: pastelový přechod (nahoře světlejší). **Zvol odstín, který
  ve stáji ještě není.** Zjistíš to přes `grep -o 'stop-color="#[0-9a-f]*"' public/kone/*.svg`.
  Fialové a levandulové odstíny nepoužívej (projekt zakazuje fialový gradient).
  Dobře fungují: meruňková, mátová, citronová, broskvová, nebesky modrá, pískově béžová.
- `HLAVA` (taky uši), `KRK` (o kus tmavší než hlava), `CUMAK` (světlejší, nebo tmavší než hlava),
  `HRIVA` a `HRIVA_PRAMEN` (obvykle stejná barva jako hříva; jiná jen pro duhovou nebo melírovanou hřívu).
  Inspirace podle zbarvení: ryzák `#e0a15c / #c4823f / #f3c995 / hříva #fbecc4`,
  vraník `#3a3438 / #262225 / #5a5056 / #191618`, hnědák `#6b4a3a / #4f3428 / #8c6a58 / #f2e6d8`,
  bělouš `#f4f1ee / #d9d2cc / #e9dcd6 / #c9c2bd`.

### Bublinky (`BUBLINKY`)

12–16 bílých kroužků roztroušených po pozadí, každý s jinou polohou, velikostí a průhledností:
`<circle cx="0–600" cy="0–520" r="4–14" fill="#fff" opacity="0.25–0.6"/>`. Nekopíruj je od jiného koně.

### Znaky (`ZNAKY`)

Bílé (`#fffaf2`, `opacity=".9"` až `".95"`), nebo prázdné. Například:

- lysina: `<path d="M288,236 Q300,226 312,236 L322,520 Q326,586 300,600 Q274,586 278,520 Z" fill="#fffaf2" opacity=".95"/>`
- hvězda: `<path d="M300,262 L312,292 L342,300 L312,310 L300,340 L288,310 L258,300 L288,292 Z" fill="#fffaf2" opacity=".95"/>`
- kapka na čele: `<path d="M300,250 Q314,270 300,300 Q286,270 300,250 Z" fill="#fffaf2" opacity=".9"/>`
- puntíky (appaloosa, houpací kůň): 8–14 kroužků `r="8–18"` v barvě, která na hlavě vynikne, `opacity="0.55"`

### Oči (`OCI`)

Základ (obě oči, levé `cx=240`, pravé `cx=360`):

```svg
<ellipse cx="240" cy="388" rx="20" ry="25" fill="#2a2230"/>
<circle cx="246" cy="378" r="7" fill="#fff"/>
<circle cx="234" cy="398" r="3" fill="#fff" opacity=".8"/>
<ellipse cx="360" cy="388" rx="20" ry="25" fill="#2a2230"/>
<circle cx="366" cy="378" r="7" fill="#fff"/>
<circle cx="354" cy="398" r="3" fill="#fff" opacity=".8"/>
```

Varianty, které lze kombinovat:

- **řasy** (vkládají se za oči):
  `<path d="M224,370 l-14,-10 M220,380 l-16,-4" stroke="#2a2230" stroke-width="4" stroke-linecap="round"/>`
  a zrcadlově `<path d="M376,370 l14,-10 M380,380 l16,-4" …/>`
- **velké bělmo** (roztomilé, vykulené oči): před každé oko
  `<ellipse cx="240" cy="388" rx="27" ry="32" fill="#f4eef6"/>` (a totéž s `cx="360"`)
- **brýle**: dva kroužky `r="44"` kolem očí s `fill="#fff" fill-opacity=".18" stroke="#1d1a1f" stroke-width="8"`,
  můstek `M284,386 Q300,374 316,386` a nožičky `M196,384 L172,372 M404,384 L428,372`

### Doplněk (`DOPLNEK`)

Jedna věc, která vystihuje povahu z popisu. Kresli ji z jednoduchých tvarů (`path`, `circle`,
`rect`, `ellipse`), aby nepřekryla oči ani čumák. Vzory z ostatních koní:

- mašle na uchu: `<g transform="translate(378 214) rotate(18)">` se dvěma trojúhelníky `±46` a kolečkem `r="13"`
- věneček: zelená větvička `M216,250 Q300,204 384,250` a 5 kytiček (5 lístků `r="10"` kolem žlutého středu `r="7"`)
- čelenka přes čelo: `<rect x="160" y="262" width="280" height="34">` uvnitř `<g clip-path="url(#head)">`
- roh jednorožce: trojúhelník `M300,70 L272,232 L328,232 Z` se zlatým přechodem (přechod přidej do `<defs>`)

Jiný doplněk si vymysli, pokud se k popisu hodí víc (čepice, slaměný klobouk, sluchátka, motýlek…).

## 4. Zkontroluj

1. `npx vitest run src/data/horses.test.ts`: hlídá unikátní `id`, bio do 90 znaků, 3 zájmy
   a že obrázek v `public/kone/` existuje a má správný rozměr.
2. Prohlédni si obrázek. Je-li k dispozici vestavěný prohlížeč a běží dev server, otevři
   `http://localhost:5173/kone/<id>.svg` a udělej screenshot. Pak zkontroluj appku na šířce
   375 px: proklikej ✕, až přijde nový kůň na řadu (je poslední).
   Oprav, co nesedí: nic nepřečnívá, doplněk nezakrývá oči, barvy ladí s ostatními.
3. `npm run build` a `npm test` musí projít.

## 5. Shrň

Krátce napiš jméno, věk, plemeno, vzdálenost, bio, zájmy a jestli tě má kůň rád (`likesYou`).
Přidej cestu k obrázku a navrhni commit „Přidej koně <Jméno>“. Necommituj bez souhlasu.
