# Design System — "ŽAR I KAMEN" (Ember & Stone)

Konoba Gušte je pravi, verificirani steakhouse — prva konoba te vrste u
Dalmaciji, otvorena 1974. Dizajn to uzima ozbiljno: umjesto generičkog
"jadranskog plavog" kojim se većina konoba u Vodicama predstavlja, paleta ide
u toplinu žara, ugljena i starog kamena — jer to je ono što gost stvarno
doživljava kad sjedne za stol.

## 1. Koncept

Site se ponaša kao **žeravica koja tinja u kamenoj uličici**: pozadina je
zagasit, topao ugljen (ne hladan crni), akcent je live-fire ember naranča,
a duboko vinsko crvenilo javlja se samo uz vinsku kartu — podsjetnik na
obiteljski vinograd. Tipografija je robusna, "iron-branded" slab-serif, ne
elegantno tanka — ovo je konoba s roštilja, ne fine-dining restoran.

## 2. Boje (tokeni)

| Token                | Hex       | Uloga                                          |
|-----------------------|-----------|------------------------------------------------|
| `--primitive-color-char-950`  | `#17120D` | Pozadina — topli ugljen, ne hladno crna       |
| `--primitive-color-char-900`  | `#221A13` | Kartice, povišene površine                     |
| `--primitive-color-char-800`  | `#33281C` | Rubovi, separatori                             |
| `--primitive-color-limestone-100` | `#F4EBDA` | Primarni tekst — boja starog kamena, ne bijela |
| `--primitive-color-limestone-500` | `#A9906E` | Sekundarni tekst, meta                    |
| `--color-ember`        | `#D9600B` | Glavni akcent — vatra, CTA, hover              |
| `--color-ember-bright` | `#E67A1F` | Svjetliji plamen — hover stanja                |
| `--color-wine`         | `#7A1626` | Sekundarni akcent — isključivo uz vinsku kartu |
| `--color-brass`        | `#B99259` | Mjed/bakar — sitni detalji, ikone (rijetko)    |

Pravilo: ember je "vatra" i koristi se za CTA i naglaske kroz cijeli site;
wine je rezerviran samo za sekciju o vinu — ne miješati akcente.

## 3. Tipografija

| Uloga     | Font                | Karakter                                            |
|-----------|---------------------|------------------------------------------------------|
| Display   | **Bitter** (var.)   | Robustan slab-serif — težina branding-irona, ne elegancija |
| Body / UI | **Inter**           | Neutralan, čitljiv na dugim opisima jelovnika        |
| Label     | **IBM Plex Mono**   | Kickeri, brojevi kategorija — UPPERCASE, tracking `0.18em` |

## 4. Oblik i prostor

- Radius: `0.375rem` baza (`--radius`) — blago zaobljeno, toplije od oštre
  editorial nule, ali daleko od mekog "app" izgleda.
- Bordure: `1px` `--border` (char-800), koriste se za grid linije sekcija.
- Grid: 12 kolona, asimetričan raspored (4–7, 5–11) kroz sve sekcije.

## 5. Motion

- Smooth scroll: **Lenis** (`lerp: 0.1`), globalno (`components/smooth-scroll.tsx`).
- Hero: masked-line reveal (`yPercent: 110 → 0`, stagger `0.09s`) + spor
  parallax pozadine (`yPercent: 14` na scroll, scrubано).
- Easing: `--ease-reveal` (`cubic-bezier(0.16,1,0.3,1)`) za ulaske,
  `--ease-smoulder` (`cubic-bezier(0.45,0,0.4,1)`) za sporije, "tinjajuće"
  prijelaze.
- `prefers-reduced-motion`: sve animacije se gase, sadržaj odmah vidljiv.

## 6. Mobilna navigacija — poznati bug i rješenje

**Ne stavljati mobilni nav-drawer kao dijete `<header>`-a.** `backdrop-blur`
na `sticky`/`fixed` headeru stvara filter/stacking kontekst koji obreže
(clipa) ugniježđeni `fixed` element. U `components/site-header.tsx` header
i mobilni drawer (`#mobile-nav`) su renderirani kao **braća** unutar istog
Fragmenta — oba su top-level djeca istog roditelja, nijedno nije ugniježđeno
u drugom. Provjereno vizualno (Playwright, 390×844) — drawer se otvara
preko cijelog ekrana bez obrezivanja.

## 7. Implementacija (tri sloja tokena)

- `design/tokens.json` — izvor istine: **primitive → semantic → component**
  sloj (design-system skill format).
- `app/tokens.css` — auto-generirano
  (`node .claude/skills/design-system/scripts/generate-tokens.cjs --config design/tokens.json -o app/tokens.css`).
  Ne uređivati ručno.
- `app/globals.css` — mapira semantic tokene u Tailwind `@theme` (utilityji
  `bg-background`, `text-ember`, `text-wine`, `font-display`, `text-label`…).
- Fontovi: `next/font` u `app/layout.tsx` (`--font-bitter`, `--font-inter`,
  `--font-plex-mono`).

## 8. Fotografije

Kurirane Unsplash fotografije (besplatna licenca, provjerene direktne CDN
poveznice), namjerno različite od generičkih "jadransko plavo" predložaka:
plamen na roštilju, meso na žaru, žar ugljena izbliza, kamena uličica s
lampicama navečer, čaše vina na stolu, zračni pogled na marinu, daska s
pršutom i sirom.

## 9. Istraženo vs. izmišljeno

Sve povijesne i činjenične tvrdnje na siteu (godina osnutka 1974., "prvi
steakhouse u Dalmaciji", lokacija Mirka Zore bb kraj ACI marine, vlasnik
poznat kao "Gušte", obiteljski vinograd, kategorije jelovnika s roštilja)
potvrđene su kroz nezavisno web istraživanje (TripAdvisor, Gastronaut.hr,
Vodicka.hr, Arrivalguides, Holiday-Link) — ne iz starijih v1–v5 verzija
sitea, koje su namjerno zanemarene jer su ranije izmišljale detalje. Točno
radno vrijeme i cijene nisu navedeni jer nisu pouzdano potvrđeni — umjesto
toga, kopija upućuje gosta da nazove konobu.
