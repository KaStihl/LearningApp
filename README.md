# LearnLab – jazyky a SQL

Jednoduchá webová appka (PWA) na precvičovanie **nemčiny (A2–B1, práca)**, **angličtiny (B1–B2, práca a dáta/BI)**, **španielčiny (od nuly, A1)** a **T-SQL**. Funguje na PC aj mobile, dá sa nainštalovať na plochu a beží aj offline.

## Typy cvičení
- **Výber** (der/die/das, spojky, SQL teória) – klik alebo klávesy 1–4
- **Vpisovanie** (pády, časy, časovanie, slovná zásoba, SQL kľúčové slová) – tlačidlá ä ö ü ß a á é í ó ú ñ ¿ ¡; diakritika chýbajúca pri písaní sa uzná s upozornením
- **Zoraďovanie** (slovosled, skladanie SQL dotazu) – ťuknutie alebo potiahnutie
- **Spájanie dvojíc** (frázy do práce)
- **Písanie SQL** – dotaz sa reálne spustí nad cvičnou databázou (SQLite vo WebAssembly) a výsledok sa porovná s riešením. Emulované T-SQL: `TOP`, `ISNULL`, `LEN`, `LEFT/RIGHT`, `YEAR/MONTH/DAY`, `DATEDIFF`, `DATEADD`, `DATEPART`, `EOMONTH`, `GETDATE`, `CHARINDEX`, `CONCAT`.

## Výslovnosť
Pri jazykových úlohách tlačidlo 🔊 prečíta správnu odpoveď (Web Speech API, hlasy zariadenia). V ⚙️ sa dá zapnúť automatické čítanie.

## Generátory (nekonečný tréning)
Väčšina lekcií má generátor (♾️), ktorý skladá stále nové úlohy:
- **Nemčina** (`js/gen-de.js`): lexikón ~150 podstatných mien s rodom, tabuľky členov, časovania (33 slovies), Perfekt (35 slovies), koncoviek prídavných mien a šablóny viet pre slovosled a spojky.
- **Angličtina** (`js/data-en.js`): časy so signálnymi slovami, 90 nepravidelných slovies, väzby s predložkami, phrasal verbs, make/do, say/tell, since/for, slovník práca/BI.
- **Španielčina** (`js/data-es.js`): členy a množné číslo (~80 podstatných mien), čísla 0–100, časovanie (20 pravidelných + 16 nepravidelných slovies), ser/estar, hodiny, dni a mesiace, skladanie viet.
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
- Nemčina: `js/data-de.js`, generátory `js/gen-de.js`
- Angličtina: `js/data-en.js` · Španielčina: `js/data-es.js` (lekcie aj generátory)
- SQL (schéma, dáta, úlohy): `js/data-sql.js` – úloha typu `sql` potrebuje `solution`; `ordered: true` ak záleží na poradí riadkov.
Po zmene súborov zvýš `CACHE` verziu v `sw.js`.
