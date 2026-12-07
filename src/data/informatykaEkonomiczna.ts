import type { SubjectModuleData } from '../types/subjectContent.ts';

export const informatykaEkonomicznaData: SubjectModuleData = {
  subjectId: 'informatyka-ekonomiczna',
  title: 'Informatyka Ekonomiczna',
  subtitle:
    'Wszystko z Twoich plików Excela (podstawy, błędy, poprawność danych, formuły, funkcje logiczne, wyszukiwanie, daty, sumy częściowe, filtry, tabele przestawne oraz Zadania i Zadania2) wytłumaczone na chłopski rozum.',
  accent: 'cyan',
  cheatSheetSections: [
    {
      id: 'ie-dzial-1',
      chapterNumber: 1,
      shortTitle: 'Podstawy i formaty',
      title: 'Dział 1: Podstawy Excela, skróty i formatowanie',
      subtitle: 'Poruszanie się (Ctrl+strzałki, PageUp/Down), zaznaczanie (Shift, Ctrl), formatowanie jako „ubranie dla liczby” oraz ZAOKR().',
      cards: [
        {
          id: 'ie-card-nawigacja',
          title: 'Poruszanie się, zaznaczanie i edycja (F2, Ctrl, Shift)',
          whatIsIt:
            'Strzałki oraz PageUp i PageDown przesuwają Cię po arkuszu. Ctrl + strzałka skacze od razu na sam koniec bloku danych. Shift + strzałki zaznacza ciągły blok, a przytrzymanie Ctrl pozwala zaznaczyć osobne kawałki w różnych miejscach. Klawisz F2 otwiera komórkę do poprawki i podświetla na kolorowo jej odwołania.',
          lifeAnalogy:
            'Zwykłe strzałki to schody po jednym stopniu. Ctrl + strzałka to winda na sam dół bloku. Klawisz F2 jest jak zajrzenie pod maskę auta, żeby zobaczyć, co jest do czego podłączone.',
          simpleExample:
            'W pliku podstaw masz blok liczb i blok liter (AAAA, BBBB). Klikasz pierwszą liczbę, wciskasz Ctrl + strzałka w dół i lądujesz na końcu bloku. Przytrzymując Ctrl, zaznaczasz tylko same liczby i zmieniasz im kolor na niebieski.',
          formulaLabel: 'Najważniejsze skróty z arkusza podstaw',
          formulaOrSyntax:
            'Ctrl+Strzałka (koniec bloku) · Shift+Strzałki (zaznaczanie) · Ctrl+klik (osobne bloki) · F2 (edycja/podgląd) · Esc (anuluj) · Ctrl+A (cały arkusz)',
          miniGrid: {
            caption: 'Fragment arkusza 1.1–1.3 (zaznaczanie i poprawianie tekstu przez F2)',
            columns: ['', 'B (Liczby)', 'C (Liczby)', 'G (Teksty)', 'H (Uwaga)'],
            rows: [
              ['1', '0,2208', '0,5428', 'AAAA', 'Ctrl+strzałka skacze po bloku'],
              ['2', '0,8523', '0,4315', 'OOOO', 'F2 poprawia „Kurs Word\'a” -> „Kurs Excel\'a”'],
            ],
          },
          keywords: [
            'strzałki',
            'PageUp',
            'PageDown',
            'Ctrl',
            'Shift',
            'F2',
            'Delete',
            'Ctrl+C',
            'Ctrl+V',
          ],
        },
        {
          id: 'ie-card-formatowanie',
          title: 'Formatowanie komórek — wygląd bez zmiany liczby (0,123 * 1000 = 123)',
          whatIsIt:
            'Formatowanie zmienia TYLKO wygląd na ekranie (procenty, waluta, data, czas, ułamek). Prawdziwa liczba w środku zostaje taka sama. Jeśli ukryjesz cyfry po przecinku, Excel nadal liczy na długiej liczbie — do prawdziwego zaokrąglenia użyj funkcji ZAOKR().',
          lifeAnalogy:
            'Formatowanie jest jak ubranie na człowieku. Możesz założyć dres albo garnitur, ale w środku nadal jesteś tą samą osobą.',
          simpleExample:
            'Z pliku 2.1: wpisujesz 0,35 i dajesz format Procentowy — widzisz 35%. Wpisujesz 0,123 i pokazujesz tylko 1 miejsce po przecinku — widzisz 0,1, ale gdy pomnożysz przez 1000, wynik to 123 (a nie 100!). Żeby wyszło 100, użyj =ZAOKR(B22; 1)*1000.',
          formulaLabel: 'Prawdziwe zaokrąglenie zamiast samego formatu',
          formulaOrSyntax: '=ZAOKR(B22; 1)   |   0,35 -> 35% · 45123 -> data · 0,7569444 -> 18:10',
          miniGrid: {
            caption: 'Prawdziwe liczby z arkusza 2.1 (Formatowanie komórek)',
            columns: ['', 'B (Wpisana liczba)', 'C (Format)', 'D (Na ekranie)'],
            rows: [
              ['1', '0,35', 'Procentowy (0 miejsc)', '35%'],
              ['2', '0,7569444', 'Czasowy (HH:MM)', '18:10'],
              ['3', '0,3333333', 'Ułamkowy (do 3 cyfr)', '1/3'],
              ['4', '0,123 * 1000', '1 miejsce po przecinku', 'Pokazuje 0,1, ale wynik = 123!'],
            ],
          },
          keywords: [
            'formatowanie',
            '0,35',
            '35%',
            '0,123',
            '45123',
            'ZAOKR',
            'zaokrąglanie',
            'Chroń arkusz',
          ],
        },
        {
          id: 'ie-card-wyczysc-ochrona',
          title: 'Czyszczenie, ukrywanie i ochrona arkusza (blokowanie formuł)',
          whatIsIt:
            'Klawisz Delete kasuje tylko tekst lub liczbę, ale zostawia kolor i format. Pełne czyszczenie zrobisz przez Narzędzia główne -> Wyczyść -> Wszystko. Blokowanie komórek z formułami zaczyna działać dopiero, gdy włączysz Recenzja -> Chroń arkusz (pamiętaj wcześniej odblokować komórki do wpisywania!).',
          lifeAnalogy:
            'Klawisz Delete ściera napis z tablicy, ale zostawia ramkę i kolor. Ochrona arkusza to szyba na gablocie: każdy widzi wynik, ale nikt nie popsuje formuły.',
          simpleExample:
            'W ćwiczeniu ze szkołą językową (rabaty 0%, 10%, 20%) odblokowujesz kolumnę „cena katalogowa”, zostawiasz zablokowane formuły rabatów i włączasz Recenzja -> Chroń arkusz.',
          formulaLabel: 'Gdzie kliknąć w polskim Excelu',
          formulaOrSyntax:
            'Narzędzia główne -> Wyczyść (Wszystko / Zawartość / Formatowanie)  |  Recenzja -> Chroń arkusz',
          miniGrid: {
            caption: 'Różnica w menu Wyczyść (arkusz 5.3)',
            columns: ['', 'Opcja', 'Co dokładnie usuwa?'],
            rows: [
              ['1', 'Wyczyść zawartość (Delete)', 'Tylko liczbę/tekst, kolory zostają'],
              ['2', 'Wyczyść formatowanie', 'Tylko kolory i ramki, liczby zostają'],
              ['3', 'Wyczyść wszystko', 'Czyści komórkę do białej kratki'],
            ],
          },
          keywords: ['Wyczyść', 'Delete', 'Chroń arkusz', 'blokowanie komórek', 'ukrywanie'],
        },
      ],
    },
    {
      id: 'ie-dzial-2',
      chapterNumber: 2,
      shortTitle: 'Błędy i poprawność',
      title: 'Dział 2: Błędy w Excelu i poprawność danych',
      subtitle: 'Wszystkie błędy na # (###, #ARG!, #DZIEL/0!, #NAZWA?, #N/D!, #ADR! + Ctrl+Z), nazwy z F5, komentarze, Poprawność danych i wykresy liniowe.',
      cards: [
        {
          id: 'ie-card-bledy-1',
          title: '###, #ARG!, #DZIEL/0! oraz #NAZWA?',
          whatIsIt:
            '### oznacza za wąską kolumnę (czasem pod ###### chowa się inny błąd!). #ARG! to zły typ danych, np. pierwiastek z tekstu albo a + 2. #DZIEL/0! to dzielenie np. 2 przez pustą komórkę lub zero. #NAZWA? to literówka w nazwie funkcji albo zły adres (np. VB zamiast B).',
          lifeAnalogy:
            '### to za mała ramka na zdjęcie. #DZIEL/0! to dzielenie 2 zł na zero osób. #ARG! to dodawanie litery „a” do liczby 2. #NAZWA? to przekręcone nazwisko na kopercie.',
          simpleExample:
            'Z arkusza 3.2–3.5: poszerz kolumnę D, żeby zobaczyć co siedzi pod ######. Zmień tekst „a” na liczbę, żeby znikło #ARG!. Popraw adres VB na B, żeby znikło #NAZWA?.',
          formulaLabel: 'Przykłady prosto z arkusza błędów',
          formulaOrSyntax:
            'za wąska kolumna -> ###  |  =a+2 -> #ARG!  |  =2/pusta -> #DZIEL/0!  |  =VB2+2 -> #NAZWA?',
          miniGrid: {
            caption: 'Błędy 3.2–3.5 z naszego pliku',
            columns: ['', 'Kod błędu', 'Przykład z pliku', 'Szybka naprawa'],
            rows: [
              ['1', '###', 'Liczba nie mieści się w kolumnie', 'Poszerz kolumnę'],
              ['2', '#ARG!', 'a + 2 lub pierwiastek z tekstu', 'Wpisz liczbę zamiast tekstu'],
              ['3', '#DZIEL/0!', '2 podzielone przez pustą komórkę', 'Wpisz liczbę różną od 0'],
              ['4', '#NAZWA?', 'Zamiast B wpisano VB lub literówka', 'Popraw adres / nazwę funkcji'],
            ],
          },
          keywords: ['###', '#ARG!', '#DZIEL/0!', '#NAZWA?', 'VB', 'błędy'],
        },
        {
          id: 'ie-card-bledy-2',
          title: '#N/D!, #ADR!, #LICZBA! (35^500) i #ZERO! (brak przecięcia)',
          whatIsIt:
            '#N/D! znaczy „brak wartości” (czasem wpisuje się go celowo, aż uzupełnisz liczbę). #ADR! to najcięższy błąd — skasowałeś wiersz używany przez formułę, więc OD RAZU wciśnij Ctrl + Z. #LICZBA! pojawia się przy za wielkiej liczbie (np. 35^500). #ZERO! to brak części wspólnej, gdy zapomnisz średnika między zakresami.',
          lifeAnalogy:
            '#ADR! to zburzenie budynku, na który wskazywała mapa — jedyny szybki ratunek to natychmiastowe Ctrl + Z. #LICZBA! to kalkulator, któremu zabrakło miejsc na ekranie dla 35^500.',
          simpleExample:
            'W pliku 3.7–3.9: usunięcie wiersza niszczy adres -> #ADR! (cofnij Ctrl + Z). Podniesienie 35 do potęgi 500 daje #LICZBA!. Brak średnika między wierszami 1,2,3 i 4,5,6 w SUMA daje błąd przecięcia #ZERO!.',
          formulaLabel: 'Błędy 3.6–3.9 i ratunek Ctrl + Z',
          formulaOrSyntax:
            'brak w tabeli -> #N/D!  |  usunięty wiersz -> #ADR! (Ctrl+Z!)  |  =35^500 -> #LICZBA!  |  brak średnika -> #ZERO!',
          miniGrid: {
            caption: 'Błędy 3.6–3.9 z naszego pliku',
            columns: ['', 'Kod błędu', 'Przykład z pliku', 'Co zrobić?'],
            rows: [
              ['1', '#N/D!', 'Brak wartości (lub wpisany celowo)', 'Uzupełnij brakującą wartość'],
              ['2', '#ADR!', 'Usunięto wiersz ze wzoru', 'Natychmiast wciśnij Ctrl + Z'],
              ['3', '#LICZBA!', '=35^500 (za duża liczba)', 'Sprawdź potęgę / zakres liczb'],
              ['4', '#ZERO!', 'Brak średnika między 2 zakresami', 'Wstaw średnik (;)'],
            ],
          },
          keywords: ['#N/D!', '#ADR!', '#LICZBA!', '#ZERO!', 'Ctrl+Z', '35^500', 'błędy'],
        },
        {
          id: 'ie-card-nazwy-okna',
          title: 'Nazwy (F5, Menedżer nazw), komentarze i blokowanie okienek',
          whatIsIt:
            'Komórce lub tabeli możesz nadać nazwę (Formuły -> Definiuj nazwę, BEZ spacji!), a potem skakać do niej klawiszem F5. Nazwy usuwasz w Menedżerze nazw. Komentarz dodasz przez Wstawianie -> Komentarz (znacznik w rogu komórki). Duże tabele ułatwia Widok -> Zablokuj okienka (albo Podziel / Nowe okno).',
          lifeAnalogy:
            'Nazwa „tutaj” na komórce K200 to zakładka w książce — klikasz F5 i otwierasz od razu właściwą stronę. Zablokowanie okienek przykleja nagłówki u góry ekranu.',
          simpleExample:
            'Z pliku 5.1–5.5: nadajesz komórce K200 nazwę „tutaj”, wracasz na górę i skaczesz do niej przez F5. W arkuszu „ułatwienia” włączasz Widok -> Zablokuj okienka, żeby pierwszy wiersz nie uciekał przy przewijaniu.',
          formulaLabel: 'Ścieżki z arkusza ułatwień',
          formulaOrSyntax:
            'Formuły -> Definiuj nazwę / Menedżer nazw  |  Skok: F5  |  Wstawianie -> Komentarz  |  Widok -> Zablokuj okienka',
          miniGrid: {
            caption: 'Zasady z arkusza 5.1–5.7',
            columns: ['', 'Narzędzie', 'Gdzie kliknąć / skrót'],
            rows: [
              ['1', 'Skok do nazwanej komórki („tutaj”)', 'Klawisz F5 -> wybierz nazwę'],
              ['2', 'Komentarz z instrukcją', 'Wstawianie -> Komentarz (plamka w rogu)'],
              ['3', 'Zablokowanie nagłówków', 'Widok -> Zablokuj okienka (lub Podziel)'],
            ],
          },
          keywords: ['nazwy', 'F5', 'tutaj', 'Menedżer nazw', 'komentarz', 'Zablokuj okienka', 'Podziel'],
        },
        {
          id: 'ie-card-poprawnosc-wykres',
          title: 'Poprawność danych (MAG001) oraz wykres liniowy (X, Y, Z, P)',
          whatIsIt:
            'Dane -> Narzędzia danych -> Poprawność danych blokuje błędne wpisy (np. ujemną cenę lub zły kod). Wstawianie -> Wykres liniowy rysuje dane (także z formuł!). UWAGA Z WYKŁADU: wartości osi X nie mogą zostać jako krzywa w Wpisach legendy — usuń serię X przyciskiem „Usuń” i wrzuć ją w „Etykiety osi poziomej -> Edytuj”!',
          lifeAnalogy:
            'Poprawność danych to bramka na lotnisku — nie wpuści za dużego bagażu. Edycja serii na wykresie to dopisanie nowej linii w innym kolorze na tym samym rysunku.',
          simpleExample:
            'Z pliku 7.1: w tabeli Warszawa/Kraków/Gdańsk ustawiasz ID produktu 1000–9999, cena >= 0, ilość > 0 i kod magazynowy (np. MAG001) dokładnie 6 znaków. W pliku 6.1–6.5 rysujesz wykres liniowy dla X, Y, Z i przez „Zaznacz dane -> Dodaj” dorzucasz serię P (D3 i D4:D28).',
          formulaLabel: 'Ścieżki w polskim Excelu',
          formulaOrSyntax:
            'Dane -> Poprawność danych (ID 1000–9999; Cena >=0; Ilość >0; Kod = 6 znaków)  |  Projekt wykresu -> Zaznacz dane -> Dodaj',
          miniGrid: {
            caption: 'Przykładowe wiersze z arkusza 7.1 (Poprawność danych)',
            columns: ['', 'B (Miasto)', 'C (ID 1000–9999)', 'D (Kod 6 zn.)', 'E (Ilość >0)', 'F (Cena >=0)'],
            rows: [
              ['1', 'Warszawa', '1023', 'MAG001', '12', '35,50'],
              ['2', 'Kraków', '2540', 'MAG245', '5', '120,00'],
              ['3', 'Gdańsk', '3890', 'MAG350', '8', '240,75'],
            ],
          },
          keywords: [
            'Poprawność danych',
            'MAG001',
            '1000',
            '9999',
            '6 znaków',
            'wykres liniowy',
            'Zaznacz dane',
            'legenda',
          ],
        },
      ],
    },
    {
      id: 'ie-dzial-3',
      chapterNumber: 3,
      shortTitle: 'Adresy ($) i logika',
      title: 'Dział 3: Adresowanie komórek ($) i funkcje logiczne',
      subtitle: 'Adres względny vs pinezka $ ($B$58, $B12, D$8), kreator funkcji, zagnieżdżanie oraz JEŻELI, ORAZ, LUB, NIE, PRAWDA, FAŁSZ.',
      cards: [
        {
          id: 'ie-card-adresowanie-dolary',
          title: 'Adres względny (C5) vs pinezka $ ($B$58, $B12, D$8)',
          whatIsIt:
            'Zwykły adres (np. B30 lub C5) przesuwa się przy kopiowaniu — świetnie przy 3^x, ale psuje tabelę x - średnia, bo adres średniej B58 ucieka piętro niżej! Znak $ przybija adres jak pinezka: $B$58 blokuje całą komórkę, $B12 tylko kolumnę B, a D$8 tylko wiersz 8.',
          lifeAnalogy:
            'Adres względny to „spójrz jedną kratkę w lewo”. Znak $ to pinezka w tablicy korkowej — ten jeden adres nigdy nie drgnie, choćbyś skopiował wzór na 100 wierszy.',
          simpleExample:
            'Z arkusza 1.5 (tabela iloczynów): w wierszu 87 masz wskaźniki 0,3; 0,5; 0,7, a w kolumnie B liczby 100..500. Piszesz jedną formułę =$B88*C$87 i kopiujesz na całą tabelę! Kolumna B stoi w miejscu, a wiersz 87 stoi w miejscu.',
          formulaLabel: 'Wszystkie 3 rodzaje pinezek dolara (skrót F4)',
          formulaOrSyntax: '=$C$7 (cała komórka)  |  =$B12 (kolumna B)  |  =D$8 (wiersz 8)  |  =$B88*C$87',
          miniGrid: {
            caption: 'Tabela iloczynów z arkusza 1.5 (jedno =$B88*C$87 na całą tabelę!)',
            columns: ['', 'B (Liczba)', 'C (0,3)', 'D (0,5)', 'E (0,7)'],
            rows: [
              ['88', '100', '=$B88*C$87 -> 30', '50', '70'],
              ['89', '200', '60', '100', '140'],
              ['90', '300', '90', '150', '210'],
            ],
          },
          keywords: ['$', '$C$7', '$B12', 'D$8', 'F4', 'adres względny', 'bezwzględny', 'iloczyn'],
        },
        {
          id: 'ie-card-funkcje-zagniezdzanie',
          title: 'Znak =, Kreator funkcji, zagnieżdżanie i zakres (:) vs zbiór (;)',
          whatIsIt:
            'Każdą formułę zaczynasz od = (możesz też użyć kreatora fx). Zagnieżdżanie to wpisanie funkcji w środku innej funkcji — Excel liczy najpierw środek. Zakres ciągły piszesz z dwukropkiem (A1:B3), a kilka osobnych komórek lub zakresów rozdzielasz średnikiem (;). Skrót Ctrl + ~ pokazuje wszystkie formuły w arkuszu.',
          lifeAnalogy:
            'Zagnieżdżanie to matrioszka (lalka w lalce): najpierw otwierasz mniejszą w środku i bierzesz jej wynik, a potem liczy zewnętrzna funkcja.',
          simpleExample:
            'Z arkusza 2.3: chcesz policzyć pierwiastek z logarytmu naturalnego z 250. Zamiast dwóch komórek (5,5215 i potem 2,3498) piszesz w jednej komórce =PIERWIASTEK(LN(250)) i od razu dostajesz 2,3498.',
          formulaLabel: 'Zagnieżdżanie i zakres vs zbiór',
          formulaOrSyntax: '=PIERWIASTEK(LN(250))   |   =SUMA(B60:C62)   |   =SUMA(B68:B70; C68; C70)',
          miniGrid: {
            caption: 'Przykład z arkusza 2.3 dla liczby 250',
            columns: ['', 'Sposób', 'Formuła', 'Wynik'],
            rows: [
              ['1', 'Krok 1 (środek)', '=LN(250)', '5,5215'],
              ['2', 'Krok 2 (zewnątrz)', '=PIERWIASTEK(5,5215)', '2,3498'],
              ['3', 'Zagnieżdżone w 1 komórce', '=PIERWIASTEK(LN(250))', '2,3498'],
            ],
          },
          keywords: ['=', 'fx', 'PIERWIASTEK', 'LN', '250', 'zagnieżdżanie', 'Ctrl+~', 'zakres', 'zbiór'],
        },
        {
          id: 'ie-card-jezeli',
          title: 'Funkcja JEŻELI i zagnieżdżone JEŻELI',
          whatIsIt:
            'JEŻELI sprawdza warunek (prawda albo fałsz). Gdy prawda — wpisuje pierwszą odpowiedź. Gdy fałsz — drugą. W miejsce „fałsz” możesz wpisać kolejne JEŻELI, żeby obsłużyć 3 lub więcej przypadków (np. wygrana Kasi, wygrana Ani albo remis).',
          lifeAnalogy:
            'Jak rozwidlenie drogi ze znakiem: jeśli warunek jest spełniony, skręcasz w lewo; jeśli nie — jedziesz w prawo.',
          simpleExample:
            'Z arkusza 1.4: rachunek (kwota 750 + podatek 75 + dojazd 37,5 + kaucja 11,25 = 873,75 zł) nie może przekroczyć 1000 zł. Wpisujesz =JEŻELI(SUMA(B58:E58)>1000; "Błąd"; SUMA(B58:E58)).',
          formulaLabel: 'Składnia i przykład z pliku 1.3–1.4',
          formulaOrSyntax:
            '=JEŻELI(SUMA(B58:E58)>1000; "Błąd"; SUMA(B58:E58))   |   =JEŻELI(C76<D76; "Kasia"; JEŻELI(C76=D76; "remis"; "Ania"))',
          miniGrid: {
            caption: 'Zadanie z biegami Kasi i Ani z arkusza 1.5 (wygrywa krótszy czas!)',
            columns: ['', 'B (Próba)', 'C (Kasia)', 'D (Ania)', 'E (Wygrała)'],
            rows: [
              ['1', '1.', '15,2', '16,0', 'Kasia (krótszy czas)'],
              ['2', '2.', '14,8', '14,8', 'remis'],
              ['3', '3.', '13,9', '14,3', 'Kasia'],
            ],
          },
          keywords: ['JEŻELI', 'Kasia', 'Ania', 'remis', '1000', 'Błąd', 'zagnieżdżone'],
        },
        {
          id: 'ie-card-oraz-lub-nie',
          title: 'Funkcje ORAZ, LUB, NIE, PRAWDA() i FAŁSZ()',
          whatIsIt:
            'ORAZ zwraca PRAWDA tylko wtedy, gdy WSZYSTKIE warunki są prawdziwe. LUB zwraca PRAWDA, gdy pasuje CHOCIAŻ JEDEN warunek. NIE odwraca wynik (z prawdy robi fałsz). PRAWDA() i FAŁSZ() zwracają wprost te dwie wartości logiczne.',
          lifeAnalogy:
            'ORAZ to lot samolotem: musisz mieć bilet I paszport. LUB to płatność w sklepie: zapłacisz kartą ALBO gotówką. NIE zawsze mówi dokładnie odwrotnie.',
          simpleExample:
            'Z arkusza 2.5 (osoby): sprawdzamy, czy osoba to mężczyzna ("m"), bez prawa jazdy ("nie") i ma co najmniej 30 lat (>=30). Pasują Nowicjusz Mariusz (48, nie, m) oraz Olejniczak Antoni (32, nie, m).',
          formulaLabel: 'Warunek z zadania 2.5 oraz podstawowe funkcje logiczne',
          formulaOrSyntax:
            '=JEŻELI(ORAZ(F2="m"; E2="nie"; D2>=30); "TAK"; "NIE")  |  =LUB(B2>5; C2>5)  |  =NIE(A2=0)',
          miniGrid: {
            caption: 'Wybrane wiersze z zadania 2.5 (mężczyzna, bez prawa jazdy, wiek >= 30)',
            columns: ['', 'B (Osoba)', 'D (Wiek)', 'E (Prawo j.)', 'F (Płeć)', 'H (Decyzja)'],
            rows: [
              ['2', 'Słodziak Paulina', '41', 'tak', 'k', 'NIE'],
              ['6', 'Nowicjusz Mariusz', '48', 'nie', 'm', 'TAK'],
              ['10', 'Olejniczak Antoni', '32', 'nie', 'm', 'TAK'],
            ],
          },
          keywords: ['ORAZ', 'LUB', 'NIE', 'PRAWDA', 'FAŁSZ', 'Nowicjusz', 'Olejniczak', 'prawo jazdy'],
        },
      ],
    },
    {
      id: 'ie-dzial-4',
      chapterNumber: 4,
      shortTitle: 'Liczenie i szukanie',
      title: 'Dział 4: Liczenie, sumowanie i szukanie w tabelach',
      subtitle: 'LICZ.JEŻELI, SUMA.JEŻELI, ŚREDNIA.JEŻELI, LICZ.WARUNKI oraz WYSZUKAJ.PIONOWO i WYSZUKAJ.POZIOMO (FAŁSZ vs PRAWDA + sortowanie).',
      cards: [
        {
          id: 'ie-card-suma-licz-domy',
          title: 'LICZ.JEŻELI, SUMA.JEŻELI, ŚREDNIA.JEŻELI i LICZ.WARUNKI',
          whatIsIt:
            'SUMA.JEŻELI(zakres; kryteria; suma_zakres) dodaje pasujące wiersze, ŚREDNIA.JEŻELI liczy ich średnią, a LICZ.JEŻELI zlicza same sztuki. Gdy masz 2 lub więcej warunków naraz (np. rok 2011 ORAZ sprzedaż 14000–17000), używasz LICZ.WARUNKI(). Warunki ze znakami > albo < zawsze wpisuj w cudzysłowie (">100000").',
          lifeAnalogy:
            'SUMA.JEŻELI dodaje kwoty z wybranych paragonów. LICZ.JEŻELI liczy same sztuki paragonów, nie zaglądając w ich sumę.',
          simpleExample:
            'Z arkusza przykładu z 4 domami (80 000, 160 000, 240 000, 320 000 zł i prowizje 6 000, 12 000, 18 000, 24 000 zł): suma prowizji dla domów > 100 000 to 12 000 + 18 000 + 24 000 = 54 000 zł. Liczba domów za 320 000 zł to 1.',
          formulaLabel: 'Gotowe wzory do przykładu z 4 domami (B45:C48)',
          formulaOrSyntax:
            '=SUMA.JEŻELI(B45:B48; ">100000"; C45:C48)  -> 54000   |   =LICZ.JEŻELI(B45:B48; 320000)  -> 1',
          miniGrid: {
            caption: 'Dokładna tabela z arkusza SUMA.JEŻELI / LICZ.JEŻELI (B45:C48)',
            columns: ['', 'B (Wartość domu zł)', 'C (Prowizja zł)', 'Czy > 100 000?'],
            rows: [
              ['45', '80 000', '6 000', 'Nie'],
              ['46', '160 000', '12 000', 'Tak'],
              ['47', '240 000', '18 000', 'Tak'],
              ['48', '320 000', '24 000', 'Tak (razem: 54 000 zł)'],
            ],
          },
          keywords: ['SUMA.JEŻELI', 'LICZ.JEŻELI', '80000', '160000', '320000', '54000', 'prowizja', 'domy'],
        },
        {
          id: 'ie-card-catering-vat',
          title: 'Podsumowanie stawek VAT w cateringu (w tym stawka „zw”)',
          whatIsIt:
            'Gdy w kolumnie VAT obok liczb (23%, 8%, 0%) pojawia się napis „zw” (zwolnione), zwykłe mnożenie netto*VAT wyrzuci błąd #ARG!. Wystarczy użyć JEŻELI(H2="zw"; 0; G2*H2), a potem zsumować każdy rodzaj stawki przez SUMA.JEŻELI.',
          lifeAnalogy:
            'Jak kasa fiskalna z osobnymi szufladkami na paragony ze stawką 23%, 8%, 0% i „zw” — na koniec dnia podliczasz każdą szufladkę oddzielnie.',
          simpleExample:
            'Z zadania 2 (catering firmy X): Zestaw lunchowy A (25 szt × 22 zł = 550 zł netto, VAT 8% -> 44 zł), Wynajem zastawy (100 zł, stawka „zw” -> VAT 0 zł). Podsumowanie dla 8%: =SUMA.JEŻELI($H$2:$H$9; 0,08; $G$2:$G$9).',
          formulaLabel: 'Kwota VAT z obsługą „zw” oraz podsumowanie stawek',
          formulaOrSyntax:
            '=JEŻELI(H2="zw"; 0; G2*H2)   |   =SUMA.JEŻELI($H$2:$H$9; H12; $G$2:$G$9)',
          miniGrid: {
            caption: 'Fragment rachunku cateringu z zadania 2',
            columns: ['', 'C (Pozycja)', 'G (Netto zł)', 'H (VAT)', 'I (Kwota VAT)'],
            rows: [
              ['1', 'Zestaw lunchowy A', '550,00', '8%', '44,00'],
              ['3', 'Usługa dostawy', '50,00', '23%', '11,50'],
              ['8', 'Wynajem zastawy', '100,00', 'zw', '0,00 (bez #ARG!)'],
            ],
          },
          keywords: ['catering', 'VAT', 'zw', 'SUMA.JEŻELI', 'JEŻELI', 'netto', 'brutto'],
        },
        {
          id: 'ie-card-wyszukaj-falsz',
          title: 'WYSZUKAJ.PIONOWO z FAŁSZ (dokładny symbol, np. B1, B11)',
          whatIsIt:
            'Szuka dokładnej wartości w 1. kolumnie tabeli i pobiera wynik z wybranej kolumny po prawej. Parametr FAŁSZ (0) wymaga idealnego trafienia — tabela nie musi być posortowana, a brak symbolu zwraca #N/D!. Pamiętaj o dolarach ($) wokół tabeli!',
          lifeAnalogy:
            'Jak szukanie ceny w cenniku po kodzie kreskowym: albo kod B11 jest dokładnie na liście (3200,99 zł), albo go nie ma (#N/D!).',
          simpleExample:
            'Z zadania 2 (Lista artykułów): w rejestrze sprzedaży masz symbol B1, B2, B11, B3. Cena z 3. kolumny cennika $B$52:$D$55 to =WYSZUKAJ.PIONOWO(I52; $B$52:$D$55; 3; FAŁSZ).',
          formulaLabel: 'Wzór do zadania z listą artykułów (B1–B11)',
          formulaOrSyntax: '=WYSZUKAJ.PIONOWO(I52; $B$52:$D$55; 3; FAŁSZ)',
          miniGrid: {
            caption: 'Dokładna Lista artykułów z zadania 2',
            columns: ['', 'B (Symbol)', 'C (Nazwa)', 'D (Cena zł)'],
            rows: [
              ['1', 'B1', 'laptop', '2560,85'],
              ['2', 'B11', 'konsola', '3200,99'],
              ['3', 'B2', 'klawiatura', '60,05'],
              ['4', 'B3', 'głośniki', '416,22'],
            ],
          },
          keywords: ['WYSZUKAJ.PIONOWO', 'FAŁSZ', 'B1', 'B11', 'laptop', 'konsola', '#N/D!'],
        },
        {
          id: 'ie-card-wyszukaj-prawda-poziomo',
          title: 'WYSZUKAJ.PIONOWO / POZIOMO z PRAWDA (progi — posortuj rosnąco!)',
          whatIsIt:
            'Tryb PRAWDA szuka przedziału (największej dolnej granicy mniejszej lub równej szukanej liczbie). WAŻNE: 1. kolumna (w pionowo) lub 1. wiersz (w poziomo) MUSI być posortowana rosnąco — inaczej Excel poda złe wyniki!',
          lifeAnalogy:
            'Jak tabela rozmiarów ubrań (S od 160, M od 170, L od 180): jeśli pomieszasz kolejność wzrostu, wpadniesz w zły rozmiar.',
          simpleExample:
            'Z zadania 1 (Schemat premiowania): w pliku progi są pomieszane (2000, 1000, 4000, 0, 3000, 5000). Najpierw sortujesz je rosnąco (0 -> 0, 1000 -> 50, 2000 -> 100, 3000 -> 160, 4000 -> 220, 5000 -> 300), a potem piszesz =WYSZUKAJ.PIONOWO(H37; $B$37:$C$42; 2; PRAWDA).',
          formulaLabel: 'Pionowo i poziomo dla posortowanych progów',
          formulaOrSyntax:
            '=WYSZUKAJ.PIONOWO(H37; $B$37:$C$42; 2; PRAWDA)   |   =WYSZUKAJ.POZIOMO(A5; $G$3:$K$5; 3; PRAWDA)',
          miniGrid: {
            caption: 'Tabela pozioma z arkusza WYSZUKIWANIE (posortowana rosnąco)',
            columns: ['', 'G', 'H', 'I', 'J', 'K'],
            rows: [
              ['3 (Sprzedaż)', '0', '1000', '2000', '3000', '—'],
              ['4 (Podstawa)', '0', '50', '100', '200', '—'],
              ['5 (Procent)', '5%', '10%', '15%', '17%', '—'],
            ],
          },
          keywords: ['WYSZUKAJ.PIONOWO', 'WYSZUKAJ.POZIOMO', 'PRAWDA', 'sortowanie', 'Schemat premiowania', 'finał A'],
        },
      ],
    },
    {
      id: 'ie-dzial-5',
      chapterNumber: 5,
      shortTitle: 'Daty i czas',
      title: 'Dział 5: Daty i czas w Excelu',
      subtitle: 'Dni od 1900-01-01, ułamki doby dla godzin oraz DZIŚ, TERAZ, ROK, MIESIĄC, DZIEŃ, GODZINA, MINUTA, SEKUNDA, DZIEŃ.TYG(data; 2), DATA, CZAS.',
      cards: [
        {
          id: 'ie-card-daty-system',
          title: 'Dzień 1 = 1900-01-01, ułamek doby + DZIŚ, TERAZ, ROK, MIESIĄC, DZIEŃ, DZIEŃ.TYG',
          whatIsIt:
            'Excel liczy dni od 1 stycznia 1900 (dzień 1 = 1900-01-01), a czas jako ułamek doby (12:00 = 0,5; 23:04 = 0,9611). DZIŚ() daje samą datę, a TERAZ() datę i godzinę (skróty wstawienia na stałe: Ctrl+; data, Ctrl+Shift+; godzina). ROK(), MIESIĄC(), DZIEŃ(), GODZINA(), MINUTA(), SEKUNDA() i DZIEŃ.TYG(data; 2) wyciągają kawałki daty.',
          lifeAnalogy:
            'Excel numeruje dni jak kartki w wielkim pamiętniku od 1900 roku. 23 marca 2012 to kartka nr 40991, a 23 marca 2005 to kartka nr 38434.',
          simpleExample:
            'W pliku dat: DZIEŃ.TYG ma 3 metody (1: niedziela=1; 2: poniedziałek=1, niedziela=7; 3: poniedziałek=0). W Polsce prawie zawsze wpisujemy metodę 2: =DZIEŃ.TYG(A2; 2).',
          formulaLabel: 'Wyciąganie kawałków daty i czasu',
          formulaOrSyntax:
            '=TERAZ() | =ROK(C16) | =MIESIĄC(C16) | =DZIEŃ(C16) | =GODZINA(C16) | =MINUTA(C16) | =SEKUNDA(C16) | =DZIEŃ.TYG(C16; 2)',
          miniGrid: {
            caption: 'Prawdziwe przykłady z arkusza Daty i czas',
            columns: ['', 'Data / czas', 'Wewnętrzna liczba Excela'],
            rows: [
              ['1', '1900-01-01', '1'],
              ['2', '2005-03-23', '38434'],
              ['3', '2012-03-23', '40991'],
              ['4', '23:04', '0,96111... (ułamek doby)'],
            ],
          },
          keywords: [
            '1900-01-01',
            '40991',
            '38434',
            'TERAZ',
            'ROK',
            'MIESIĄC',
            'DZIEŃ',
            'GODZINA',
            'MINUTA',
            'SEKUNDA',
            'DZIEŃ.TYG',
          ],
        },
        {
          id: 'ie-card-data-czas-roznica',
          title: 'DATA(), CZAS(), DATA.WARTOŚĆ(), CZAS.WARTOŚĆ() i DATA.RÓŻNICA()',
          whatIsIt:
            'DATA(rok; miesiąc; dzień) i CZAS(godz; min; sek) składają prawdziwą datę i godzinę (uwaga na kolejność: najpierw ROK!). DATA.WARTOŚĆ i CZAS.WARTOŚĆ zamieniają tekst na liczbę Excela. Ukryta funkcja DATA.RÓŻNICA(start; koniec; parametr) liczy pełne lata ("Y"), miesiące ("M") lub dni ("D") między dwiema datami.',
          lifeAnalogy:
            'DATA() składa datę z 3 klocków (rok, miesiąc, dzień). DATA.RÓŻNICA() to kalendarzowa miarka, która od razu mówi, ile pełnych lat albo dni minęło.',
          simpleExample:
            'Z pliku: =DATA(2024; 12; 31) + CZAS(11; 59; 59) daje dokładny moment 2024-12-31 11:59:59. Różnica pełnych lat od rozpoczęcia studiów w 2019: =DATA.RÓŻNICA(B10; DZIŚ(); "Y").',
          formulaLabel: 'Konwersja, składanie i DATA.RÓŻNICA',
          formulaOrSyntax:
            '=DATA(2024; 12; 31) | =CZAS(11; 59; 59) | =DATA.WARTOŚĆ("2005-03-23") | =CZAS.WARTOŚĆ("23:04") | =DATA.RÓŻNICA(A2; B2; "Y")',
          miniGrid: {
            caption: 'Parametry funkcji DATA.RÓŻNICA z arkusza wykładu',
            columns: ['', 'Parametr', 'Co zwraca?'],
            rows: [
              ['1', '"Y" / "M" / "D"', 'Pełne lata / pełne miesiące / dni'],
              ['2', '"YM"', 'Reszta miesięcy po odjęciu pełnych lat'],
              ['3', '"YD" / "MD"', 'Reszta dni (w ramach roku / miesiąca)'],
            ],
          },
          keywords: [
            'DATA',
            'CZAS',
            'DATA.WARTOŚĆ',
            'CZAS.WARTOŚĆ',
            'DATA.RÓŻNICA',
            'YM',
            'YD',
            'MD',
          ],
        },
      ],
    },
    {
      id: 'ie-dzial-6',
      chapterNumber: 6,
      shortTitle: 'Sortowanie i filtry',
      title: 'Dział 6: Sortowanie, filtry i sumy częściowe',
      subtitle: 'Złota zasada sum częściowych (najpierw sortuj!), formatowanie warunkowe, Autofiltr (Ctrl+Shift+L) oraz Filtr zaawansowany (ORAZ vs LUB).',
      cards: [
        {
          id: 'ie-card-sumy-czesciowe',
          title: 'Sumy częściowe: posortuj -> wstaw -> zwijaj poziomy -> „Usuń wszystko”',
          whatIsIt:
            'Sumy częściowe automatycznie dopisują wiersze z sumą lub średnią po każdej grupie. ZASADA NR 1: NAJPIERW POSORTUJ tabelę po kolumnie grupującej! Potem wejdź w Dane -> Konspekt -> Sumy częściowe. Gdy chcesz nałożyć 2–3 podsumowania naraz (jak w zadaniu z hotelami), ODZNACZ „Zamień bieżące sumy częściowe”. Po lewej masz przyciski 1, 2, 3, a usuwasz wszystko przyciskiem „Usuń wszystko”.',
          lifeAnalogy:
            'Jak podliczanie wydatków ze słoika paragonów: najpierw układasz paragony latami (2018, 2019, 2020), a dopiero potem podliczasz średnią w każdej kupce.',
          simpleExample:
            'Z pliku (Malaga, Helsinki, Lwów, Antwerpia 2018–2020): średni koszt tygodniowego pobytu rośnie co roku — 2018: 1440,00 zł, 2019: 1503,75 zł, 2020: 1568,13 zł. Najdroższy region to Północ (1796,67 zł), najtańszy Wschód (1315,83 zł).',
          formulaLabel: 'Dokładna ścieżka w polskim Excelu',
          formulaOrSyntax:
            '1. Dane -> Sortuj  ->  2. Zaznacz tabelę  ->  3. Dane -> Konspekt -> Sumy częściowe  |  Cofnięcie: Usuń wszystko',
          miniGrid: {
            caption: 'Dokładne średnie z arkusza Sumy częściowe (2018–2020)',
            columns: ['', 'Grupa (Rok / Region)', 'Średni koszt tyg. pobytu'],
            rows: [
              ['1', 'Rok 2018 / 2019 / 2020', '1440,00 zł / 1503,75 zł / 1568,13 zł'],
              ['2', 'Północ (Helsinki, Bergen...)', '1796,67 zł'],
              ['3', 'Południe / Zachód / Wschód', '1446,67 zł / 1456,67 zł / 1315,83 zł'],
            ],
          },
          keywords: [
            'sumy częściowe',
            'konspekt',
            'sortowanie',
            'Usuń wszystko',
            'Malaga',
            'Helsinki',
            '2018',
            '1440',
          ],
        },
        {
          id: 'ie-card-fw-komplet',
          title: 'Tekst, powyżej średniej, zakres dat, paski danych, skale kolorów i ikony',
          whatIsIt:
            'W Narzędzia główne -> Formatowanie warunkowe ustawiasz zasady, które same kolorują komórki bez ręcznego malowania. Możesz wyróżnić konkretny napis („mięso”), liczby powyżej średniej, transakcje między dwiema datami, datę „Jutro”, a także dodać paski danych, skale kolorów lub zestawy ikon.',
          lifeAnalogy:
            'Jak inteligentny zakreślacz: sam zaznacza najważniejsze pozycje, a gdy zmieni się kwota w tabeli, kolor natychmiast przenosi się tam, gdzie trzeba.',
          simpleExample:
            'Z naszego pliku (Nowakowska Aniela, Maliniak Wojciech, Kozacki Adam, Adamczak Jacek): wyróżniasz „mięso” (Tekst zawierający), sprzedaż powyżej średniej, daty między 10 a 16 marca 1999, dodajesz paski danych i ikony trendu.',
          formulaLabel: 'Ścieżka w polskim Excelu',
          formulaOrSyntax:
            'Narzędzia główne -> Formatowanie warunkowe -> Reguły wyróżniania / Powyżej średniej / Paski danych / Skale kolorów / Zestawy ikon',
          miniGrid: {
            caption: 'Fragment prawdziwej tabeli z arkusza Formatowanie warunkowe',
            columns: ['', 'A (Nazwisko)', 'B (Data)', 'C (Produkt)', 'D (Wartość)'],
            rows: [
              ['2', 'Nowakowska Aniela', '1999-03-01', 'mięso', '135,00'],
              ['3', 'Maliniak Wojciech', '1999-03-02', 'ryby', '2345,20'],
              ['4', 'Kozacki Adam', '1999-03-05', 'mięso', '433,89'],
              ['6', 'Nowakowska Aniela', '1999-03-10', 'ryby', '234,00'],
            ],
          },
          keywords: [
            'formatowanie warunkowe',
            'mięso',
            'powyżej średniej',
            'paski danych',
            'skale kolorów',
            'zestawy ikon',
            'jutro',
            'Nowakowska',
          ],
        },
        {
          id: 'ie-card-autofiltr-spolki',
          title: 'Autofiltr (Dane -> Filtruj lub Ctrl + Shift + L)',
          whatIsIt:
            'Autofiltr dodaje strzałki na nagłówkach i TYLKO ukrywa niepasujące wiersze — niczego nie kasuje! Masz filtry tekstowe („zaczyna się od”), liczbowe („między”, „pierwsze 10”), dat oraz kolorów. Uwaga na puste wiersze: pusta linia w środku tabeli urywa zasięg filtra!',
          lifeAnalogy:
            'Jak przymknięcie żaluzji: widzisz tylko wybrane banki z kursem 5000–40000 zł, a reszta spółek spokojnie czeka ukryta za żaluzją.',
          simpleExample:
            'Z ćwiczenia 1 (spółki): włączasz Ctrl + Shift + L, w „sektor” wybierasz „banki”, a w „kurs” Filtry liczb -> Między (5000 i 40000) -> zostają BACA, HANDLOWY, PEKAO, BZ WBK, BRE. W ćwiczeniu 2 pusty wiersz po AGORA SA blokuje filtr dla liter B — trzeba zaznaczyć ręcznie całą kolumnę albo usunąć pusty wiersz!',
          formulaLabel: 'Skrót i kluczowa uwaga z ćwiczenia 2',
          formulaOrSyntax:
            'Dane -> Filtruj  |  Ctrl + Shift + L  |  Pusty wiersz urywa filtr — najpierw zaznacz cały zakres!',
          miniGrid: {
            caption: 'Fragment tabeli spółek z ćwiczenia 1 (Autofiltr)',
            columns: ['', 'B (Nazwa)', 'D (Kurs)', 'F (Sektor)'],
            rows: [
              ['1', 'Bank Austria Creditanstalt AG', '26500', 'banki (pasuje)'],
              ['2', 'Bank BPH S.A.', '49900', 'banki (> 40000)'],
              ['3', 'TELEKOMUNIKACJA POLSKA SA', '1970', 'telekom.'],
            ],
          },
          keywords: ['Autofiltr', 'Ctrl+Shift+L', 'AGORA', 'BACA', 'BPH', 'banki', 'pusty wiersz'],
        },
        {
          id: 'ie-card-filtr-zaawansowany-olek',
          title: 'Filtr zaawansowany: ten sam wiersz = ORAZ, osobne wiersze = LUB',
          whatIsIt:
            'Obok tabeli głównej budujesz małą tabelkę kryteriów z identycznymi nagłówkami, a potem klikasz Dane -> Sortuj i filtruj -> Zaawansowane. Warunki w JEDNYM wierszu oznaczają ORAZ (wszystko naraz). Warunki w OSOBNYCH wierszach oznaczają LUB (wystarczy jeden wiersz).',
          lifeAnalogy:
            'Jeden wiersz to jedna sztywna lista wymagań („i to, i to, i to”). Dwa wiersze pod sobą to dwa osobne kupony — wystarczy spełnić pierwszy ALBO drugi.',
          simpleExample:
            'Z tabeli OLEK/BASIA/KASIA (51 osób): 1) M + blond + >=175 w jednym wierszu (ORAZ -> np. OLEK 178, BENEK 180, CASA 175, IKAR 203). 2) Kobieta o włosach blond LUB czarnych: wpisujesz dwa wiersze: „K | blond” oraz „K | czarne”.',
          formulaLabel: 'Ścieżka i reguła tabeli kryteriów',
          formulaOrSyntax:
            'Dane -> Sortuj i filtruj -> Zaawansowane  |  Ten sam wiersz = ORAZ  ·  Kolejny wiersz = LUB',
          miniGrid: {
            caption: 'Tabela kryteriów do zadania 3 (kobieta o włosach blond LUB czarnych)',
            columns: ['', 'płeć', 'kolor włosów', 'Jak czyta to Excel?'],
            rows: [
              ['2', 'K', 'blond', 'Kobieta ORAZ blond'],
              ['3', 'K', 'czarne', 'LUB Kobieta ORAZ czarne'],
            ],
          },
          keywords: ['filtr zaawansowany', 'ORAZ', 'LUB', 'OLEK', 'BASIA', 'KASIA', 'blond', 'czarne', '175'],
        },
      ],
    },
    {
      id: 'ie-dzial-7',
      chapterNumber: 7,
      shortTitle: 'Tabele przestawne',
      title: 'Dział 7: Tabele przestawne i wykresy przestawne',
      subtitle: 'Strefy Wiersze/Kolumny/Wartości/Filtry, zmiana funkcji (Średnia/Min), układ tabelaryczny, odświeżanie, grupowanie dat, rankingi i Wykres przestawny.',
      cards: [
        {
          id: 'ie-card-tp-podstawy',
          title: '4 strefy, zmiana funkcji (Średnia/Minimum) i układ tabelaryczny',
          whatIsIt:
            'Klikasz w tabelę i wybierasz Wstawianie -> Tabela przestawna. Przeciągasz pola do Wierszy, Kolumn, Wartości i Filtrów. Domyślną Sumę zmieniasz w Ustawieniach pola wartości (np. na Średnia, Minimum lub Licznik). W Projektowanie -> Układ raportu przełączasz między formą kompaktową a tabelaryczną.',
          lifeAnalogy:
            'Jak klocki Lego do raportów: przestawiasz „produkt” z Wierszy do Kolumn i cała tabela 13 054,95 zł układa się na nowo bez pisania jednej formuły.',
          simpleExample:
            'Z ćwiczenia 1 (Adamczak, Kozacki, Maliniak, Nowakowska): Nazwisko w Wierszach, Produkt w Kolumnach, Wartość w Wartościach daje dokładnie: mięso 4182,87 zł, podroby 3689,45 zł, ryby 5182,63 zł — razem 13 054,95 zł.',
          formulaLabel: 'Tworzenie, zmiana funkcji, układ i usuwanie',
          formulaOrSyntax:
            'Wstawianie -> Tabela przestawna  |  Ustawienia pola wartości (Średnia/Min)  |  Projektowanie -> Układ raportu (Tabelaryczny)',
          miniGrid: {
            caption: 'Dokładny wynik Ćwiczenia 1 z arkusza Tabele przestawne',
            columns: ['', 'Nazwisko', 'mięso', 'podroby', 'ryby', 'Suma całkowita'],
            rows: [
              ['1', 'Adamczak Jacek', '999,00', '549,00', '999,00', '2547,00'],
              ['2', 'Kozacki Adam', '2293,87', '123,00', '123,55', '2540,42'],
              ['3', 'Maliniak Wojciech', '435,00', '1234,00', '3826,08', '5495,08'],
              ['4', 'Nowakowska Aniela', '455,00', '1783,45', '234,00', '2472,45'],
            ],
          },
          keywords: [
            'tabela przestawna',
            'tabelaryczny',
            'kompaktowy',
            'Ustawienia pola wartości',
            'Adamczak',
            'Maliniak',
            '13054,95',
          ],
        },
        {
          id: 'ie-card-tp-odswiez-grupuj-wykres',
          title: 'Odświeżanie, wklejanie wartości, grupowanie dat, ranking i Wykres przestawny',
          whatIsIt:
            'Po dopisaniu kolumny (np. Staż pracy w Ćw. 3) kliknij Zmień źródło danych i Odśwież. Aby zamienić formuły na gołe liczby, użyj Wklej specjalnie -> Wartości. Prawy klik na datę -> Grupuj dzieli ją na tygodnie (7 dni), miesiące lub kwartały (a liczby np. staż na przedziały 37–40 i 41–45!). Na Wykresie przestawnym odfiltrujesz np. Produkt C jednym kliknięciem.',
          lifeAnalogy:
            'Odśwież to zrobienie nowego zdjęcia tabeli po zmianach. Grupowanie dat to wrzucenie codziennych zamówień z UK i USA do pudełek „Lipiec”, „Sierpień” albo „Kwartał 3”.',
          simpleExample:
            'W Ćw. 2 wstawiasz Wykres przestawny dla Produkt A–D (2023–2024) i odznaczasz „Produkt C”. W Ćw. 4 (Buchanan, Suyama, Peacock, Leverling) sortujesz sumy malejąco (ranking) i grupujesz Order Date po tygodniach, miesiącach i kwartałach.',
          formulaLabel: 'Kluczowe operacje z Ćwiczeń 2, 3 i 4',
          formulaOrSyntax:
            'Prawy klik -> Odśwież  |  Prawy klik na datę/staż -> Grupuj  |  Wklej wartości (123)  |  Wykres przestawny -> odznacz Produkt C',
          miniGrid: {
            caption: 'Co kliknąć w Ćwiczeniach 2, 3 i 4',
            columns: ['', 'Ćwiczenie z pliku', 'Kluczowy trik w tabeli przestawnej'],
            rows: [
              ['1', 'Ćw. 2 (Produkt A–D)', 'Wykres przestawny + odfiltrowanie Produktu C'],
              ['2', 'Ćw. 3 (Cambridge/London/NY)', 'Dodaj Staż -> Zmień źródło + Odśwież -> Grupuj staż (37–40, 41–45)'],
              ['3', 'Ćw. 4 (UK/USA handlowcy)', 'Ranking (Sortuj Z->A), Grupuj daty (7 dni / Miesiące / Kwartały)'],
            ],
          },
          keywords: [
            'Odśwież',
            'Zmień źródło danych',
            'Grupuj',
            'Wykres przestawny',
            'Produkt C',
            'Cambridge',
            'Peacock',
            'Buchanan',
            'ranking',
          ],
        },
      ],
    },
    {
      id: 'ie-dzial-8',
      chapterNumber: 8,
      shortTitle: 'Zadania powtórkowe',
      title: 'Dział 8: Zadania powtórkowe (z arkuszy Zadania i Zadania2)',
      subtitle: 'Komplet wzorów z pliku zadania_powtorkowe.xlsx: staż pracy, dodatki progowe, ILE.NIEPUSTYCH, DUŻY, poniedziałki oraz sprzedaż po ID i po imieniu.',
      cards: [
        {
          id: 'ie-card-powtorka-zadania1',
          title: 'Arkusz Zadania (94 osoby: Sara Kling, Colleen Abel, Teri Binga...)',
          whatIsIt:
            'W arkuszu Zadania masz kolumny: D = ODDZIAŁ, E = DEPART, F = DATA ZATR., I = PŁACA BRUTTO, J = LICZBA LAT, K = DODATEK (wiersze 2–95). Staż liczysz z DZIŚ()-F2, udział % to LICZ.JEŻELI dzielone przez ILE.NIEPUSTYCH, poniedziałki wyłapujesz kolumną DZIEŃ.TYG(F2; 2), a drugi najwyższy kraj znajdziesz przez SUMA.JEŻELI + DUŻY(..., 2).',
          lifeAnalogy:
            'To jak zestaw 7 szybkich pytań szefa kadr: ile osób w Kanadzie, ile lat w Australii, komu dać 10% dodatku i kto zaczął pracę w poniedziałek.',
          simpleExample:
            'W J2 wpisujesz =(DZIŚ()-F2)/365,25 (dla Sary Kling z 1986-12-24 wyjdzie ok. 40 lat). W K2 wpisujesz =JEŻELI(J2<39; 5%; JEŻELI(J2<=42; 10%; 15%)) i kopiujesz w dół do wiersza 95.',
          formulaLabel: 'Zestaw wzorów do arkusza Zadania (wiersze 2:95)',
          formulaOrSyntax:
            '=LICZ.JEŻELI(D2:D95; "Kanada")  |  =SUMA.JEŻELI(D2:D95; "Australia"; J2:J95)  |  =LICZ.JEŻELI(J2:J95; ">=40")/ILE.NIEPUSTYCH(J2:J95)',
          miniGrid: {
            caption: 'Pierwsze 4 wiersze z arkusza Zadania',
            columns: ['', 'B–C (Osoba)', 'D (Oddział)', 'E (Depart)', 'F (Data zatr.)', 'I (Brutto)'],
            rows: [
              ['2', 'Sara Kling', 'Niemcy', 'Rajdy Motorowe', '1986-12-24', '443,75'],
              ['3', 'Sean Willis', 'RPA', 'Rajdy Motorowe', '1985-07-05', '472,15'],
              ['4', 'Colleen Abel', 'Kanada', 'Rajdy Motorowe', '1990-07-26', '703,50'],
              ['5', 'Teri Binga', 'Australia', 'Rajdy Motorowe', '1988-06-07', '350,00'],
            ],
          },
          keywords: [
            'Zadania',
            'Kanada',
            'Rajdy Motorowe',
            'Australia',
            'Sara Kling',
            'ILE.NIEPUSTYCH',
            'DUŻY',
            'poniedziałek',
          ],
        },
        {
          id: 'ie-card-powtorka-zadania2',
          title: 'Arkusz Zadania2 (28 pracowniczek: Kochmańska Anna, Liliput Jadwiga...)',
          whatIsIt:
            'W wierszach 2–29 masz Id (A), Nazwisko (B), Imię (C), Rok (D), Nowi klienci (E) i puste pole Wartość sprzedaży (F). Pod tabelą (A34:B61) leży słownik Id -> Sprzedaż. Najpierw wypełniasz F2 przez WYSZUKAJ.PIONOWO(..., FAŁSZ), a potem odpowiadasz na 5 pytań funkcjami ŚREDNIA.JEŻELI, LICZ.JEŻELI, SUMA.JEŻELI i LICZ.WARUNKI.',
          lifeAnalogy:
            'Najpierw doklejasz każdej osobie jej wynik z osobnej kartki (WYSZUKAJ.PIONOWO), a potem w sekundę liczysz średnią, sumę dla Anny i udziały procentowe.',
          simpleExample:
            'Dokładne wyniki z Twojego pliku: średnia w 2013 = 17 097,43 zł, sprzedaż > 15 000 zł = 18 osób, suma dla Anny = 76 569 zł, rok 2011 ze sprzedażą 14 000–17 000 = 10,71% (3 z 28), udział roku 2009 = 19,84%.',
          formulaLabel: 'Komplet wzorów do arkusza Zadania2 (A2:F29, słownik $A$34:$B$61)',
          formulaOrSyntax:
            '=WYSZUKAJ.PIONOWO(A2; $A$34:$B$61; 2; FAŁSZ)  |  =ŚREDNIA.JEŻELI(D2:D29; 2013; F2:F29)  |  =SUMA.JEŻELI(D2:D29; 2009; F2:F29)/SUMA(F2:F29)',
          miniGrid: {
            caption: 'Zweryfikowane wyniki wszystkich 6 pytań z arkusza Zadania2',
            columns: ['', 'Pytanie z Zadania2', 'Dokładny wynik z pliku'],
            rows: [
              ['1', 'Id 12 (Kochmańska Anna) / Id 34 (Liliput)', '15 260 zł / 15 005 zł'],
              ['2', 'Średnia sprzedaży w 2013 roku', '17 097,43 zł'],
              ['3', 'Ile osób ma sprzedaż > 15 000 zł', '18 osób'],
              ['4', 'Suma dla imienia Anna', '76 569 zł'],
              ['5', '% wszystkich w 2011 ze sprzedażą 14–17 tys.', '10,71% (3 z 28)'],
              ['6', 'Udział 2009 roku w całej sprzedaży', '19,84% (86 525 / 436 209)'],
            ],
          },
          keywords: [
            'Zadania2',
            'Kochmańska',
            'Anna',
            '17097,43',
            '76569',
            '10,71%',
            '19,84%',
            '$A$34:$B$61',
            'ŚREDNIA.JEŻELI',
            'LICZ.WARUNKI',
          ],
        },
      ],
    },
  ],
  quizQuestions: [
    {
      id: 'ie-q1',
      topicTag: 'Składnia — brak =',
      question:
        'Wpisałeś do komórki SUMA(B60:C62) i wcisnąłeś Enter, ale Excel pokazał sam napis zamiast liczby 21. Czego brakuje?',
      options: [
        'Znaku równości (=) na samym początku formuły.',
        'Cudzysłowu wokół B60:C62.',
        'Średnika zamiast dwukropka.',
        'Znaków dolara przed literami.',
      ],
      correctIndex: 0,
      explanation:
        'Każda formuła w Excelu musi zaczynać się od znaku =. Bez niego Excel widzi wpis jako zwykły tekst.',
    },
    {
      id: 'ie-q2',
      topicTag: 'Składnia — przecinek zamiast ;',
      question:
        'Która formuła z zadania o biegach Kasi i Ani jest POPRAWNA w polskim Excelu?',
      options: [
        '=JEŻELI(C76<D76; "Kasia"; JEŻELI(C76=D76; "remis"; "Ania"))',
        '=JEŻELI(C76<D76, "Kasia", JEŻELI(C76=D76, "remis", "Ania"))',
        '=IF(C76<D76; "Kasia"; IF(C76=D76; "remis"; "Ania"))',
        '=JEŻELI(C76<D76; Kasia; Ania)',
      ],
      correctIndex: 0,
      explanation:
        'W polskim Excelu używamy polskich nazw (JEŻELI), średników (;) jako separatorów i cudzysłowów wokół tekstów ("Kasia", "remis", "Ania").',
    },
    {
      id: 'ie-q3',
      topicTag: 'Składnia — brak cudzysłowu',
      question:
        'Dlaczego formuła =LICZ.JEŻELI(D2:D95; Kanada) zwróci błąd #NAZWA? zamiast policzyć pracowników w Kanadzie?',
      options: [
        'Słowo Kanada to tekst, więc musi być w cudzysłowie: "Kanada".',
        'Zamiast LICZ.JEŻELI trzeba użyć SUMA.JEŻELI.',
        'Zakres D2:D95 jest za duży.',
        'Trzeba dopisać FAŁSZ na końcu.',
      ],
      correctIndex: 0,
      explanation:
        'Bez cudzysłowu Excel szuka nazwanej komórki o nazwie „Kanada”. Nie znajduje jej i wyrzuca błąd #NAZWA?.',
    },
    {
      id: 'ie-q4',
      topicTag: 'Składnia — angielska nazwa',
      question:
        'Która z poniższych formuł do arkusza Zadania2 zadziała w polskim Excelu BEZ błędu #NAZWA??',
      options: [
        '=WYSZUKAJ.PIONOWO(A2; $A$34:$B$61; 2; FAŁSZ)',
        '=VLOOKUP(A2; $A$34:$B$61; 2; FALSE)',
        '=AVERAGEIF(D2:D29; 2013; F2:F29)',
        '=COUNTIF(F2:F29; ">15000")',
      ],
      correctIndex: 0,
      explanation:
        'Polski Excel rozpoznaje wyłącznie polskie nazwy funkcji (WYSZUKAJ.PIONOWO, ŚREDNIA.JEŻELI, LICZ.JEŻELI) oraz FAŁSZ zamiast FALSE.',
    },
    {
      id: 'ie-q5',
      topicTag: 'Składnia — niezamknięty nawias',
      question:
        'Dlaczego formuła =PIERWIASTEK(LN(250) nie chce się zatwierdzić?',
      options: [
        'Brakuje drugiego nawiasu zamykającego na końcu — powinno być =PIERWIASTEK(LN(250)).',
        'Nie wolno zagnieżdżać LN wewnątrz PIERWIASTEK.',
        'Zamiast 250 trzeba wpisać "250".',
        'Po LN musi stać średnik.',
      ],
      correctIndex: 0,
      explanation:
        'Ile nawiasów otwierasz, tyle musisz zamknąć. Otwarto dwa nawiasy, więc na końcu muszą być dwa: )).',
    },
    {
      id: 'ie-q6',
      topicTag: 'Formatowanie (0,123 * 1000)',
      question:
        'W komórce wpisano 0,123 i ukryto cyfry po przecinku, więc na ekranie widać 0,1. Co wyjdzie po pomnożeniu tej komórki przez 1000?',
      options: [
        '123 — bo formatowanie zmienia tylko wygląd, a nie liczbę w pamięci!',
        '100 — bo Excel zaokrąglił liczbę do 0,1.',
        '0,123 — bo mnożenie nie działa na sformatowanych komórkach.',
        'Błąd #ARG!.',
      ],
      correctIndex: 0,
      explanation:
        'To klasyczny przykład z arkusza 2.1! Ukrycie miejsc dziesiętnych nie skraca liczby. Aby naprawdę zaokrąglić ją do 0,1, musisz użyć funkcji ZAOKR(komórka; 1).',
    },
    {
      id: 'ie-q7',
      topicTag: 'Błędy — ### i ukryty błąd',
      question:
        'W komórce widzisz znaki ######. Co to oznacza według arkusza 3.2?',
      options: [
        'Kolumna jest za wąska, żeby pokazać liczbę (albo pod ###### kryje się inny błąd).',
        'Dzielenie przez zero.',
        'Został usunięty wiersz ze wzoru.',
        'Liczba jest ujemna.',
      ],
      correctIndex: 0,
      explanation:
        'Najpierw zawsze poszerz kolumnę — czasem pod ###### siedzi zwykła duża liczba, a czasem ukryty inny błąd (np. #ARG!).',
    },
    {
      id: 'ie-q8',
      topicTag: 'Błędy — #DZIEL/0! i #ARG!',
      question:
        'W arkuszu błędów wpisano =2/pusta_komórka oraz =a+2 (gdzie „a” to tekst). Jakie dwa błędy zobaczymy?',
      options: [
        '#DZIEL/0! dla dzielenia przez pustą komórkę oraz #ARG! dla dodawania tekstu do liczby.',
        '#NAZWA? oraz #ADR!.',
        '#LICZBA! oraz ###.',
        '#N/D! oraz #ZERO!.',
      ],
      correctIndex: 0,
      explanation:
        'Pustą komórkę w mianowniku Excel traktuje jak zero (#DZIEL/0!), a mieszanie tekstu z liczbami w rachunkach daje #ARG!.',
    },
    {
      id: 'ie-q9',
      topicTag: 'Błędy — #ADR! i #LICZBA!',
      question:
        'Skasowałeś wiersz używany przez formułę i pojawiło się #ADR!, a w drugiej komórce wpisałeś =35^500 i wyszło #LICZBA!. Co oznacza #ADR! i jak go od razu naprawić?',
      options: [
        'Zerwany adres po usunięciu komórek — natychmiast wciśnij Ctrl + Z.',
        'Za wąska kolumna — poszerz ją myszką.',
        'Brak nazwy funkcji — popraw literówkę.',
        'Zły format daty — zmień na Ogólne.',
      ],
      correctIndex: 0,
      explanation:
        'Po usunięciu komórki z adresu bezwzględnego Excel nie ma już do czego się odwołać (#ADR!). Natychmiastowe Ctrl + Z przywraca wiersz i ratuje formułę.',
    },
    {
      id: 'ie-q10',
      topicTag: 'Błędy — #NAZWA? i #ZERO!',
      question:
        'Kiedy zobaczysz błąd #NAZWA?, a kiedy błąd przecięcia (#ZERO!)?',
      options: [
        '#NAZWA? przy literówce w funkcji lub złym adresie (np. VB zamiast B); #ZERO! gdy zabraknie średnika między dwoma osobnymi zakresami.',
        '#NAZWA? przy dzieleniu przez 0; #ZERO! gdy wynik wynosi 0.',
        'Oba oznaczają brak wartości w tabeli.',
        '#NAZWA? pojawia się wyłącznie w tabelach przestawnych.',
      ],
      correctIndex: 0,
      explanation:
        'W arkuszu 3.5 literówka „VB” zamiast „B” dała #NAZWA?, a w arkuszu 3.9 brak separatora między dwoma nieprzecinającymi się wierszami dał błąd przecięcia.',
    },
    {
      id: 'ie-q11',
      topicTag: 'Pinezka $ — tabela iloczynów',
      question:
        'W tabeli iloczynów (arkusz 1.5) w kolumnie B są liczby 100–500, a w wierszu 87 wskaźniki 0,3; 0,5; 0,7. Którą jedną formułę wpiszesz w C88, żeby zadziałała po skopiowaniu na całą tabelę?',
      options: ['=$B88*C$87', '=B88*C87', '=$B$88*$C$87', '=B$88*$C87'],
      correctIndex: 0,
      explanation:
        '$B88 trzyma pinezką kolumnę B (wiersze 88, 89... mogą się przesuwać w dół), a C$87 trzyma pinezką wiersz 87 (kolumny C, D... mogą się przesuwać w prawo).',
    },
    {
      id: 'ie-q12',
      topicTag: 'Brak $ w Zadania2',
      question:
        'Student wpisał w Zadania2: =WYSZUKAJ.PIONOWO(A2; A34:B61; 2; FAŁSZ) bez znaków $ i przeciągnął w dół do F29. Co się stało?',
      options: [
        'Tabela A34:B61 przesuwała się w dół z każdym wierszem i dolne pracowniczki dostały błąd #N/D!.',
        'Excel automatycznie dodał znaki dolara.',
        'Wszystkie wyniki zostały zaokrąglone do zera.',
        'Nic się nie stało — FAŁSZ sam blokuje tabelę.',
      ],
      correctIndex: 0,
      explanation:
        'Tabelę słownikową ZAWSZE przypinamy pinezkami dolara: $A$34:$B$61 (skrót F4), inaczej zjeżdża w dół razem z kopiowaniem.',
    },
    {
      id: 'ie-q13',
      topicTag: 'Schemat premiowania — sortowanie!',
      question:
        'W Zadaniu 1 z WYSZUKAJ.PIONOWO tabela Schemat premiowania ma progi: 2000, 1000, 4000, 0, 3000, 5000. Co MUSISZ zrobić przed użyciem WYSZUKAJ.PIONOWO(..., PRAWDA)?',
      options: [
        'Posortować pierwszą kolumnę tabeli rosnąco (0, 1000, 2000, 3000, 4000, 5000).',
        'Posortować ją malejąco od 5000 do 0.',
        'Nic nie robić — PRAWDA nie wymaga sortowania.',
        'Zamienić wszystkie liczby na tekst.',
      ],
      correctIndex: 0,
      explanation:
        'W trybie przybliżonym (PRAWDA) 1. kolumna tabeli pionowej (lub 1. wiersz poziomej) MUSI być uporządkowana rosnąco — inaczej Excel dopasuje błędny próg.',
    },
    {
      id: 'ie-q14',
      topicTag: 'SUMA.JEŻELI — przykład 4 domów',
      question:
        'Mamy 4 domy (80 000, 160 000, 240 000, 320 000 zł) i prowizje (6 000, 12 000, 18 000, 24 000 zł). Jaki wynik da =SUMA.JEŻELI(B45:B48; ">100000"; C45:C48)?',
      options: ['54 000 zł', '60 000 zł', '3', '24 000 zł'],
      correctIndex: 0,
      explanation:
        'Warunek > 100 000 spełniają trzy domy (160 tys., 240 tys. i 320 tys.). Suma ich prowizji to 12 000 + 18 000 + 24 000 = 54 000 zł.',
    },
    {
      id: 'ie-q15',
      topicTag: 'Daty — 1900-01-01 i ułamek doby',
      question:
        'Jak Excel przechowuje w pamięci datę 2012-03-23 (40991) oraz godzinę 12:00?',
      options: [
        'Datę jako liczbę dni od 1 stycznia 1900 roku, a godzinę jako ułamek doby (12:00 = 0,5).',
        'Obie wartości jako zwykły tekst w cudzysłowie.',
        'Datę jako liczbę sekund od roku 2000.',
        'Godzinę jako liczbę całkowitą od 1 do 24.',
      ],
      correctIndex: 0,
      explanation:
        'Dzień 1 to 1900-01-01, a 24 godziny to dokładnie 1,0 — dlatego południe (12:00) to 0,5, a 23:04 to 0,96111...',
    },
    {
      id: 'ie-q16',
      topicTag: 'DZIEŃ.TYG i poniedziałek',
      question:
        'W arkuszu Zadania szukamy procentu osób zatrudnionych w poniedziałek, używając kolumny pomocniczej =DZIEŃ.TYG(F2; 2). Jakiej liczby szukasz w LICZ.JEŻELI?',
      options: [
        '1 — bo w metodzie 2 poniedziałek ma numer 1, a niedziela 7.',
        '2 — bo wpisaliśmy 2 jako drugi argument.',
        '0 — bo tydzień zaczyna się od zera.',
        '7 — bo poniedziałek jest ostatni.',
      ],
      correctIndex: 0,
      explanation:
        'Metoda 1 liczy od niedzieli (niedziela = 1). Metoda 2 liczy po polsku: poniedziałek = 1, ..., niedziela = 7.',
    },
    {
      id: 'ie-q17',
      topicTag: 'DATA() — kolejność argumentów',
      question:
        'Jak POPRAWNIE złożyć datę 31 grudnia 2024 roku funkcją DATA()?',
      options: [
        '=DATA(2024; 12; 31)',
        '=DATA(31; 12; 2024)',
        '=DATA(12; 31; 2024)',
        '=DATA("2024-12-31")',
      ],
      correctIndex: 0,
      explanation:
        'Jak podkreślono w arkuszu dat: kolejność w DATA() to ZAWSZE najpierw ROK, potem MIESIĄC, na końcu DZIEŃ! Do zamiany tekstu służy DATA.WARTOŚĆ().',
    },
    {
      id: 'ie-q18',
      topicTag: 'Sumy częściowe — złota zasada',
      question:
        'Co MUSISZ zrobić w pierwszej kolejności przed kliknięciem Dane -> Konspekt -> Sumy częściowe na tabeli Malaga/Helsinki/Lwów?',
      options: [
        'Posortować tabelę według kolumny, po której chcesz grupować (np. Rok albo Region).',
        'Włączyć Autofiltr i ukryć połowę wierszy.',
        'Sformatować kwoty jako procenty.',
        'Dodać pusty wiersz między regionami.',
      ],
      correctIndex: 0,
      explanation:
        'Zasada nr 1 z arkusza Sumy częściowe: najpierw sortowanie! Bez tego Excel porozbija ten sam region na wiele drobnych podsumowań.',
    },
    {
      id: 'ie-q19',
      topicTag: 'Autofiltr i puste wiersze',
      question:
        'Co robi Autofiltr (Ctrl + Shift + L) i dlaczego w ćwiczeniu 2 ze spółkami pusty wiersz po AGORA SA sprawił problem?',
      options: [
        'Autofiltr tylko ukrywa wiersze (nic nie kasuje), a pusty wiersz urywa automatyczny zakres tabeli — trzeba go usunąć lub zaznaczyć cały zakres ręcznie.',
        'Autofiltr trwale usuwa niepasujące spółki.',
        'Autofiltr nie obsługuje liter alfabetu na początku nazwy.',
        'Pusty wiersz automatycznie zamienia filtr w tabelę przestawną.',
      ],
      correctIndex: 0,
      explanation:
        'Excel rozpoznaje ciągły blok do pierwszego pustego wiersza. Gdy w środku jest pusta linia, filtr nie sięga poniżej niej — chyba że zaznaczysz cały obszar ręcznie.',
    },
    {
      id: 'ie-q20',
      topicTag: 'Filtr zaawansowany (OLEK / KASIA)',
      question:
        'W tabeli kryteriów Filtra zaawansowanego wpisujemy: wiersz 2 „K | blond”, wiersz 3 „K | czarne”. Jakie osoby zostaną na liście?',
      options: [
        'Kobiety o włosach blond LUB kobiety o włosach czarnych (osobne wiersze = LUB).',
        'Osoby, które mają naraz włosy blond i czarne.',
        'Wszyscy mężczyźni i kobiety.',
        'Tylko wiersz 2 — wiersz 3 zostanie pominięty.',
      ],
      correctIndex: 0,
      explanation:
        'Ten sam wiersz kryteriów to ORAZ (wszystko naraz, np. M + blond + >=175), a osobne wiersze pod sobą to LUB (kobieta blond LUB kobieta czarne).',
    },
    {
      id: 'ie-q21',
      topicTag: 'Tabela przestawna — odświeżanie',
      question:
        'W Ćwiczeniu 3 (Cambridge/London/Montreal/New York) dopisałeś kolumnę „Staż pracy”. Co musisz zrobić, żeby pojawiła się w gotowej tabeli przestawnej?',
      options: [
        'Rozszerzyć zakres przez Zmień źródło danych i kliknąć Odśwież (prawy klik -> Odśwież).',
        'Wpisać =ODŚWIEŻ() w komórce A1.',
        'Włączyć formatowanie warunkowe.',
        'Usunąć kolumnę PŁACA.',
      ],
      correctIndex: 0,
      explanation:
        'Tabela przestawna pamięta stary zakres sprzed dopisania kolumny — po rozszerzeniu źródła danych i kliknięciu Odśwież od razu zobaczysz nowe pole Staż pracy.',
    },
    {
      id: 'ie-q22',
      topicTag: 'Pułapka — przedział w LICZ.WARUNKI (Zadania2)',
      question:
        'Jak POPRAWNIE zapisać w Zadania2 procent pracowniczek z 2011 roku ze sprzedażą między 14 000 a 17 000 zł?',
      options: [
        '=LICZ.WARUNKI(D2:D29; 2011; F2:F29; ">=14000"; F2:F29; "<=17000")/ILE.NIEPUSTYCH(A2:A29)',
        '=LICZ.WARUNKI(D2:D29; 2011; F2:F29; "14000-17000")/28',
        '=LICZ.JEŻELI(F2:F29; ">=14000<=17000")/ILE.NIEPUSTYCH(A2:A29)',
        '=SUMA.JEŻELI(D2:D29; 2011; F2:F29)/17000',
      ],
      correctIndex: 0,
      explanation:
        'Przedział liczbowy w LICZ.WARUNKI ZAWSZE zapisujesz jako dwie pary: F2:F29; ">=14000" oraz drugi raz F2:F29; "<=17000". Dla pliku wynik to 3/28 = 10,71%.',
    },
    {
      id: 'ie-q23',
      topicTag: 'Drugi najwyższy kraj (DUŻY)',
      question:
        'W zadaniu 6 z arkusza Zadania masz sumy płac brutto dla 4 krajów (Niemcy, RPA, Kanada, Australia) w M2:M5. Która funkcja poda DRUGĄ najwyższą kwotę?',
      options: [
        '=DUŻY(M2:M5; 2)',
        '=MAX(M2:M5; 2)',
        '=LICZ.JEŻELI(M2:M5; 2)',
        '=ZAOKR(M2:M5; 2)',
      ],
      correctIndex: 0,
      explanation:
        'MAX zwraca tylko największą kwotę (1. miejsce). Funkcja DUŻY(zakres; 2) zwraca dokładnie 2. największą wartość.',
    },
    {
      id: 'ie-q24',
      topicTag: 'Catering — obsługa stawki „zw”',
      question:
        'W rachunku cateringu w wierszu 8 (Wynajem zastawy, 100 zł) stawka VAT to tekst „zw”. Co się stanie, gdy wpiszesz zwykłe =G9*H9?',
      options: [
        'Wyskoczy błąd #ARG!, dlatego trzeba użyć =JEŻELI(H9="zw"; 0; G9*H9).',
        'Excel sam policzy 0 zł bez błędu.',
        'Wyskoczy błąd #DZIEL/0!.',
        'Excel policzy 23% domyślnie.',
      ],
      correctIndex: 0,
      explanation:
        'Mnożenie liczby 100 przez tekst „zw” daje #ARG!. Funkcja JEŻELI sprawdza najpierw, czy w komórce stoi „zw”, i wtedy bezpiecznie zwraca 0.',
    },
  ],
  practiceExercises: [
    {
      id: 'ie-ex-1',
      chapterId: 'ie-dzial-1',
      numberLabel: 'Zadanie 1 (Dział 1)',
      title: 'Formatowanie a ZAOKR() oraz ochrona arkusza (szkoła językowa)',
      difficulty: 'podstawowe',
      task: 'Część A (arkusz 2.1): W komórce B23 jest 0,123. Pomnóż ją przez 1000 tak, aby NAPRAWDĘ liczyło od zaokrąglonego 0,1 (wynik 100 zamiast 123). Część B (arkusz 2.4): W tabeli szkoły językowej (rabaty 0%, 10%, 20%) odblokuj tylko kolumnę „cena katalogowa” i włącz ochronę arkusza, żeby nikt nie popsuł formuł.',
      table: {
        caption: 'Prawdziwe dane z arkusza Formaty (2.1 i 2.4 — szkoła językowa)',
        columns: ['Wiersz', 'B (Cena katalogowa)', 'C (Po rabacie 10%)', 'D (Rabat 10%)', 'E (Po rabacie 20%)', 'F (Rabat 20%)'],
        rows: [
          ['2', '1000,00', '=B2*0,9 (900)', '=B2*0,1 (100)', '=B2*0,8 (800)', '=B2*0,2 (200)'],
          ['3', '1500,00', '1350,00', '150,00', '1200,00', '300,00'],
          ['4', '0,123 (B23)', '=ZAOKR(B23; 1)*1000', 'Wynik: 100', 'Bez ZAOKR: 123!', 'Format ≠ liczba'],
        ],
      },
      hint: 'Do prawdziwego zaokrąglenia użyj ZAOKR(B23; 1). Przed włączeniem Recenzja -> Chroń arkusz odznacz „Zablokowane” dla kolumny cen katalogowych (PPM -> Formatuj komórki -> Ochrona).',
      stepByStep: [
        '1. Kliknij komórkę wyniku obok 0,123 (B23) i wpisz =ZAOKR(B23; 1)*1000 -> wynik to równe 100 (bez ZAOKR wyjdzie 123 mimo formatu 0,1!).',
        '2. W tabeli szkoły językowej zaznacz komórki z ceną katalogową, kliknij PPM -> Formatuj komórki -> zakładka Ochrona -> ODZNACZ „Zablokowane” -> OK.',
        '3. Komórki z formułami rabatów zostaw jako „Zablokowane” (tak mają domyślnie).',
        '4. Wejdź w Recenzja -> Chroń arkusz -> ustaw hasło -> OK. Teraz można wpisywać ceny, a formuły są bezpieczne.',
      ],
      solutionFormula:
        '=ZAOKR(B23; 1)*1000   |   Formatuj komórki -> Ochrona (odblokuj ceny) -> Recenzja -> Chroń arkusz',
      solutionExplanation:
        'ZAOKR() zmienia prawdziwą wartość w pamięci Excela, a nie tylko jej wygląd. Blokowanie komórek działa dopiero po włączeniu ochrony arkusza.',
      keywords: ['0,123', 'ZAOKR', 'formatowanie', 'Chroń arkusz', 'szkoła językowa', 'blokowanie'],
    },
    {
      id: 'ie-ex-1b',
      chapterId: 'ie-dzial-2',
      numberLabel: 'Zadanie 2 (Dział 2)',
      title: 'Poprawność danych (MAG001), błędy # i wykres liniowy (oś X)',
      difficulty: 'podstawowe',
      task: 'Część A (arkusz 7.1): Ustaw reguły Poprawności danych dla tabeli Warszawa/Kraków/Gdańsk (ID 1000–9999, kod magazynowy 6 znaków, ilość > 0, cena >= 0). Część B (arkusz 6.4): Na wykresie liniowym X, Y, Z usuń serię X z wpisów legendy i przenieś ją na oś poziomą X, a potem dopisz serię P.',
      table: {
        caption: 'Prawdziwe wiersze z arkusza 7.1 (Poprawność danych)',
        columns: ['Wiersz', 'B (Kraj)', 'C (Miasto)', 'D (ID produktu)', 'E (Kod mag.)', 'F (Ilość)', 'G (Cena jedn.)'],
        rows: [
          ['2', 'Polska', 'Warszawa', '1023', 'MAG001', '12', '35,50'],
          ['3', 'Polska', 'Kraków', '2540', 'MAG245', '5', '120,00'],
          ['4', 'Polska', 'Gdańsk', '3890', 'MAG350', '8', '240,75'],
        ],
      },
      hint: 'Wszystkie 4 reguły wpisujesz w Dane -> Narzędzia danych -> Poprawność danych. Na wykresie kliknij Projekt wykresu -> Zaznacz dane -> usuń X z lewej strony i edytuj Etykiety osi poziomej po prawej.',
      stepByStep: [
        '1. Zaznacz kolumnę D (ID produktu) -> Dane -> Poprawność danych -> Liczba całkowita -> między 1000 a 9999.',
        '2. Zaznacz kolumnę E (Kod magazynowy) -> Poprawność danych -> Długość tekstu -> równe -> 6.',
        '3. Dla kolumny F (Ilość) ustaw Liczba całkowita -> większe niż 0. Dla kolumny G (Cena) ustaw Dziesiętne -> większe lub równe 0.',
        '4. Kliknij wykres liniowy -> Projekt wykresu -> Zaznacz dane -> po lewej zaznacz serię X i kliknij „Usuń” (żeby nie rysowała się jako krzywa!), po prawej kliknij „Edytuj” przy osi poziomej i wskaż zakres A4:A28, a potem „Dodaj” dla serii P.',
      ],
      solutionFormula:
        'Dane -> Poprawność danych (D: 1000–9999; E: długość 6; F: >0; G: >=0)   |   Projekt wykresu -> Zaznacz dane -> Usuń X z legendy -> Edytuj oś X',
      solutionExplanation:
        'Poprawność danych blokuje błędne wpisy już przy wpisywaniu. Na wykresie liniowym wartości osi X nie mogą być jednocześnie serią danych w legendzie.',
      keywords: ['MAG001', 'Poprawność danych', '1000', '9999', 'wykres liniowy', 'oś X', 'Zaznacz dane'],
    },
    {
      id: 'ie-ex-2',
      chapterId: 'ie-dzial-3',
      numberLabel: 'Zadanie 3 (Dział 3)',
      title: 'Adresowanie z pinezką $: kapitalizacja 800 zł przez 12 miesięcy (arkusz 1.6)',
      difficulty: 'podstawowe',
      task: 'Wpłata początkowa w C103 to 800 zł, a miesięczna stopa w C104 to 0,0235 (2,35%). Oblicz w F103 stan rachunku po 1. miesiącu, a w G103 po 2. miesiącu tak, aby dało się przeciągnąć formułę aż do 12. miesiąca.',
      table: {
        caption: 'Prawdziwe liczby z arkusza 1.6 (kapitalizacja miesięczna)',
        columns: ['Wiersz', 'B (Opis)', 'C (Parametr)', 'F (Miesiąc 1)', 'G (Miesiąc 2)', 'H (Miesiąc 3)'],
        rows: [
          ['103', 'wpłata początkowa', '800', '?', '?', '?'],
          ['104', 'miesięczna st. proc.', '0,0235', '', '', ''],
        ],
      },
      hint: 'Miesiąc 1 to =C103*(1+$C$104). Miesiąc 2 bierze wynik z Miesiąca 1 (F103) i mnoży przez (1+$C$104) — przypnij stopę pinezkami $C$104!',
      stepByStep: [
        '1. Kliknij F103 (Miesiąc 1) i wpisz =C103*(1+$C$104) -> wyjdzie 818,80 zł.',
        '2. Kliknij G103 (Miesiąc 2) i wpisz =F103*(1+$C$104) -> wyjdzie 838,04 zł.',
        '3. Złap prawy dolny róg komórki G103 i przeciągnij w prawo aż do 12. miesiąca (Q103).',
        '4. Dzięki $C$104 stopa 0,0235 nie ucieknie w prawo przy kopiowaniu, a każdy kolejny miesiąc naliczy odsetki od poprzedniego (po 12 mies. ok. 1057,21 zł).',
      ],
      solutionFormula:
        'Miesiąc 1 (F103): =C103*(1+$C$104)   |   Miesiąc 2..12 (G103): =F103*(1+$C$104)',
      solutionExplanation:
        'Adres F103 przesuwa się w prawo na G103, H103 itd. (kapitalizacja od poprzedniego miesiąca), natomiast $C$104 trzyma na stałe stopę 0,0235.',
      keywords: ['800', '0,0235', '$C$104', 'kapitalizacja', '12 miesięcy', 'adresowanie'],
    },
    {
      id: 'ie-ex-3',
      chapterId: 'ie-dzial-3',
      numberLabel: 'Zadanie 4 (Dział 3)',
      title: 'Funkcje warunkowe i logiczne: biegi Kasi i Ani + prawo jazdy (arkusze 1.5 i 2.5)',
      difficulty: 'srednie',
      task: 'Część A (biegi): w E2 wypisz imię zwyciężczyni („Kasia” lub „Ania” — wygrywa krótszy czas!) albo „remis”. Część B (tabela osób): jedną formułą wpisz „TAK”, jeśli to mężczyzna ("m"), bez prawa jazdy ("nie") i ma co najmniej 30 lat, inaczej „NIE”.',
      table: {
        caption: 'Prawdziwe dane z arkuszy 1.5 (Biegi) oraz 2.5 (Badani)',
        columns: ['Wiersz', 'Próba / Osoba', 'Kasia / Wiek', 'Ania / Prawo j.', 'Płeć', 'Wynik'],
        rows: [
          ['2 (Biegi)', 'Próba 1', '15,2 s', '16,0 s', '—', 'Kasia'],
          ['3 (Biegi)', 'Próba 2', '14,8 s', '14,8 s', '—', 'remis'],
          ['4 (Osoba)', 'Nowicjusz Mariusz', '48', 'nie', 'm', 'TAK'],
          ['5 (Osoba)', 'Olejniczak Antoni', '32', 'nie', 'm', 'TAK'],
          ['6 (Osoba)', 'Kałuża Marcin', '30', 'tak', 'm', 'NIE'],
        ],
      },
      hint: 'W biegach zagnieźdź drugie JEŻELI dla remisu. W tabeli osób połącz 3 warunki funkcją ORAZ wewnątrz JEŻELI.',
      stepByStep: [
        '1. Dla biegów kliknij E2 i wpisz =JEŻELI(C2<D2; "Kasia"; JEŻELI(C2=D2; "remis"; "Ania")).',
        '2. Pamiętaj: krótszy czas wygrywa, więc sprawdzamy C2<D2 (15,2 < 16 daje Kasia).',
        '3. Dla tabeli osób (wiek w D, prawo jazdy w E, płeć w F) kliknij H2 i wpisz =JEŻELI(ORAZ(F2="m"; E2="nie"; D2>=30); "TAK"; "NIE").',
        '4. Przeciągnij w dół — „TAK” dostaną wyłącznie Mariusz Nowicjusz i Antoni Olejniczak.',
      ],
      solutionFormula:
        '=JEŻELI(C2<D2; "Kasia"; JEŻELI(C2=D2; "remis"; "Ania"))   |   =JEŻELI(ORAZ(F2="m"; E2="nie"; D2>=30); "TAK"; "NIE")',
      solutionExplanation:
        'W biegach 3 wyniki wymagają dwóch JEŻELI. W tabeli badanych ORAZ pilnuje, by wszystkie 3 cechy (m, nie, >=30) zaszły jednocześnie.',
      keywords: ['Kasia', 'Ania', 'remis', 'JEŻELI', 'ORAZ', 'Nowicjusz', 'Olejniczak'],
    },
    {
      id: 'ie-ex-4',
      chapterId: 'ie-dzial-4',
      numberLabel: 'Zadanie 5 (Dział 4)',
      title: 'SUMA.JEŻELI i LICZ.JEŻELI: 4 domy, transakcje 2023 i catering VAT',
      difficulty: 'srednie',
      task: 'Część A: Dla 4 domów (B45:C48) policz sumę prowizji dla wartości > 100 000 zł oraz ile domów kosztowało 320 000 zł. Część B (catering firmy X): policz kwotę VAT w kolumnie I (obsługując stawkę „zw”!) oraz podsumuj wartość netto dla stawki 8%.',
      table: {
        caption: 'Prawdziwe wiersze z arkusza Catering (Zadanie 2)',
        columns: ['Wiersz', 'C (Nazwa)', 'D (Ilość)', 'F (Cena netto)', 'G (Wartość netto)', 'H (VAT)', 'I (Kwota VAT)'],
        rows: [
          ['2', 'Zestaw lunchowy A', '25', '22,00', '=D2*F2 (550)', '8%', '?'],
          ['4', 'Usługa dostawy', '1', '50,00', '50,00', '23%', '?'],
          ['6', 'Opakowanie eko', '25', '1,50', '37,50', '0%', '?'],
          ['9', 'Wynajem zastawy', '1', '100,00', '100,00', 'zw', '?'],
        ],
      },
      hint: 'Przy „zw” zwykłe G9*H9 da błąd #ARG!, więc użyj JEŻELI(H2="zw"; 0; G2*H2). Sumę dla stawki 8% policzysz przez SUMA.JEŻELI($H$2:$H$9; 0,08; $G$2:$G$9).',
      stepByStep: [
        '1. Domy > 100 000: wpisz =SUMA.JEŻELI(B45:B48; ">100000"; C45:C48) -> wynik 54 000 zł.',
        '2. Domy za 320 000: wpisz =LICZ.JEŻELI(B45:B48; 320000) -> wynik 1.',
        '3. Catering (G2): wpisz =D2*F2 i skopiuj w dół do G9.',
        '4. Catering (I2): wpisz =JEŻELI(H2="zw"; 0; G2*H2), a w J2 (brutto) =G2+I2 i skopiuj do wiersza 9.',
        '5. Pod tabelą dla stawki 8% (0,08) wpisz =SUMA.JEŻELI($H$2:$H$9; 0,08; $G$2:$G$9).',
      ],
      solutionFormula:
        '=SUMA.JEŻELI(B45:B48; ">100000"; C45:C48)  |  =JEŻELI(H2="zw"; 0; G2*H2)  |  =SUMA.JEŻELI($H$2:$H$9; 0,08; $G$2:$G$9)',
      solutionExplanation:
        'JEŻELI chroni wiersz „zw” przed błędem #ARG!, a SUMA.JEŻELI pozwala rozbić cały rachunek osobno na stawki 23%, 8%, 0% i „zw”.',
      keywords: ['SUMA.JEŻELI', 'LICZ.JEŻELI', 'catering', 'zw', 'VAT', '54000'],
    },
    {
      id: 'ie-ex-5',
      chapterId: 'ie-dzial-4',
      numberLabel: 'Zadanie 6 (Dział 4)',
      title: 'WYSZUKAJ.PIONOWO: Schemat premiowania (posortuj!), Lista artykułów B1–B11 i Test sprawnościowy',
      difficulty: 'srednie',
      task: 'Część A: Posortuj rosnąco Schemat premiowania i policz premię Adama (500), Bartosza (1200) i Cezarego (3000) przez WYSZUKAJ.PIONOWO(..., PRAWDA). Część B: Pobierz ceny artykułów B1, B2, B11 z cennika przez FAŁSZ. Część C: Zbuduj tabelkę progów dla testu sprawnościowego (Adam Smith 124 -> finał A, Luca Rossi 65 -> baraż).',
      table: {
        caption: 'Schemat premiowania (po posortowaniu) + Test sprawnościowy',
        columns: ['Wiersz', 'B (Sprzedaż od)', 'C (Premia)', 'Zawodnik (Zad. 3)', 'Wynik', 'Decyzja komisji'],
        rows: [
          ['2', '0', '0', 'Adam Smith', '124', 'finał A (>110)'],
          ['3', '1000', '50', 'Maria Hernandez', '89', 'finał B (71–110)'],
          ['4', '2000', '100', 'Luca Rossi', '65', 'baraż (50–70)'],
          ['5', '3000', '160', 'Sophie Dubois', '42', 'koniec zawodów (<50)'],
        ],
      },
      hint: 'Dla przedziałów (premia i test sprawnościowy) ZAWSZE sortuj 1. kolumnę rosnąco i wpisz PRAWDA. Dla symboli B1/B11 wpisz FAŁSZ!',
      stepByStep: [
        '1. Zaznacz Schemat premiowania i kliknij Dane -> Sortuj rosnąco po Sprzedaży (0, 1000, 2000, 3000, 4000, 5000).',
        '2. Obok sprzedaży Adama (500) wpisz =WYSZUKAJ.PIONOWO(H37; $B$37:$C$42; 2; PRAWDA) -> wyjdzie 0, dla Bartosza (1200) -> 50, dla Cezarego (3000) -> 160.',
        '3. Dla Rejestru sprzedaży (B1, B2, B11, B3) wpisz =WYSZUKAJ.PIONOWO(I52; $B$52:$D$55; 3; FAŁSZ) -> B1 da 2560,85 zł, B11 da 3200,99 zł.',
        '4. Dla testu sprawnościowego zrób małą tabelkę progów w F2:G5: 0 -> koniec zawodów; 50 -> baraż; 71 -> finał B; 111 -> finał A, i wpisz =WYSZUKAJ.PIONOWO(C2; $F$2:$G$5; 2; PRAWDA).',
      ],
      solutionFormula:
        '=WYSZUKAJ.PIONOWO(H37; $B$37:$C$42; 2; PRAWDA)  |  =WYSZUKAJ.PIONOWO(I52; $B$52:$D$55; 3; FAŁSZ)  |  =WYSZUKAJ.PIONOWO(C2; $F$2:$G$5; 2; PRAWDA)',
      solutionExplanation:
        'Zauważ próg 111 dla „powyżej 110 — finał A”: dla wyniku 110 (Klara Novak) wpada w 71 (finał B), a od 111 w górę (Alexander Dubois 111, Adam Smith 124) daje finał A!',
      keywords: ['WYSZUKAJ.PIONOWO', 'Schemat premiowania', 'B1', 'B11', 'finał A', 'baraż', 'Adam Smith'],
    },
    {
      id: 'ie-ex-6',
      chapterId: 'ie-dzial-5',
      numberLabel: 'Zadanie 7 (Dział 5)',
      title: 'Daty i czas: faktury (+14 dni termin, kontrola i odsetki 7 zł/dzień)',
      difficulty: 'srednie',
      task: 'W tabeli faktur (wystawienie od 2024-10-01): (1) w C2 wyznacz termin płatności (+14 dni), (2) w E2 wpisz „brak płatności” gdy D2 puste lub „zapłacono”, (3) w F2 dla zapłaconych wpisz „zapłacono”, a dla niezapłaconych policz odsetki 7 zł za każdy dzień zwłoki po terminie, (4) policz ile faktur nie zapłacono i łączne odsetki.',
      table: {
        caption: 'Prawdziwa tabela z Zadania 2 w arkuszu Daty i czas',
        columns: ['Wiersz', 'B (Wystawienie)', 'C (Termin +14 dni)', 'D (Płatność klienta)', 'E (Kontrola)', 'F (Odsetki 7 zł/dzień)'],
        rows: [
          ['2', '2024-10-01', '=B2+14', '2024-10-10', 'zapłacono', 'zapłacono'],
          ['3', '2024-10-12', '=B3+14', '(puste)', 'brak płatności', '=(DZIŚ()-C3)*7'],
          ['4', '2024-10-02', '=B4+14', '(puste)', 'brak płatności', '=(DZIŚ()-C4)*7'],
        ],
      },
      hint: 'Dodanie 14 dni to po prostu =B2+14! Puste pole sprawdzisz przez D2="". Niezapłacone zliczysz przez LICZ.JEŻELI(E2:E7; "brak płatności"), a odsetki zsumujesz funkcją SUMA(F2:F7) (ignoruje teksty!).',
      stepByStep: [
        '1. Kliknij C2 i wpisz =B2+14 (dodaje dokładnie 14 dni do daty wystawienia). Przeciągnij w dół.',
        '2. Wpisz w D2 kilka przykładowych dat płatności, a część komórek zostaw puste.',
        '3. W E2 wpisz =JEŻELI(D2=""; "brak płatności"; "zapłacono") i przeciągnij w dół.',
        '4. W F2 wpisz =JEŻELI(D2<>""; "zapłacono"; MAX(0; DZIŚ()-C2)*7) — MAX(0; ...) pilnuje, by nie wyszły ujemne odsetki przed terminem.',
        '5. Pod tabelą policz: niezapłacone =LICZ.JEŻELI(E2:E7; "brak płatności") oraz łączne odsetki =SUMA(F2:F7).',
      ],
      solutionFormula:
        '=B2+14  |  =JEŻELI(D2=""; "brak płatności"; "zapłacono")  |  =JEŻELI(D2<>""; "zapłacono"; MAX(0; DZIŚ()-C2)*7)  |  =LICZ.JEŻELI(E2:E7; "brak płatności")',
      solutionExplanation:
        'Ponieważ daty to w Excelu kolejne liczby dni, dodanie 14 dni to zwykłe +14, a liczba dni zwłoki to zwykłe DZIŚ()-C2.',
      keywords: ['faktury', '14 dni', '7 zł', 'odsetki', 'brak płatności', 'DZIŚ', 'DATA.RÓŻNICA'],
    },
    {
      id: 'ie-ex-7',
      chapterId: 'ie-dzial-6',
      numberLabel: 'Zadanie 8 (Dział 6)',
      title: 'Sumy częściowe: Malaga, Helsinki, Lwów, Antwerpia (2018–2020)',
      difficulty: 'podstawowe',
      task: 'Używając Sum częściowych na tabeli 48 pobytów (2018–2020), wyznacz: (a) średni koszt tygodniowego pobytu w latach 2018, 2019, 2020, (b) średni koszt w regionach Południe, Północ, Wschód, Zachód oraz (c) zwiń konspekt do samych średnich i usuń sumy przez „Usuń wszystko”.',
      table: {
        caption: 'Prawdziwe wiersze z arkusza Sumy częściowe (48 wierszy)',
        columns: ['Wiersz', 'A (Rok)', 'B (Region)', 'C (Miasto)', 'D (Koszt tyg. zł)'],
        rows: [
          ['2', '2018', 'Południe', 'Malaga', '1430'],
          ['6', '2018', 'Północ', 'Helsinki', '1980'],
          ['10', '2018', 'Wschód', 'Lwów', '1200'],
          ['14', '2018', 'Zachód', 'Antwerpia', '1480'],
        ],
      },
      hint: 'Zasada nr 1: najpierw posortuj! Dla pytania (a) sortuj po Roku, dla (b) usuń poprzednie sumy i posortuj po Regionie, a dla zestawienia Rok + Region posortuj po obu i odznacz „Zamień bieżące sumy częściowe”.',
      stepByStep: [
        '1. Kliknij tabelę i wybierz Dane -> Sortuj -> Rok (rosnąco), dodaj poziom Region (A–Z) -> OK.',
        '2. Zaznacz A1:D49 -> Dane -> Konspekt -> Sumy częściowe.',
        '3. Wybierz: Dla każdej zmiany w: Rok, Funkcja: Średnia, Dodaj do: Koszt tygodniowego pobytu -> OK (wyjdzie: 2018: 1440 zł, 2019: 1503,75 zł, 2020: 1568,13 zł).',
        '4. Wejdź ponownie w Sumy częściowe -> zmień na Region -> ODZNACZ „Zamień bieżące sumy częściowe” -> OK.',
        '5. Zwiń widok przyciskiem [2] lub [3] po lewej stronie. Na końcu wejdź w Sumy częściowe i kliknij „Usuń wszystko”.',
      ],
      solutionFormula:
        'Dane -> Sortuj (Rok, Region) -> Dane -> Konspekt -> Sumy częściowe (Średnia) -> Zwinięcie [2]/[3] -> Usuń wszystko',
      solutionExplanation:
        'Po zwinięciu konspektu zostaje przejrzyste zestawienie średnich dla lat i regionów bez ręcznego pisania wzorów.',
      keywords: ['Sumy częściowe', 'Malaga', 'Helsinki', 'Lwów', 'Antwerpia', '1440', 'Usuń wszystko'],
    },
    {
      id: 'ie-ex-8',
      chapterId: 'ie-dzial-6',
      numberLabel: 'Zadanie 9 (Dział 6)',
      title: 'Formatowanie warunkowe i Filtry (Nowakowska, banki BACA/BPH, tabela OLEK)',
      difficulty: 'srednie',
      task: 'Część A (Nowakowska/Maliniak): wyróżnij „mięso”, sprzedaż powyżej średniej, daty 10–16 marca 1999, paski danych i ikony. Część B (spółki): odfiltruj banki z kursem 5000–40000 zł. Część C (tabela OLEK — 51 osób): użyj Filtra zaawansowanego dla: M + blond + wzrost >= 175 oraz osobno dla K z włosami blond LUB czarnymi.',
      table: {
        caption: 'Prawdziwe wiersze z tabeli OLEK/BASIA/KASIA (Filtr zaawansowany)',
        columns: ['Wiersz', 'B (Pseudonim)', 'C (Płeć)', 'G (Wzrost)', 'I (Włosy)', 'J (Oczy)'],
        rows: [
          ['2', 'OLEK', 'M', '178', 'blond', 'nieb.'],
          ['3', 'BASIA', 'K', '164', 'brąz', 'zielone'],
          ['4', 'KASIA', 'K', '170', 'czarne', 'nieb.'],
          ['7', 'EWA', 'K', '180', 'blond', 'nieb.'],
          ['17', 'BENEK', 'M', '180', 'blond', 'piwne'],
        ],
      },
      hint: 'W Filtrze zaawansowanym skopiuj nagłówki (płeć, wzrost, kolor włosów) dokładnie co do litery! Warunki w jednym wierszu = ORAZ, w osobnych wierszach = LUB.',
      stepByStep: [
        '1. Formatowanie warunkowe: zaznacz kolumnę produkt -> Narzędzia główne -> Formatowanie warunkowe -> Tekst zawierający -> „mięso”. Na kolumnie Wartość dodaj Powyżej średniej, Paski danych i Zestawy ikon.',
        '2. Spółki: wciśnij Ctrl + Shift + L -> sektor: banki -> kurs: Filtry liczb -> Między 5000 i 40000 (zostaną BACA, HANDLOWY, PEKAO, BZ WBK, BRE).',
        '3. Filtr zaawansowany (zad. 1 — M + blond + >=175): skopiuj nagłówki płeć, kolor włosów, wzrost do O1:Q1 i wpisz w JEDNYM wierszu O2:Q2 -> M | blond | >=175.',
        '4. Filtr zaawansowany (zad. 3 — K blond LUB czarne): wpisz w O2:P2 -> K | blond, a w O3:P3 -> K | czarne.',
        '5. Kliknij Dane -> Sortuj i filtruj -> Zaawansowane -> wskaż Zakres listy (A1:M52) i Zakres kryteriów -> OK.',
      ],
      solutionFormula:
        'Ctrl+Shift+L (banki: 5000–40000)  |  Filtr zaawansowany -> 1 wiersz: M ; blond ; >=175  |  2 wiersze: K ; blond  oraz  K ; czarne',
      solutionExplanation:
        'Dzięki Filtrze zaawansowanym możesz bez pisania formuł wyłapać skomplikowane kombinacje ORAZ i LUB na całej 51-osobowej tabeli.',
      keywords: ['OLEK', 'BASIA', 'KASIA', 'BACA', 'BPH', 'Nowakowska', 'Filtr zaawansowany', 'Formatowanie warunkowe'],
    },
    {
      id: 'ie-ex-9',
      chapterId: 'ie-dzial-7',
      numberLabel: 'Zadanie 10 (Dział 7)',
      title: 'Tabele i Wykresy przestawne: Produkt A–D, Cambridge/London/NY i zamówienia UK/USA',
      difficulty: 'egzaminacyjne',
      task: 'Wykonaj 3 kluczowe ćwiczenia z arkusza Tabele przestawne: (Ćw. 2) Wykres przestawny dla Produkt A–D z ukryciem Produktu C; (Ćw. 3) średnia/min płaca dla Cambridge/London/Montreal/New York + dopisanie Stażu pracy, Odśwież i zgrupowanie stażu 37–40 / 41–45; (Ćw. 4) ranking handlowców UK/USA, grupowanie dat po tygodniach, miesiącach i liczba zamówień w III kwartale 2023.',
      table: {
        caption: 'Fragmenty Ćw. 2 (Produkt A–D) i Ćw. 3 (Cambridge/London/Montreal/New York)',
        columns: ['Wiersz', 'Nazwisko / Produkt', 'Miasto / Rok', 'Data zatr.', 'Płaca / Sprzedaż', 'Udziałowiec'],
        rows: [
          ['Ćw. 2', 'Produkt A / Produkt C', '2023 / 2024', '2023-02-15', '1200 / 700', '—'],
          ['Ćw. 3', 'Bjorkman Robert', 'Cambridge', '1988-02-24', '25 000', 'Y'],
          ['Ćw. 3', 'Morse Miriam (ur. 1934)', 'Cambridge', '1987-11-02', '19 600', 'N'],
          ['Ćw. 4', 'Buchanan / Peacock', 'UK / USA', '2023-07-16', '440 / 3597,90', '—'],
        ],
      },
      hint: 'Wszystko zrobisz z menu Wstawianie -> Tabela przestawna, Projektowanie -> Układ raportu, Analiza -> Zmień źródło danych + Odśwież oraz prawy klik -> Grupuj!',
      stepByStep: [
        '1. Ćw. 2: kliknij tabelę Produkt A–D -> Wstawianie -> Wykres przestawny -> Produkt i Lata w osiach, Suma ze Sprzedaż w Wartościach -> kliknij przycisk „Produkt” na wykresie i odznacz „Produkt C”.',
        '2. Ćw. 3: utwórz tabelę przestawną (MIASTO w Wierszach, PŁACA w Wartościach -> Ustawienia pola wartości -> Średnia, potem Minimum). Dopisz w bazie kolumnę H „Staż”: =ZAOKR((DZIŚ()-E2)/365,25; 0).',
        '3. Kliknij tabelę przestawną -> Zmień źródło danych -> obejmij nową kolumnę H -> Odśwież. Aby przekazać gołe liczby stażu: skopiuj kolumnę H i użyj Wklej specjalnie -> Wartości (123).',
        '4. W Ćw. 3 przeciągnij Staż do Wierszy -> prawy klik -> Grupuj (od 37, co 4) i dodaj Filtr po roku urodzenia (1934: Miriam Morse i Adam Rosenzweig).',
        '5. Ćw. 4 (UK/USA): Salesperson w Wierszach, Order Amount w Wartościach -> Sortuj od największych (ranking) + Wykres przestawny. Kliknij prawym na Order Date -> Grupuj: Dni (7 = tygodnie), Miesiące i Kwartały -> sprawdź Kw3 2023.',
      ],
      solutionFormula:
        'Wstawianie -> Tabela / Wykres przestawny  |  Zmień źródło + Odśwież  |  Prawy klik -> Grupuj (7 dni / Miesiące / Kwartały)  |  Wklej wartości',
      solutionExplanation:
        'Jedna tabela przestawna bez ani jednej ręcznej formuły odpowiada na wszystkie pytania zarządu: rankingi, średnie, minima, podziały na grupy N/Y i kwartały.',
      keywords: [
        'Produkt C',
        'Cambridge',
        'London',
        'Montreal',
        'New York',
        'Buchanan',
        'Peacock',
        'Grupuj',
        'Odśwież',
      ],
    },
    {
      id: 'ie-ex-10',
      chapterId: 'ie-dzial-8',
      numberLabel: 'Zadanie 11 (Dział 8)',
      title: 'Zadania powtórkowe (arkusz Zadania — 94 osoby: Sara Kling, Colleen Abel, Teri Binga)',
      difficulty: 'egzaminacyjne',
      task: 'Na prawdziwym arkuszu Zadania (wiersze 2–95: D=ODDZIAŁ, E=DEPART, F=DATA ZATR., I=PŁACA BRUTTO, J=LICZBA LAT, K=DODATEK) policz wszystkie 7 poleceń: (1) ile osób w Kanadzie, (2) ile w Rajdach Motorowych, (3) staż w J2 i suma stażu w Australii, (4) Dodatek w K2 (<39 -> 5%, 39–42 -> 10%, >42 -> 15%), (5) % osób ze stażem >=40 lat, (6) kraj z drugą najwyższą płacą brutto, (7) % osób zatrudnionych w poniedziałek.',
      table: {
        caption: 'Pierwsze 5 wierszy z prawdziwego arkusza Zadania (94 pracowników, wiersze 2–95)',
        columns: ['Wiersz', 'B–C (Osoba)', 'D (ODDZIAŁ)', 'E (DEPART)', 'F (DATA ZATR.)', 'I (BRUTTO)', 'J (LATA)', 'K (DODATEK)'],
        rows: [
          ['2', 'Sara Kling', 'Niemcy', 'Rajdy Motorowe', '1986-12-24', '443,75', '?', '?'],
          ['3', 'Sean Willis', 'RPA', 'Rajdy Motorowe', '1985-07-05', '472,15', '?', '?'],
          ['4', 'Colleen Abel', 'Kanada', 'Rajdy Motorowe', '1990-07-26', '703,50', '?', '?'],
          ['5', 'Teri Binga', 'Australia', 'Rajdy Motorowe', '1988-06-07', '350,00', '?', '?'],
          ['6', 'Frank Culbert', 'RPA', 'Rajdy Wodne', '1983-07-12', '504,00', '?', '?'],
        ],
      },
      hint: 'Użyj dokładnie kolumn z arkusza: D (Oddział), E (Depart), F (Data zatr.), I (Płaca brutto), J (Staż), K (Dodatek) oraz kolumny pomocniczej L (=DZIEŃ.TYG(F2; 2)) dla poniedziałków!',
      stepByStep: [
        '1. Kanada: =LICZ.JEŻELI(D2:D95; "Kanada"). Rajdy Motorowe: =LICZ.JEŻELI(E2:E95; "Rajdy Motorowe").',
        '2. Staż w J2: =(DZIŚ()-F2)/365,25 (albo =ROK(DZIŚ())-ROK(F2)), ustaw format Liczbowe i skopiuj do J95. Łączny staż Australii: =SUMA.JEŻELI(D2:D95; "Australia"; J2:J95).',
        '3. Dodatek w K2: =JEŻELI(J2<39; 5%; JEŻELI(J2<=42; 10%; 15%)) (lub =WYSZUKAJ.PIONOWO(J2; $M$2:$N$4; 2; PRAWDA) z progami 0; 39; 43) i skopiuj do K95.',
        '4. % ze stażem >=40 lat: =LICZ.JEŻELI(J2:J95; ">=40")/ILE.NIEPUSTYCH(J2:J95) i włącz format Procentowy (%).',
        '5. Drugi najwyższy kraj wg płacy brutto: wypisz 4 kraje (Niemcy, RPA, Kanada, Australia) w M2:M5, obok w N2 wpisz =SUMA.JEŻELI($D$2:$D$95; M2; $I$2:$I$95), skopiuj do N5 i sprawdź 2. miejsce funkcją =DUŻY(N2:N5; 2) (lub posortuj malejąco).',
        '6. Poniedziałki: w kolumnie pomocniczej L2 wpisz =DZIEŃ.TYG(F2; 2) i skopiuj do L95 (1 = poniedziałek). Wynik w %: =LICZ.JEŻELI(L2:L95; 1)/ILE.NIEPUSTYCH(L2:L95).',
      ],
      solutionFormula:
        '=LICZ.JEŻELI(D2:D95; "Kanada")  |  =(DZIŚ()-F2)/365,25  |  =SUMA.JEŻELI(D2:D95; "Australia"; J2:J95)  |  =JEŻELI(J2<39; 5%; JEŻELI(J2<=42; 10%; 15%))  |  =LICZ.JEŻELI(J2:J95; ">=40")/ILE.NIEPUSTYCH(J2:J95)  |  =DUŻY(N2:N5; 2)  |  =LICZ.JEŻELI(L2:L95; 1)/ILE.NIEPUSTYCH(L2:L95)',
      solutionExplanation:
        'Ten zestaw rozwiązuje wszystkie 7 poleceń z arkusza Zadania na pełnych 94 wierszach (wiersze 2–95).',
      keywords: [
        'Sara Kling',
        'Colleen Abel',
        'Teri Binga',
        'Kanada',
        'Australia',
        'Rajdy Motorowe',
        'DUŻY',
        'poniedziałek',
        'ILE.NIEPUSTYCH',
      ],
    },
    {
      id: 'ie-ex-11',
      chapterId: 'ie-dzial-8',
      numberLabel: 'Zadanie 12 (Dział 8)',
      title: 'Zadania powtórkowe (arkusz Zadania2 — 28 pracowniczek: Kochmańska Anna, Liliput Jadwiga)',
      difficulty: 'egzaminacyjne',
      task: 'Na prawdziwym arkuszu Zadania2 (wiersze 2–29, słownik sprzedaży w $A$34:$B$61): (1) uzupełnij w F2 Wartość sprzedaży po Id, (2) policz średnią w 2013 r., (3) ile pracowniczek ma sprzedaż > 15 000 zł, (4) sumę dla imienia Anna, (5) % wszystkich pracowniczek, które w 2011 r. osiągnęły 14 000–17 000 zł, (6) % udział 2009 r. w całej sprzedaży.',
      table: {
        caption: 'Prawdziwe wiersze z arkusza Zadania2 (A1:F29 + słownik $A$34:$B$61)',
        columns: ['Wiersz', 'A (Id)', 'B (Nazwisko)', 'C (Imię)', 'D (Rok)', 'E (Nowi klienci)', 'F (Wartość sprzedaży)'],
        rows: [
          ['2', '12', 'Kochmańska', 'Anna', '2012', '6', '? (15 260)'],
          ['3', '34', 'Liliput', 'Jadwiga', '2012', '2', '? (15 005)'],
          ['4', '53', 'Grzywacz', 'Krystyna', '2012', '6', '? (16 240)'],
          ['9', '37', 'Nowak', 'Anna', '2013', '3', '? (17 640)'],
          ['23', '44', 'Zalewska', 'Anna', '2011', '7', '? (13 660)'],
        ],
      },
      hint: 'Użyj dokładnie kolumn A (Id), C (Imię), D (Rok), F (Wartość sprzedaży) oraz zablokowanego słownika $A$34:$B$61!',
      stepByStep: [
        '1. Kliknij F2 i wpisz =WYSZUKAJ.PIONOWO(A2; $A$34:$B$61; 2; FAŁSZ). Przeciągnij w dół do F29 (Kochmańska dostanie 15 260 zł).',
        '2. Średnia w 2013 r.: =ŚREDNIA.JEŻELI(D2:D29; 2013; F2:F29) -> dokładny wynik: 17 097,43 zł.',
        '3. Sprzedaż > 15 000 zł: =LICZ.JEŻELI(F2:F29; ">15000") -> dokładny wynik: 18 osób.',
        '4. Suma dla imienia Anna: =SUMA.JEŻELI(C2:C29; "Anna"; F2:F29) -> dokładny wynik: 76 569 zł.',
        '5. % w 2011 r. ze sprzedażą 14 000–17 000: =LICZ.WARUNKI(D2:D29; 2011; F2:F29; ">=14000"; F2:F29; "<=17000")/ILE.NIEPUSTYCH(A2:A29) -> format % daje dokładnie 10,71% (3 z 28 osób).',
        '6. Udział 2009 r. w całej sprzedaży: =SUMA.JEŻELI(D2:D29; 2009; F2:F29)/SUMA(F2:F29) -> format % daje dokładnie 19,84% (86 525 / 436 209).',
      ],
      solutionFormula:
        '=WYSZUKAJ.PIONOWO(A2; $A$34:$B$61; 2; FAŁSZ)  |  =ŚREDNIA.JEŻELI(D2:D29; 2013; F2:F29)  |  =LICZ.JEŻELI(F2:F29; ">15000")  |  =SUMA.JEŻELI(C2:C29; "Anna"; F2:F29)  |  =LICZ.WARUNKI(D2:D29; 2011; F2:F29; ">=14000"; F2:F29; "<=17000")/ILE.NIEPUSTYCH(A2:A29)  |  =SUMA.JEŻELI(D2:D29; 2009; F2:F29)/SUMA(F2:F29)',
      solutionExplanation:
        'Wszystkie 6 wyników (17 097,43 zł; 18 osób; 76 569 zł; 10,71%; 19,84%) zostały policzone bezpośrednio z 28 wierszy Twojego arkusza Zadania2.',
      keywords: [
        'Zadania2',
        'Kochmańska',
        'Liliput',
        'Anna',
        '$A$34:$B$61',
        '17097,43',
        '76569',
        '10,71%',
        '19,84%',
        'ŚREDNIA.JEŻELI',
        'LICZ.WARUNKI',
      ],
    },
  ],
};
