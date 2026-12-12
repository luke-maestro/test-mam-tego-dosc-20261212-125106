# Plan: szukaj-treningu

## Overview

Strona `/` dostaje formularz `GET /?rodzaj=<słowo>` z polem i przyciskiem „Szukaj”; lista pokazuje tylko treningi o dokładnie takim rodzaju. Bez rodzaju strona działa jak dotąd. Wpisane słowo wraca w polu jako tekst (encje). Do tego starter sprawdzenia na żywo `szukaj`.

**Co usuwa albo zastępuje.** Nic, bo zmiana tylko dodaje pole szukania i starter; lista bez rodzaju zostaje taka sama.

## Części

- Strona — `src/index.js`
- Testy — `test/szukaj.test.js`
- Sprawdzenie na żywo — `narzedzia/na_zywo_szukaj.js`, `CLAUDE.md`

Zmienia układ: nie

## Decyzje planu

- Dopasowanie: równość tekstu `rodzaj` z zapytaniem, bez zmiany wielkości liter i bez przycinania — najmniejsza wersja zgodna z `change.md` (bez dodatków agenta).
- Wpisane słowo przechodzi przez funkcję zamieniającą `& < > "` na encje przed wstawieniem w `value` pola — kryterium C4.
- Brak trafień daje pustą listę `<ul>` bez napisu — `change.md` nie przewiduje komunikatu.
- Jeden phase: zmiana jest mała, a pełny zestaw testów stoi w jej kryteriach.

## What We're NOT Doing

- Szukania po dacie, minutach ani po części słowa.
- Sumy minut, dopisywania treningów, zapisu danych.
- Zmiany kodu wejścia, `/zdrowie`, ochrony flagą ani sekcji `## Wdrożenie`.

## Phase 1: Szukanie po rodzaju

**Criteria**: C1, C2, C3, C4, C5, C6

### Changes Required:

**File**: `src/index.js`
**Intent**: `strona` przyjmuje opcjonalny rodzaj, filtruje treningi równością, dodaje formularz GET z polem `rodzaj` (wartość jako tekst z encjami) i przyciskiem „Szukaj”; handler `/` czyta `rodzaj` z zapytania.

**File**: `test/szukaj.test.js`
**Intent**: testy odpowiedzi strony na C1–C4 (bieg, brak rodzaju i pusty rodzaj, nieistniejący rodzaj, rodzaj z `<script>`).

**File**: `narzedzia/na_zywo_szukaj.js`, `CLAUDE.md`
**Intent**: starter według wzoru `narzedzia/na_zywo.js` z zapytaniem `/?rodzaj=bieg` (przeszło tylko gdy jest „bieg” i nie ma „rower”); linia `- szukaj: ` w `## Sprawdzenie na żywo`.

### Success Criteria:

#### Automated Verification:

- `node --test test/szukaj.test.js`
- `PORT=8791 NA_ZYWO_ADRES=http://127.0.0.1:8791 NA_ZYWO_WYNIK=/tmp/szukaj-wynik.json node narzedzia/na_zywo_szukaj.js`
- `node --test`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Szukanie po rodzaju

#### Automated

- [x] 1.1 Szukanie w stronie i testy odpowiedzi — cfee623
- [x] 1.2 Starter sprawdzenia na żywo i linia w CLAUDE.md — cfee623
- [x] 1.3 Pełny zestaw testów — cfee623
