# LearnLab – nemčina a SQL

Jednoduchá webová appka (PWA) na precvičovanie **nemčiny (A2–B1, práca)** a **T-SQL**. Funguje na PC aj mobile, dá sa nainštalovať na plochu a beží aj offline.

## Typy cvičení
- **Výber** (der/die/das, spojky, SQL teória) – klik alebo klávesy 1–4
- **Vpisovanie** (pády, Partizip II, slovná zásoba, SQL kľúčové slová) – tlačidlá ä ö ü ß, akceptuje aj ae/oe/ue/ss
- **Zoraďovanie** (slovosled, skladanie SQL dotazu) – ťuknutie alebo potiahnutie
- **Spájanie dvojíc** (frázy do práce)
- **Písanie SQL** – dotaz sa reálne spustí nad cvičnou databázou (SQLite vo WebAssembly) a výsledok sa porovná s riešením. Emulované T-SQL: `TOP`, `ISNULL`, `LEN`, `LEFT/RIGHT`, `YEAR/MONTH/DAY`, `DATEDIFF`, `DATEADD`, `DATEPART`, `EOMONTH`, `GETDATE`, `CHARINDEX`, `CONCAT`.

## Generátory (nekonečný tréning)
Väčšina lekcií má generátor (♾️), ktorý skladá stále nové úlohy:
- **Nemčina** (`js/gen-de.js`): lexikón ~150 podstatných mien s rodom, tabuľky členov, časovania (33 slovies), Perfekt (35 slovies), koncoviek prídavných mien a šablóny viet pre slovosled a spojky.
- **SQL** (`js/gen-sql.js`): šablóny s náhodnými parametrami (zákazník, kategória, N, rámec okna…). Správny výsledok počíta databáza zo vzorového riešenia; úlohy s prázdnym výsledkom sa preskočia.

Keď sú ručne písané úlohy zvládnuté, denný tréning sa automaticky dopĺňa generovanými úlohami z lekcií, ktoré si už začal.

Opakovanie funguje na princípe Leitnerových krabíc (spaced repetition): chyby sa vrátia ešte v tom istom kole a správne odpovede sa opakujú v rastúcich intervaloch (1, 3, 7, 14, 30, 60 dní).

## Spustenie lokálne
```
python -m http.server 8000
```
a otvor http://localhost:8000 (otvorenie `index.html` priamo zo súboru nefunguje kvôli WebAssembly).

## Nasadenie (GitHub Pages)
Settings → Pages → Source: *Deploy from a branch* → vetva `main`, priečinok `/ (root)`.

## Synchronizácia PC ↔ mobil
V appke ⚙️ → Synchronizácia. Vytvor GitHub token (classic) iba s oprávnením **gist** a vlož ho na oboch zariadeniach. Pokrok sa ukladá do súkromného Gistu `learningapp-progress.json`; token zostáva len v prehliadači daného zariadenia.

## Pridanie obsahu
- Nemčina: `js/data-de.js`
- SQL (schéma, dáta, úlohy): `js/data-sql.js` – úloha typu `sql` potrebuje `solution`; `ordered: true` ak záleží na poradí riadkov.
Po zmene súborov zvýš `CACHE` verziu v `sw.js`.
