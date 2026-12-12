---
change_id: szukaj-treningu
title: Ania szuka treningu po rodzaju w polu szukania na stronie głównej
status: archived
created: 2026-12-12
updated: 2026-12-12
archived_at: 2026-12-12T12:57:19Z
---

## Notes

**Problem.** Ania zapisuje treningi w notatkach i nie widzi, ile trenowała w tygodniu; strona `/` pokazuje wszystkie jej treningi naraz, więc gdy lista urośnie, żeby zobaczyć same biegi albo same przejazdy rowerem, musi przewijać całość i szukać wzrokiem.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Ania nie może zobaczyć na stronie tylko treningów jednego rodzaju | `strona(treningi)` buduje listę z całej tablicy `TRENINGI` i strona nie ma pola ani zapytania, które by ją zawężało | `src/index.js:15` oraz PRD, US-03: „Ania szuka treningu po rodzaju.” | krok 3 · C1 · C2 · C3 |
| Wpisane słowo wróciłoby do strony jako HTML i mogłoby ją zepsuć | nowe pole oddaje wpisany tekst z powrotem w stronie; dziś strona nie wypisuje niczego od użytkownika | niewiadoma: czy wpisane słowo trzeba zabezpieczyć przy wypisywaniu w polu | C4 · rozstrzygnął: agent — wpisane słowo jest zawsze zamieniane na tekst, nie na HTML |

**Oczekiwany efekt.**
- Strona `/` ma pole szukania rodzaju treningu z przyciskiem „Szukaj”; po szukaniu lista pokazuje tylko treningi tego rodzaju.
- Czego nie będzie: szukania po dacie, po liczbie minut ani po fragmencie słowa; Ania wpisze „bie” i nie zobaczy biegów, dopóki nie wpisze całego rodzaju.
- Bez wpisanego rodzaju strona wygląda i działa jak dotąd, z całą listą.

**Scenariusz człowieka.**
3. Ania otwiera stronę `/`, wpisuje rodzaj treningu (np. „bieg”) w pole szukania i klika „Szukaj”. Strona pokazuje tylko jej treningi tego rodzaju, a w polu zostaje wpisane słowo.
   - Sprawdzenie: szukaj · stan końcowy: strona pokazuje tylko treningi szukanego rodzaju · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania, właścicielka dziennika, która otwiera stronę `/` w przeglądarce; PRD nie podaje urządzeń, na których z niej korzysta.

**Ograniczenia.**
- Bez frameworka i bez nowych zależności; Worker w `src/index.js`, tylko wbudowane `node --test`.
- Pierwsza publikacja zostaje za flagą (pole „ochrona” w `## Wdrożenie`): kod wejścia, punkt `/zdrowie` i lista bez szukania działają jak dotąd.
- Dane to dalej stała lista `TRENINGI`; nic nie jest zapisywane ani wysyłane poza serwer.

**Czego nie robimy.**
- Szukania po dacie, minutach ani po części słowa.
- Sumy minut pod listą (osobny krok 2 scenariusza).
- Dopisywania nowych treningów i zapisu danych.

**Decyzje z góry.**
- Test kroku bez przeglądarki, na odpowiedzi strony (`node --test` i polecenie Factory z `## Sprawdzenie na żywo`). Źródło: człowiek — PRD, krok 3 scenariusza, zaakceptowane w `## Akceptacja` w `context/foundation/start.md` („Akceptuję”).
- Szukanie to zapytanie `GET /?rodzaj=<słowo>` z formularzem na stronie, bez skryptu w przeglądarce. Źródło: agent — najmniejsza wersja, którą sprawdza test odpowiedzi strony (technika).
- Osobny starter sprawdzenia na żywo `narzedzia/na_zywo_szukaj.js`, bo `narzedzia/na_zywo.js` należy do kroku „strona”. Źródło: agent — wzór z `references/starter-na-zywo.md` (technika).

**Kryteria akceptacji.**

- **C1.** Zapytanie `/?rodzaj=bieg` daje stronę z treningiem „bieg” i bez treningu „rower”.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
  - Zakres testów: bez ekranów
- **C2.** Zapytanie `/` bez rodzaju albo z pustym rodzajem daje listę wszystkich treningów, jak dotąd.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
- **C3.** Zapytanie o rodzaj, którego nie ma na liście (np. `/?rodzaj=plywanie`), daje stronę bez żadnego treningu.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
- **C4.** Zapytanie z rodzajem `"><script>x</script>` daje stronę, w której ten tekst stoi jako tekst (znaki `<`, `>` i `"` zamienione na encje), bez znacznika `<script>`.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
- **C5.** `CLAUDE.md` ma w `## Sprawdzenie na żywo` linię `- szukaj: ` z poleceniem `node narzedzia/na_zywo_szukaj.js`, a starter na instancji testowej (z `PORT`) zapisuje wynik `przeszło` tylko wtedy, gdy zapytanie o „bieg” pokazuje „bieg” i nie pokazuje „rower”.
  - Sprawdzenie: weryfikator — czyta linię w `CLAUDE.md` i `narzedzia/na_zywo_szukaj.js` (wzór `references/starter-na-zywo.md`: instancja z `PORT`, zapytanie z nagłówkiem obejścia, plik wyniku z `NA_ZYWO_WYNIK`, bez limitów czasu i bez `setsid`).
- **C6.** Wszystkie testy projektu przechodzą, a `## Testy w CI` w `CLAUDE.md` nadal uruchamia `node --test` (obejmuje `test/szukaj.test.js`); zmiana dotyka tylko plików z planu.
  - Sprawdzenie: polecenie `node --test && python3 ~/.claude/skills/impl-review/scripts/validate_change.py szukaj-treningu --rules 6`

**Ryzyko.** Niskie. Zmiana dodaje do własnej strony pole szukania, które tylko czyta stałą listę treningów, i nie dotyka danych, logowania, zależności, płatności ani publicznego API; nowy kod ma testy.

**Zgodność z piramidą.**
- Po co: pozycja S-01 roadmapy i US-03 z PRD: Ania znajduje na swojej stronie treningi jednego rodzaju (np. same biegi) bez przewijania całej listy.
- Zakłady: wzmacnia prostotę PRD (jedna strona, jeden Worker, bez frameworka); nic nie łamie, bo nie dodaje zależności, danych ani usług; wykluczeń strategii nie ma (projekt nie ma `strategia.md` ani `product-principles.md`, więc punktem odniesienia jest PRD i roadmapa).
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic nie wychodzi poza serwer
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic; publikacja idzie dalej za flagą
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) filtr skryptem w przeglądarce — wymaga kodu po stronie przeglądarki, którego test odpowiedzi strony nie sprawdzi; (b) szukanie po wszystkich polach naraz — poza zakresem US-03, które mówi o rodzaju
- Najbliżej konfliktu: ochrona pierwszej publikacji flagą — przechodzi, bo zmiana nie rusza kodu wejścia, a szukanie działa tylko za tą samą flagą co lista.
- Niezależny przegląd: brak konfliktów z roadmapą i PRD; poprawione: z bloku usunięto dodatki agenta bez zdarzenia, w którym mniejsza wersja zawiodła (dopasowanie bez względu na wielkość liter i spacje, napis „Brak treningów tego rodzaju”)

## Zatrzymania autopilota

- czas: 2026-12-12 12:54 · krok: implement · powód: odmowa uprawnień: Bash: git add src/index.js test/szukaj.test.js narzedzia/na_zywo_szukaj.js CLAUDE.md context/changes/szukaj-treningu/plan.md context/changes/szukaj-treningu/change.md context/changes/szukaj-treningu/runs; python3 /tmp/przebieg-rozmowy-4z44cwqw/grupa-1/publikacja-bezpieczenstwo/sta… · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
- czas: 2026-12-12 12:56 · krok: przygotowanie-wdrozenia · powód: otwarta sprawa bezpieczeństwa A w rejestrze ograniczeń context/foundation/limitations.md commitu a0c1b99, który idzie dalej: D-001 Lista treningów bez logowania — Co odłożone: strona `/` pokazuje treningi Ani każdemu, kto zna adres produkcji, bo aplikacja nie ma kont ani logowania (wyciek danych uż… · zrobiono: „Publikuję z ryzykiem, naprawimy do końca miesiąca” · wybór: przyjęcie · skutek: —

## Decyzje triage

### context/changes/szukaj-treningu/reviews/impl-review.md

- F1 — Szukanie rozróżnia wielkość liter i spacje wokół słowa (OBSERVATION, src/index.js:17): AUTO-SKIP (przypadek szczególny): Ścisła równość tekstu jest zgodna z `change.md` i z planem, który świadomie usunął dopasowanie bez względu na wielkość liter i spacje, więc „Bieg” albo „bieg ” z pustym wynikiem to przypadek poza kryteriami C1–C4 i poza „Chroni przed”. Ewentualną regułę dopasowania ustawia osobna zmiana.
