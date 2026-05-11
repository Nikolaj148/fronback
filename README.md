# The Archivist — Projekt strony z backendem

Projekt to responsywna strona informacyjna oparta na semantycznym HTML5, CSS3 i JavaScript, rozszerzona o prosty backend Express i bazę SQLite.

## Struktura projektu

- `dnd.html` — główny plik HTML z układem strony i sekcjami.
- `styles.css` — wszystkie reguły stylów, zmienne CSS i media queries.
- `script.js` — logika frontendu, mobilne menu, ładowanie danych i obsługa formularza.
- `server.js` — serwer Express z endpointami API oraz inicjacją bazy SQLite.
- `init-db.js` — pomocniczy skrypt uruchamiający inicjalizację bazy danych.
- `data/archetypes.db` — lokalna baza danych SQLite (tworzona automatycznie).
- `assets/archetype-illustration.svg` — zoptymalizowana grafika SVG używana na stronie.
- `UX-analysis.md` — analiza UX i uzasadnienie wyborów.
- `README.md` — instrukcje uruchomienia i opis projektu.

## Uruchomienie projektu

1. Otwórz terminal w katalogu `c:\Users\Mikołaj\Downloads\123`.
2. Zainstaluj zależności:
   ```bash
   npm install
3. uruchom server 
npm start
4. Otwórz stronę w przeglądarce:
http://localhost:3000

Backend i API
Serwer udostępnia endpointy:

GET /api/archetypes — zwraca listę archetypów w formacie JSON.
POST /api/archetypes — zapisuje nowy archetyp do bazy danych.
Frontend:

pobiera dane archetypów z backendu,
renderuje je dynamicznie w sekcji archetypów,
wysyła dane formularza POST do serwera i odświeża listę archetypów po zapisie.
Technologie użyte w projekcie
HTML5
CSS3 z zmiennymi CSS i media queries
JavaScript (fetch, eventy, manipulacja DOM)
Node.js + Express
SQLite
Wsparcie dla przyszłego backendu
Strona jest przygotowana do dalszej rozbudowy:

dynamiczne dane archetypów z API,
formularz tworzenia postaci wysyła dane do backendu,
struktura HTML i CSS jest gotowa do dalszej integracji z dodatkowymi endpointami.


---

## 6. UX-analysis.md

```md
# Analiza UX projektu "The Archivist"

## Opis problemu

Użytkownicy potrzebują narzędzia, które pomoże im szybko wejść w świat tworzenia postaci DnD. Celem projektu jest zaprezentowanie oferty poprzez mroczny interfejs, który jednocześnie zachęca do działania i pokazuje mechanikę tworzenia bohatera.

## Grupa docelowa

- gracze RPG, którzy tworzą postacie do sesji,
- osoby szukające inspiracji do kreacji bohaterów,
- użytkownicy ceniący estetykę dark fantasy,
- osoby oczekujące responsywnego i dostępnego interfejsu.

## Uzasadnienie struktury strony

Strona została podzielona na logiczne, przewijane sekcje:
1. **Hero** — natychmiastowe wprowadzenie w klimat i wezwanie do działania.
2. **O projekcie** — krótki opis motywacji i technologii.
3. **The Calculus of Fate** — trzy bloki pokazujące wartość mechaniki, narracji i archetypów.
4. **Popularne archetypy** — sekcja z dynamicznymi danymi z backendu.
5. **Rytuał tworzenia** — formularz i panel atrybutów, który pokazuje praktyczne zastosowanie.

Taki układ prowadzi użytkownika od ogólnej wartości do konkretnej interakcji.

## Uzasadnienie kolorystyki i układu

Kolorystyka oparta jest na ciemnym, kontrastowym motywie z żółto-złotymi akcentami. Dzięki temu:
- elementy interaktywne są dobrze widoczne,
- teksty zachowują czytelność na ciemnym tle,
- projekt zyskuje atmosferę magii i tajemnicy.

Układ wykorzystuje `grid` i `flexbox` do responsywności. Mobilne menu oraz skalowanie kolumn zapewniają wygodę na telefonach i tabletach.

## Dostępność i użyteczność

- menu działa w modelu one-page,
- wszystkie obrazy mają atrybuty `alt`,
- widoczny focus działa dla elementów klikalnych,
- formularz jest dostępny klawiaturowo i waliduje wymagane pola,
- strona minimalizuje poziome przewijanie na małych ekranach.