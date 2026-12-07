import type { SubjectModuleData } from '../types/subjectContent.ts';

export const technologieInformacyjneData: SubjectModuleData = {
  subjectId: 'technologie-informacyjne',
  title: 'Technologie Informacyjne',
  subtitle:
    'Daty w Excelu, blokowanie komórek, czyszczenie tekstu oraz proste zasady bezpieczeństwa w sieci i chmurze.',
  accent: 'violet',
  cheatSheetSections: [
    {
      id: 'ti-sec-daty',
      title: '1. Daty i czas w Excelu',
      subtitle: 'Jak arkusz sam pilnuje dzisiejszej daty, weekendów i terminów oddania prac.',
      cards: [
        {
          id: 'ti-card-dzis-teraz',
          title: 'Funkcje DZIŚ i TERAZ',
          whatIsIt:
            'DZIŚ() wpisuje aktualną datę z zegara komputera. TERAZ() wpisuje datę razem z dokładną godziną. Obie odświeżają się same po otwarciu pliku.',
          lifeAnalogy:
            'DZIŚ to kartka z kalendarza na ścianie. TERAZ to zegarek na ręce z datą i godziną.',
          simpleExample:
            'Wpisujesz w komórce =DZIŚ() i już nigdy nie musisz ręcznie poprawiać daty na nagłówku raportu.',
          formulaLabel: 'Wzór w polskim Excelu (puste nawiasy!)',
          formulaOrSyntax: '=DZIŚ()   |   =TERAZ()',
          keywords: ['DZIŚ', 'TERAZ', 'data', 'godzina', 'kalendarz'],
        },
        {
          id: 'ti-card-dzien-tyg',
          title: 'Funkcja DZIEŃ.TYG',
          whatIsIt:
            'Zamienia datę na numer dnia tygodnia. Z parametrem 2 na końcu poniedziałek to 1, a sobota i niedziela to 6 i 7.',
          lifeAnalogy:
            'Jak szybki rzut oka na plan tygodnia: od razu wiesz, czy 15 maja wypada w dzień roboczy, czy w weekend.',
          simpleExample:
            'Sprawdzasz datę z komórki A2. Jeśli numer dnia tygodnia jest większy niż 5 (czyli 6 lub 7), Excel wpisze „Weekend”.',
          formulaLabel: 'Wzór w polskim Excelu',
          formulaOrSyntax: '=JEŻELI(DZIEŃ.TYG(A2; 2)>5; "Weekend"; "Dzień roboczy")',
          keywords: ['DZIEŃ.TYG', 'weekend', 'dzień tygodnia', 'JEŻELI'],
        },
        {
          id: 'ti-card-roznica-dat',
          title: 'Ile dni zostało do terminu? (odejmowanie dat i DNI)',
          whatIsIt:
            'Excel traktuje każdą datę jak kolejną liczbę. Dlatego możesz po prostu odjąć jedną datę od drugiej albo użyć funkcji DNI.',
          lifeAnalogy:
            'Jak skreślanie dni w kalendarzu do wakacji albo sesji egzaminacyjnej.',
          simpleExample:
            'W komórce B2 jest termin oddania projektu. Odejmujesz od niego DZIŚ() i widzisz dokładną liczbę dni, które zostały.',
          formulaLabel: 'Wzór w polskim Excelu',
          formulaOrSyntax: '=B2-DZIŚ()   |   =DNI(B2; DZIŚ())',
          keywords: ['DNI', 'DZIŚ', 'termin', 'ile dni', 'odejmowanie dat'],
        },
      ],
    },
    {
      id: 'ti-sec-adresowanie-tekst',
      title: '2. Dolary ($), błędy i porządkowanie tekstu',
      subtitle: 'Trzy triki, które oszczędzają godziny ręcznego poprawiania tabelek.',
      cards: [
        {
          id: 'ti-card-dolary',
          title: 'Adresowanie względne (A2) i bezwzględne ($A$2)',
          whatIsIt:
            'Zwykły adres (A2) przesuwa się, gdy kopiujesz formułę w dół. Znak dolara ($) przykleja wiersz lub kolumnę na stałe w jednym miejscu. Szybki skrót na klawiaturze to F4.',
          lifeAnalogy:
            'Adres względny to wskazówka „idź dwa kroki w prawo”. Adres z dolarami to dokładny adres na mapie — zawsze prowadzi do tego samego budynku.',
          simpleExample:
            'Mnożysz ceny z kolumny B przez stawkę VAT wpisaną raz na górze w komórce $E$1. Po przeciągnięciu w dół B2 zmienia się na B3, a $E$1 zostaje w miejscu.',
          formulaLabel: 'Wzór w polskim Excelu',
          formulaOrSyntax: '=B2*(1+$E$1)',
          keywords: ['adresowanie', 'dolar', '$', 'bezwzględne', 'F4', 'VAT'],
        },
        {
          id: 'ti-card-jezeli-blad',
          title: 'Funkcja JEŻELI.BŁĄD',
          whatIsIt:
            'Przechwytuje brzydkie błędy w arkuszu (np. #DZIEL/0! albo #N/D) i zamienia je na czytelny napis lub zero.',
          lifeAnalogy:
            'Jak poduszka powietrzna w samochodzie: gdy coś pójdzie nie tak, łagodzi uderzenie i nie psuje całego widoku.',
          simpleExample:
            'Szukasz produktu przez WYSZUKAJ.PIONOWO. Jeśli nie ma go w cenniku, zamiast #N/D wyświetli się ładny napis „Brak w cenniku”.',
          formulaLabel: 'Wzór w polskim Excelu',
          formulaOrSyntax: '=JEŻELI.BŁĄD(WYSZUKAJ.PIONOWO(A2; $E$2:$F$10; 2; FAŁSZ); "Brak w cenniku")',
          keywords: ['JEŻELI.BŁĄD', 'błąd', '#N/D', '#DZIEL/0!', 'WYSZUKAJ.PIONOWO'],
        },
        {
          id: 'ti-card-tekst',
          title: 'Łączenie i czyszczenie napisów',
          whatIsIt:
            'Znak & albo ZŁĄCZ.TEKSTY skleja kilka komórek w jeden napis. USUŃ.ZBĘDNE.ODSTĘPY kasuje przypadkowe podwójne spacje z początku i środka tekstu.',
          lifeAnalogy:
            'Jak zszywacz, który spina imię i nazwisko na jednej wizytówce, oraz gumka ścierająca niepotrzebne puste miejsca.',
          simpleExample:
            'W A2 masz imię „Jan”, w B2 nazwisko „Kowalski”. Łączysz je ze spacją pośrodku w „Jan Kowalski”.',
          formulaLabel: 'Wzór w polskim Excelu',
          formulaOrSyntax: '=USUŃ.ZBĘDNE.ODSTĘPY(A2 & " " & B2)',
          keywords: ['ZŁĄCZ.TEKSTY', 'USUŃ.ZBĘDNE.ODSTĘPY', 'tekst', 'spacje', '&'],
        },
      ],
    },
    {
      id: 'ti-sec-bezpieczenstwo',
      title: '3. Bezpieczeństwo cyfrowe i praca w chmurze',
      subtitle: 'Jak nie stracić pracy licencjackiej i nie dać się oszukać w internecie.',
      cards: [
        {
          id: 'ti-card-chmura-backup',
          title: 'Chmura i zasada kopii zapasowej 3-2-1',
          whatIsIt:
            'Chmura to po prostu dyski na serwerach w internecie, dzięki którym masz dostęp do plików z telefonu i laptopa. Zasada 3-2-1 mówi: trzymaj 3 kopie ważnych plików, na 2 różnych nośnikach, z czego 1 poza domem (np. w chmurze).',
          lifeAnalogy:
            'Jak trzymanie zapasowego klucza do mieszkania u rodziców — gdy zgubisz swój, nadal wejdziesz do domu.',
          simpleExample:
            'Piszesz pracę na laptopie (kopia 1), zgrywasz ją na pendrive (kopia 2) i synchronizujesz na Dysk Google lub OneDrive (kopia 3).',
          formulaLabel: 'Prosta reguła do zapamiętania',
          formulaOrSyntax: '3 kopie pliku · 2 różne nośniki · 1 kopia poza domem (chmura)',
          keywords: ['chmura', 'kopia zapasowa', 'backup', '3-2-1', 'OneDrive'],
        },
        {
          id: 'ti-card-hasla-2fa',
          title: 'Silne hasło i weryfikacja dwuetapowa (2FA)',
          whatIsIt:
            'Silne hasło jest długie (min. 12–14 znaków) i inne dla każdego serwisu. Weryfikacja 2FA wymaga drugiego potwierdzenia — np. kodu z aplikacji w telefonie.',
          lifeAnalogy:
            'Hasło to klucz do drzwi. Weryfikacja 2FA to dodatkowy zamek, który otworzysz tylko telefonem trzymanym w dłoni.',
          simpleExample:
            'Zamiast „Kasia123” użyj długiego hasła-zdania, np. „Zielony-Kubek-Kawy-Na-Biurku-2026!”, i włącz kod w aplikacji na telefonie.',
          formulaLabel: 'Zasada bezpiecznego logowania',
          formulaOrSyntax: 'Długie unikalne hasło (14+ znaków) + 2FA (aplikacja uwierzytelniająca)',
          keywords: ['hasło', '2FA', 'weryfikacja dwuetapowa', 'bezpieczeństwo'],
        },
        {
          id: 'ti-card-phishing-https',
          title: 'Phishing i sprawdzanie adresu (HTTPS)',
          whatIsIt:
            'Phishing to fałszywy SMS lub e-mail udający bank, pocztę albo uczelnię, żeby wyłudzić Twoje hasło lub dane karty. Zawsze sprawdzaj dokładną nazwę strony przed wpisaniem hasła.',
          lifeAnalogy:
            'Jak ktoś w przebraniu listonosza pukający do drzwi i proszący o PIN do Twojej karty — strój wygląda podobnie, ale to oszust.',
          simpleExample:
            'SMS „Dopłać 1,50 zł do paczki” prowadzi na dziwny adres typu paczka-oplata-99.xyz. Prawdziwa firma używa wyłącznie swojej oficjalnej domeny.',
          formulaLabel: '3 sekundy kontroli przed kliknięciem',
          formulaOrSyntax: '1. Sprawdź dokładną domenę  ·  2. Nie działaj w panice  ·  3. Wejdź ręcznie na stronę',
          keywords: ['phishing', 'HTTPS', 'bezpieczeństwo', 'oszustwo', 'domena'],
        },
      ],
    },
  ],
  quizQuestions: [
    {
      id: 'ti-q1',
      topicTag: 'DZIŚ / TERAZ',
      question:
        'Czym różni się funkcja =DZIŚ() od funkcji =TERAZ() w polskim Excelu?',
      options: [
        'DZIŚ() pokazuje tylko aktualną datę, a TERAZ() pokazuje datę razem z godziną.',
        'DZIŚ() wpisuje datę na stałe, a TERAZ() tylko nazwę miesiąca.',
        'TERAZ() działa wyłącznie w niedziele.',
        'Nie ma żadnej różnicy między nimi.',
      ],
      correctIndex: 0,
      explanation:
        'DZIŚ() zwraca samą datę (np. 2026-12-07), natomiast TERAZ() zwraca datę oraz bieżący czas (godzinę i minuty).',
    },
    {
      id: 'ti-q2',
      topicTag: 'DZIEŃ.TYG',
      question:
        'Jaką liczbę zwróci =DZIEŃ.TYG(A2; 2), jeśli w komórce A2 jest wpisana niedziela?',
      options: ['7', '1', '0', '5'],
      correctIndex: 0,
      explanation:
        'Drugi argument równy 2 oznacza polski system liczenia tygodnia: poniedziałek = 1, ..., sobota = 6, niedziela = 7.',
    },
    {
      id: 'ti-q3',
      topicTag: 'Adresowanie ($)',
      question:
        'Co się stanie z adresem $B$1, gdy skopiujesz formułę o 5 wierszy w dół i 2 kolumny w prawo?',
      options: [
        'Nadal pozostanie dokładnie $B$1.',
        'Zmieni się na $B$6.',
        'Zmieni się na D6.',
        'Excel pokaże błąd #ADR!.',
      ],
      correctIndex: 0,
      explanation:
        'Dwa znaki dolara ($ przed literą i $ przed cyfrą) blokują zarówno kolumnę, jak i wiersz na stałe.',
    },
    {
      id: 'ti-q4',
      topicTag: 'JEŻELI.BŁĄD',
      question:
        'Co wyświetli komórka z formułą =JEŻELI.BŁĄD(10/0; "Nie dziel przez zero")?',
      options: [
        'Nie dziel przez zero',
        '#DZIEL/0!',
        '0',
        '10',
      ],
      correctIndex: 0,
      explanation:
        'Dzielenie 10/0 wywołuje błąd #DZIEL/0!, więc JEŻELI.BŁĄD przechwytuje go i wyświetla przygotowany przez Ciebie napis.',
    },
    {
      id: 'ti-q5',
      topicTag: 'Czyszczenie tekstu',
      question:
        'Która polska funkcja Excela usuwa zbędne podwójne spacje z tekstu skopiowanego z internetu?',
      options: [
        'USUŃ.ZBĘDNE.ODSTĘPY',
        'SUMA.JEŻELI',
        'DZIEŃ.TYG',
        'W.BIEŻĄCA',
      ],
      correctIndex: 0,
      explanation:
        'USUŃ.ZBĘDNE.ODSTĘPY zostawia pojedyncze spacje między wyrazami, a wszystkie zbędne spacje na początku, na końcu i w środku usuwa.',
    },
    {
      id: 'ti-q6',
      topicTag: 'Kopia zapasowa',
      question:
        'Co oznacza popularna zasada kopii zapasowej 3-2-1?',
      options: [
        '3 kopie danych, na 2 różnych nośnikach, z czego 1 poza domem (np. w chmurze).',
        '3 hasła zmieniane co 2 tygodnie w 1 przeglądarce.',
        '3 foldery na tym samym dysku C w 2 plikach ZIP.',
        'Zapisywanie pliku 3 razy przed wyłączeniem komputera.',
      ],
      correctIndex: 0,
      explanation:
        'Zasada 3-2-1 chroni Cię nawet wtedy, gdy laptop się zepsuje lub zostanie skradziony — zawsze masz kopię w innym miejscu.',
    },
    {
      id: 'ti-q7',
      topicTag: 'Phishing',
      question:
        'Dostajesz pilny e-mail rzekomo z banku: „Twoje konto zostanie zablokowane za 10 minut! Kliknij link i zaloguj się”. Co robisz?',
      options: [
        'Nie klikam linku — zamykam maila i sam wpisuję oficjalny adres banku w przeglądarce lub otwieram aplikację banku.',
        'Szybko klikam link, żeby zdążyć przed blokadą.',
        'Odpowiadam na maila i podaję PESEL, żeby potwierdzić tożsamość.',
        'Przesyłam maila znajomym, żeby też kliknęli.',
      ],
      correctIndex: 0,
      explanation:
        'Presja czasu i straszenie blokadą to klasyczna sztuczka phishingu. Zawsze wchodź do banku samodzielnie, nigdy z linku w wiadomości.',
    },
    {
      id: 'ti-q8',
      topicTag: 'Bezpieczeństwo 2FA',
      question:
        'Dlaczego warto włączyć weryfikację dwuetapową (2FA) na poczcie i koncie uczelnianym?',
      options: [
        'Bo nawet jeśli ktoś ukradnie Twoje hasło, nie zaloguje się bez drugiego kodu z Twojego telefonu.',
        'Bo dzięki temu można ustawić krótsze hasło typu 1234.',
        'Bo przyspiesza prędkość internetu Wi-Fi.',
        'Bo automatycznie powiększa miejsce w chmurze.',
      ],
      correctIndex: 0,
      explanation:
        '2FA dokłada drugą warstwę ochrony. Samo hasło przestaje wystarczać do włamania na konto.',
    },
    {
      id: 'ti-q9',
      topicTag: 'Skrót klawiszowy',
      question:
        'Który klawisz w Excelu najszybciej dodaje znaki dolara ($) do zaznaczonego adresu komórki w formule?',
      options: ['F4', 'F1', 'Esc', 'Tab'],
      correctIndex: 0,
      explanation:
        'Klawisz F4 przełącza adres między A1 -> $A$1 -> A$1 -> $A1 bez ręcznego wpisywania znaków dolara.',
    },
    {
      id: 'ti-q10',
      topicTag: 'Praca z datami',
      question:
        'W komórce A2 jest data 2026-12-20, a w B2 data 2026-12-10. Jaki wynik da formuła =DNI(A2; B2)?',
      options: ['10', '-10', '30', 'Błąd #WARTOŚĆ!'],
      correctIndex: 0,
      explanation:
        'Funkcja DNI(data_końcowa; data_początkowa) odejmuje drugą datę od pierwszej: 20 grudnia minus 10 grudnia to dokładnie 10 dni.',
    },
  ],
  practiceExercises: [
    {
      id: 'ti-ex-1',
      numberLabel: 'Zadanie 1',
      title: 'Pilnowanie terminów projektów (DZIŚ + JEŻELI)',
      difficulty: 'podstawowe',
      task: 'W komórce C2 wpisz formułę, która policzy, ile dni zostało do terminu z B2 (względem dzisiejszej daty). W D2 napisz formułę, która pokaże „Po terminie”, jeśli liczba dni jest mniejsza od 0, albo „W terminie”.',
      table: {
        caption: 'Harmonogram zaliczeń (komórki A1:D4)',
        columns: ['Wiersz', 'A (Projekt)', 'B (Termin)', 'C (Zostało dni)', 'D (Status)'],
        rows: [
          ['2', 'Raport Excel', '2026-12-15', '?', '?'],
          ['3', 'Prezentacja IT', '2026-12-02', '?', '?'],
          ['4', 'Baza danych', '2026-12-22', '?', '?'],
        ],
      },
      hint: 'W kolumnie C użyj funkcji DNI(B2; DZIŚ()) albo prostego odejmowania =B2-DZIŚ(). W kolumnie D użyj funkcji JEŻELI.',
      stepByStep: [
        'W komórce C2 wpisz =DNI(B2; DZIŚ()). Jeśli wynik jest dodatni, masz jeszcze tyle dni. Jeśli ujemny — termin już minął.',
        'Ustaw format komórki C2 na „Ogólne” lub „Liczbowe” (żeby nie wyświetliła się jako data).',
        'W komórce D2 wpisz =JEŻELI(C2<0; "Po terminie"; "W terminie").',
        'Skopiuj obie formuły w dół do wiersza 4.',
      ],
      solutionFormula:
        '=DNI(B2; DZIŚ())   |   =JEŻELI(C2<0; "Po terminie"; "W terminie")',
      solutionExplanation:
        'Funkcja DZIŚ() sama aktualizuje datę każdego dnia, więc tabela codziennie pokazuje świeżą liczbę dni i status każdego projektu.',
      keywords: ['DZIŚ', 'DNI', 'JEŻELI', 'termin', 'harmonogram'],
    },
    {
      id: 'ti-ex-2',
      numberLabel: 'Zadanie 2',
      title: 'Sprawdzanie weekendów w grafiku (DZIEŃ.TYG)',
      difficulty: 'podstawowe',
      task: 'W komórce B2 napisz formułę, która sprawdzi datę dyżuru z A2 i wpisze „Dodatek weekendowy”, jeśli to sobota lub niedziela, a w dni robocze wpisze „Stawka zwykła”.',
      table: {
        caption: 'Grafik dyżurów (komórki A1:B4)',
        columns: ['Wiersz', 'A (Data dyżuru)', 'B (Rodzaj stawki)'],
        rows: [
          ['2', '2026-12-11 (piątek)', '?'],
          ['3', '2026-12-12 (sobota)', '?'],
          ['4', '2026-12-13 (niedziela)', '?'],
        ],
      },
      hint: 'Użyj DZIEŃ.TYG(A2; 2). Z dwójką na końcu sobota to 6, a niedziela to 7 — czyli weekend to warunek >5.',
      stepByStep: [
        'Zacznij w B2 od =JEŻELI(.',
        'Wpisz warunek: DZIEŃ.TYG(A2; 2)>5 (sprawdza, czy to 6. lub 7. dzień tygodnia).',
        'Po średniku wpisz "Dodatek weekendowy".',
        'Po kolejnym średniku wpisz "Stawka zwykła" i zamknij nawias.',
      ],
      solutionFormula:
        '=JEŻELI(DZIEŃ.TYG(A2; 2)>5; "Dodatek weekendowy"; "Stawka zwykła")',
      solutionExplanation:
        'Piątek zwraca numer 5 (nie jest > 5 -> Stawka zwykła). Sobota zwraca 6, a niedziela 7 (oba > 5 -> Dodatek weekendowy).',
      keywords: ['DZIEŃ.TYG', 'weekend', 'JEŻELI', 'grafik'],
    },
    {
      id: 'ti-ex-3',
      numberLabel: 'Zadanie 3',
      title: 'Przeliczanie cen brutto z zablokowanym VAT ($)',
      difficulty: 'srednie',
      task: 'W komórce C2 napisz formułę liczącą cenę brutto (cena netto z B2 powiększona o stawkę VAT z komórki E1). Formuła musi działać poprawnie po skopiowaniu z C2 do C4.',
      table: {
        caption: 'Cennik sklepu (A1:C4) oraz stawka VAT w E1',
        columns: ['Wiersz', 'A (Towar)', 'B (Netto zł)', 'C (Brutto zł)', 'E (Stawka VAT)'],
        rows: [
          ['1', 'Nagłówek', 'Netto', 'Brutto', '23% (komórka E1)'],
          ['2', 'Myszka', '100', '?', ''],
          ['3', 'Klawiatura', '200', '?', ''],
          ['4', 'Słuchawki', '150', '?', ''],
        ],
      },
      hint: 'Pomnóż B2 przez (1 + $E$1). Bez znaków dolara przy E1 Excel po skopiowaniu w dół pomnoży przez puste komórki E2 i E3!',
      stepByStep: [
        'Kliknij komórkę C2 i wpisz =B2*(1+E1).',
        'Postaw kursor na E1 i naciśnij F4, żeby zamienić E1 na $E$1.',
        'Zatwierdź Enterem — dla myszki 100 zł wyjdzie 123 zł.',
        'Przeciągnij C2 w dół do C4: B2 zamieni się w B3 i B4, a $E$1 pozostanie zablokowane.',
      ],
      solutionFormula: '=B2*(1+$E$1)',
      solutionExplanation:
        'Dla 100 zł wynik to 123 zł, dla 200 zł to 246 zł, a dla 150 zł to 184,50 zł. Blokada $E$1 chroni formułę przed błędem podczas kopiowania.',
      keywords: ['dolar', '$E$1', 'VAT', 'brutto', 'adresowanie bezwzględne'],
    },
    {
      id: 'ti-ex-4',
      numberLabel: 'Zadanie 4',
      title: 'Bezpieczne wyszukiwanie pracownika (JEŻELI.BŁĄD + WYSZUKAJ.PIONOWO)',
      difficulty: 'egzaminacyjne',
      task: 'W komórce B2 wpisz formułę, która po numerze karty z A2 znajdzie nazwisko pracownika w spisie E2:F4. Jeśli numer karty nie istnieje, zamiast błędu #N/D ma się pojawić napis „Nieznana karta”.',
      table: {
        caption: 'Wejścia do biura (A1:B3) oraz Spis kart (E1:F4)',
        columns: ['Wiersz', 'A (Nr karty)', 'B (Pracownik)', 'E (Nr karty)', 'F (Nazwisko)'],
        rows: [
          ['2', 'K-102', '?', 'K-101', 'Kowalski'],
          ['3', 'K-999', '?', 'K-102', 'Nowak'],
          ['4', '', '', 'K-103', 'Wiśniewska'],
        ],
      },
      hint: 'Owiń całe WYSZUKAJ.PIONOWO funkcją JEŻELI.BŁĄD(..., "Nieznana karta"). Zablokuj tabelę spisową jako $E$2:$F$4.',
      stepByStep: [
        'Najpierw napisz samo wyszukiwanie: WYSZUKAJ.PIONOWO(A2; $E$2:$F$4; 2; FAŁSZ).',
        'Dla K-102 zwróci „Nowak”, ale dla K-999 zwróci błąd #N/D.',
        'Dodaj na początku JEŻELI.BŁĄD(, a na końcu ; "Nieznana karta").',
        'Skopiuj w dół — przy K-999 pojawi się czytelny napis „Nieznana karta”.',
      ],
      solutionFormula:
        '=JEŻELI.BŁĄD(WYSZUKAJ.PIONOWO(A2; $E$2:$F$4; 2; FAŁSZ); "Nieznana karta")',
      solutionExplanation:
        'JEŻELI.BŁĄD dba o porządek w raporcie: gdy WYSZUKAJ.PIONOWO nie znajdzie karty K-999, podmienia brzydki błąd #N/D na zrozumiały komunikat.',
      keywords: ['JEŻELI.BŁĄD', 'WYSZUKAJ.PIONOWO', '#N/D', 'karty'],
    },
  ],
};
