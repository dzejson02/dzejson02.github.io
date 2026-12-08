# Dżejson — wersja 1

Osobista, jednostronicowa strona w języku polskim. Bez frameworków i backendu; działa jako statyczna strona GitHub Pages.

## Edycja treści

Wszystkie dane osobiste są w `config.js`. Otwórz ten plik i podmień teksty w nawiasach kwadratowych na własne. Możesz edytować bio, zainteresowania, wartości, opis szukanej relacji, pytania do przełamania lodów oraz linki społecznościowe. Informacje w nawiasach są celowymi placeholderami — nie uzupełniaj ich danymi, których nie chcesz publikować.

## Dodawanie zdjęć

1. Dodaj własne zdjęcia do repozytorium, np. w folderze `images/`.
2. W `config.js` wpisz ścieżkę do pliku, np. `photo: "images/podroz.jpg"`.
3. Dla portretu dodaj `heroPhoto: "images/portret.jpg"` na głównym poziomie obiektu `PROFILE`.
4. Zaktualizuj opis alternatywny `photoAlt`. Używaj własnych zdjęć, do których masz prawo; strona celowo nie zawiera zdjęć stockowych ani wygenerowanych.

Puste pola `photo: ""` pokazują estetyczne pola zastępcze, dopóki nie dodasz fotografii.

## Publikacja na GitHub Pages

Repozytorium `dzejson02/dzejson02.github.io` jest już używane jako strona użytkownika. Pliki `index.html`, `styles.css`, `config.js` i `app.js` muszą znajdować się w katalogu publikowanym przez Pages (dla obecnej konfiguracji — katalog główny gałęzi `main`). Zmiany w `main` wdrażają się automatycznie po krótkiej chwili. Status sprawdzisz w **Settings → Pages** oraz w zakładce **Actions**.

Nie potrzeba procesu budowania ani instalowania zależności. Po wdrożeniu strona jest dostępna pod `https://dzejson02.github.io/`.

## Prywatność i dostępność

To publiczna strona. Zanim dodasz wiek, lokalizację, adres e-mail lub zdjęcia, upewnij się, że chcesz je udostępnić publicznie. Strona ma semantyczne sekcje, nawigację z klawiatury, tekst alternatywny dla zdjęć i respektuje ustawienie ograniczenia animacji w systemie.
