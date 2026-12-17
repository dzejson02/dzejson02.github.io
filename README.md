# Julka — mobilna strona profilowa

Klasyczna, redakcyjna oprawa z nowoczesną animowaną karuzelą zdjęć i linkiem do Instagrama. Brak backendu i procesów budowania.

## Edycja

Treści i zdjęcia są w `config.js`.

- `name`: imię
- `age`: wiek
- `location`: miasto
- `bio`: krótkie przywitanie
- `photos`: lista zdjęć ze ścieżkami, opisami alternatywnymi i krótkimi podpisami
- `instagramUrl`: link do profilu na Instagramie

Po dodaniu nowego zdjęcia do folderu `images/` dopisz jego wpis do tablicy `photos`.

## Interakcje

Zdjęcia zmieniają się automatycznie co 5 sekund. Można je też zmieniać przesunięciem palcem, dotknięciem odpowiedniej połowy kadru, kliknięciem wskaźnika u góry albo strzałkami klawiatury. Automatyczna zmiana zatrzymuje się po najechaniu myszą, przy obsłudze klawiaturą i gdy karta przeglądarki jest ukryta.

## Publikacja

Zmień pliki na gałęzi `main`, a GitHub Pages wdroży stronę automatycznie.
