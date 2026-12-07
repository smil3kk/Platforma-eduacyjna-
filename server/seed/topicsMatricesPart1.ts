import type { Subtopic } from '../../src/types/math.ts';

export const MATRIX_SUBTOPICS_PART_1: Subtopic[] = [
  {
    id: 'sub-5-1',
    code: '5.1',
    title: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
    sourceRefs: [
      'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 8–9)',
      'wszystkie_zadania_matematykas.pdf (str. 11–14, zad. 1–11, 14–28)',
    ],
    theory: {
      oCoChodzi:
        '**Macierz** to nie żadna czarna magia, tylko zwykła prostokątna **tabelka liczb** (jak fragment arkusza w Excelu) zapisana w nawiasach kwadratowych. Jej wymiar zawsze podajemy w kolejności **Wiersze $\\times$ Kolumny** (skrót **WK** — jak **W**arszawa–**K**raków): np. macierz $2 \\times 3$ ma $2$ wiersze (poziomo) i $3$ kolumny (pionowo).',
      wyjasnienieOdPodstaw: [
        '**Dodawanie i odejmowanie ($A \\pm B$)**: możesz dodawać lub odejmować **wyłącznie macierze o identycznym wymiarze** (tyle samo wierszy i tyle samo kolumn). Dodajesz lub odejmujesz po prostu liczby stojące dokładnie na tych samych polach (lewy górny z lewym górnym itd.).',
        '**Mnożenie macierzy przez liczbę ($k \\cdot A$)**: każdą pojedynczą liczbę w tabelce mnożysz przez liczbę $k$.',
        '**Transpozycja ($A^T$)**: to „przewrócenie tabelki na bok” — **pierwszy wiersz staje się pierwszą kolumną**, drugi wiersz drugą kolumną itd. Wymiar $m \\times n$ zamienia się na $n \\times m$.',
        '**Mnożenie dwóch macierzy ($A \\cdot B$)**: UWAGA! To NIE jest mnożenie „pole przez pole”! Mnożenie $A \\cdot B$ jest wykonalne **TYLKO wtedy**, gdy **liczba kolumn pierwszej macierzy równa się liczbie wierszy drugiej**: $(m \\times \\underline{k}) \\cdot (\\underline{k} \\times n) = (m \\times n)$. Środkowe liczby muszą się zgadzać i „znikają”, a zewnętrzne dają wymiar wyniku!',
        '**Reguła „wiersz razy kolumna”**: żeby obliczyć liczbę stojącą w wierszu $i$ oraz kolumnie $j$ macierzy wynikowej $C = A \\cdot B$, bierzesz cały **$i$-ty wiersz z macierzy $A$**, całą **$j$-tą kolumnę z macierzy $B$**, mnożysz kolejne pary (pierwsza z pierwszą, druga z drugą, trzecia z trzecią) i **dodajesz te iloczyny**!',
      ],
      wzory: [
        {
          label: 'Warunek wykonalności mnożenia i wymiar wyniku',
          latex: 'A_{m \\times k} \\cdot B_{k \\times n} = C_{m \\times n}',
          symbolsExplanation:
            '$m$ — liczba wierszy $A$, $k$ — liczba kolumn $A$ i jednocześnie liczba wierszy $B$ (muszą być identyczne!), $n$ — liczba kolumn $B$. Wynik $C$ ma $m$ wierszy i $n$ kolumn.',
        },
        {
          label: 'Przykład mnożenia wiersz razy kolumna',
          latex:
            '\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\cdot \\begin{bmatrix} e & f \\\\ g & h \\end{bmatrix} = \\begin{bmatrix} a\\cdot e + b\\cdot g & a\\cdot f + b\\cdot h \\\\ c\\cdot e + d\\cdot g & c\\cdot f + d\\cdot h \\end{bmatrix}',
          symbolsExplanation:
            'Każdy element wyniku to suma iloczynów odpowiadających sobie elementów wybranego wiersza pierwszej macierzy i wybranej kolumny drugiej macierzy.',
        },
        {
          label: 'Własności transpozycji (reguła skarpetek i butów)',
          latex: '(A^T)^T = A, \\qquad (A + B)^T = A^T + B^T, \\qquad (A \\cdot B)^T = B^T \\cdot A^T',
          symbolsExplanation:
            'Przy transpozycji iloczynu dwóch macierzy kolejność macierzy **odwraca się**!',
        },
      ],
      przyklady: [
        {
          title: 'Mnożenie i transpozycja z Kompendium (str. 9)',
          problem:
            'Oblicz $A \\cdot B - 2C^T$ dla: \\[A = \\begin{bmatrix} 1 & 2 \\\\ 0 & -1 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} 3 & 1 \\\\ 2 & 4 \\end{bmatrix}, \\qquad C = \\begin{bmatrix} 1 & 0 \\\\ 3 & -2 \\end{bmatrix}\\]',
          steps: [
            'Krok 1: Mnożymy $A \\cdot B$ regułą wiersz razy kolumna: \\[A \\cdot B = \\begin{bmatrix} 1\\cdot 3 + 2\\cdot 2 & 1\\cdot 1 + 2\\cdot 4 \\\\ 0\\cdot 3 + (-1)\\cdot 2 & 0\\cdot 1 + (-1)\\cdot 4 \\end{bmatrix} = \\begin{bmatrix} 7 & 9 \\\\ -2 & -4 \\end{bmatrix}\\]',
            'Krok 2: Transponujemy macierz $C$ (wiersze zamieniamy na kolumny) i mnożymy każdy element przez $2$: \\[C^T = \\begin{bmatrix} 1 & 3 \\\\ 0 & -2 \\end{bmatrix} \\implies 2C^T = \\begin{bmatrix} 2 & 6 \\\\ 0 & -4 \\end{bmatrix}\\]',
            'Krok 3: Odejmujemy odpowiadające sobie pola (uwaga na podwójny minus $-4 - (-4) = 0$!): \\[A \\cdot B - 2C^T = \\begin{bmatrix} 7 - 2 & 9 - 6 \\\\ -2 - 0 & -4 - (-4) \\end{bmatrix} = \\begin{bmatrix} 5 & 3 \\\\ -2 & 0 \\end{bmatrix}\\]',
          ],
        },
      ],
      kiedyStosujemy: [
        'Gdy zadanie pyta „Czy określony jest iloczyn $CAB^T$?” albo „Jakiego wymiaru musi być macierz $B$?” — zapisz obok siebie wymiary z literkami $(m \\times k)(k \\times n)$ i dopasuj środkowe liczby!',
        'Gdy musisz policzyć $A^2$, $A^3$ albo wielomian od macierzy $f(A) = A^2 - 5A + 3I$ (pamiętaj, że przy samej liczbie $3$ stoi macierz jednostkowa $I$!).',
      ],
      coZapamietac: [
        'Wymiar to zawsze **Wiersze $\\times$ Kolumny** (najpierw w dół, potem w bok).',
        '**Mnożenie macierzy NIE jest przemienne!** Zazwyczaj $A \\cdot B \\neq B \\cdot A$, a często jeden z iloczynów w ogóle nie istnieje.',
        'Wzory skróconego mnożenia NIE działają jak dla liczb: $(A + B)^2 = A^2 + AB + BA + B^2$ (nie wolno skleić $AB + BA$ w $2AB$, chyba że $AB = BA$).',
      ],
      protipy: [
        'Przy mnożeniu większych macierzy (np. $3 \\times 3$) zapisz macierz $A$ na dole po lewej, a macierz $B$ wyżej po prawej (tzw. **układ schodkowy**). Wynik wpisujesz w pustym prostokącie na dole po prawej — od razu widzisz, który wiersz z $A$ trafia w którą kolumnę z $B$!',
        'Zawsze najpierw zapisz wymiary obok siebie — zaoszczędzisz czas, jeśli działanie jest niewykonalne.',
      ],
      najczestszeBledy: [
        'Mnożenie dwóch macierzy „pole przez pole” — tak wolno robić TYLKO przy dodawaniu i odejmowaniu!',
        'Zapominanie o zmianie kolejności przy transpozycji iloczynu: $(A \\cdot B)^T = B^T \\cdot A^T$, a nie $A^T \\cdot B^T$.',
      ],
    },
    problems: [
      {
        id: 'prob-5-1-1',
        numberLabel: 'Zadanie 1',
        subtopicId: 'sub-5-1',
        subtopicTitle: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
        difficulty: 'latwe',
        statement:
          'Wykonaj działanie $A + B$, jeśli wiadomo, że: \\[A = \\begin{bmatrix} 3 & 2 & 1 \\\\ 2 & 1 & 0 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} 3 & 4 & 5 \\\\ 2 & 7 & 8 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 34 (PDF str. 11)',
        hint: 'Sprawdź wymiary obu macierzy ($2 \\times 3$). Ponieważ są identyczne, dodaj odpowiadające sobie elementy na tych samych pozycjach.',
      },
      {
        id: 'prob-5-1-2',
        numberLabel: 'Zadanie 3',
        subtopicId: 'sub-5-1',
        subtopicTitle: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
        difficulty: 'latwe',
        statement:
          'Wykonaj działanie $A + 3 \\cdot B - 4 \\cdot C$, jeśli wiadomo, że: \\[A = \\begin{bmatrix} 3 & 2 & 1 \\\\ 2 & 1 & 0 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} 3 & 4 & 5 \\\\ 2 & 7 & 8 \\end{bmatrix}, \\qquad C = \\begin{bmatrix} 1 & 2 & 0 \\\\ 1 & 2 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 34 (PDF str. 11)',
        hint: 'Najpierw pomnóż każdy element macierzy $B$ przez $3$ oraz każdy element macierzy $C$ przez $4$. Dopiero potem dodaj $A + 3B$ i odejmij $4C$.',
        solution: {
          krok1CoMowiZadanie:
            'Mamy trzy macierze $A, B, C$ tego samego wymiaru $2 \\times 3$. Musimy pomnożyć macierz $B$ przez liczbę $3$, macierz $C$ przez liczbę $4$, a następnie dodać $A$ i $3B$ oraz odjąć $4C$.',
          krok2CoWiemy: [
            'Wszystkie trzy macierze mają ten sam wymiar: $2$ wiersze i $3$ kolumny ($2 \\times 3$), więc dodawanie i odejmowanie jest w pełni wykonalne.',
            'Mnożenie macierzy przez liczbę polega na pomnożeniu każdej z $6$ liczb w macierzy przez tę stałą.',
          ],
          krok3CoObliczyc:
            'Szukamy jednej wynikowej macierzy wymiaru $2 \\times 3$ równej wyrażeniu $A + 3B - 4C$.',
          krok4JakZaczynamy:
            'Zgodnie z kolejnością działań najpierw wyznaczamy osobno macierz $3B$ oraz macierz $4C$, a potem wykonujemy dodawanie i odejmowanie pole po polu.',
          krok5Rozwiazanie: [
            {
              stepNumber: 1,
              title: 'Obliczenie macierzy 3B',
              whatAndWhy:
                'Mnożymy każdy element macierzy $B$ przez $3$: w pierwszym wierszu $3\\cdot 3=9$, $3\\cdot 4=12$, $3\\cdot 5=15$; w drugim wierszu $3\\cdot 2=6$, $3\\cdot 7=21$, $3\\cdot 8=24$.',
              mathLatex:
                '3 \\cdot B = 3 \\cdot \\begin{bmatrix} 3 & 4 & 5 \\\\ 2 & 7 & 8 \\end{bmatrix} = \\begin{bmatrix} 9 & 12 & 15 \\\\ 6 & 21 & 24 \\end{bmatrix}',
              resultSummary: 'Otrzymaliśmy macierz $3B$.',
            },
            {
              stepNumber: 2,
              title: 'Obliczenie macierzy 4C',
              whatAndWhy:
                'Mnożymy każdy element macierzy $C$ przez $4$: w pierwszym wierszu $4\\cdot 1=4$, $4\\cdot 2=8$, $4\\cdot 0=0$; w drugim wierszu $4\\cdot 1=4$, $4\\cdot 2=8$, $4\\cdot 1=4$.',
              mathLatex:
                '4 \\cdot C = 4 \\cdot \\begin{bmatrix} 1 & 2 & 0 \\\\ 1 & 2 & 1 \\end{bmatrix} = \\begin{bmatrix} 4 & 8 & 0 \\\\ 4 & 8 & 4 \\end{bmatrix}',
              resultSummary: 'Otrzymaliśmy macierz $4C$.',
            },
            {
              stepNumber: 3,
              title: 'Dodanie macierzy A i 3B',
              whatAndWhy:
                'Dodajemy liczby stojące dokładnie na tych samych polach w macierzach $A$ i $3B$.',
              mathLatex:
                'A + 3B = \\begin{bmatrix} 3 & 2 & 1 \\\\ 2 & 1 & 0 \\end{bmatrix} + \\begin{bmatrix} 9 & 12 & 15 \\\\ 6 & 21 & 24 \\end{bmatrix} = \\begin{bmatrix} 3+9 & 2+12 & 1+15 \\\\ 2+6 & 1+21 & 0+24 \\end{bmatrix} = \\begin{bmatrix} 12 & 14 & 16 \\\\ 8 & 22 & 24 \\end{bmatrix}',
              resultSummary: 'Mamy pośrednią sumę $A + 3B$.',
            },
            {
              stepNumber: 4,
              title: 'Odjęcie macierzy 4C od wyniku',
              whatAndWhy:
                'Od każdego pola macierzy $A + 3B$ odejmujemy odpowiadające pole z macierzy $4C$.',
              mathLatex:
                '(A + 3B) - 4C = \\begin{bmatrix} 12 & 14 & 16 \\\\ 8 & 22 & 24 \\end{bmatrix} - \\begin{bmatrix} 4 & 8 & 0 \\\\ 4 & 8 & 4 \\end{bmatrix} = \\begin{bmatrix} 12-4 & 14-8 & 16-0 \\\\ 8-4 & 22-8 & 24-4 \\end{bmatrix} = \\begin{bmatrix} 8 & 6 & 16 \\\\ 4 & 14 & 20 \\end{bmatrix}',
              resultSummary: 'Otrzymaliśmy gotową macierz wynikową $2 \\times 3$.',
            },
          ],
          krok6OdpowiedzKoncowa:
            '\\[A + 3B - 4C = \\begin{bmatrix} 8 & 6 & 16 \\\\ 4 & 14 & 20 \\end{bmatrix}\\]',
          krok7PoChlopsku:
            'Wszystkie trzy tabelki miały taki sam kształt ($2$ wiersze na $3$ kolumny). Powiększyliśmy drugą $3$ razy, trzecią $4$ razy, a potem na każdym z $6$ pól wykonaliśmy zwykłe dodawanie i odejmowanie.',
          krok8Protip:
            'Zamiast robić w pamięci $a + 3b - 4c$ naraz, lepiej zapisać osobno pośrednie macierze $3B$ i $4C$ — unikniesz wtedy głupich pomyłek ze znakami!',
        },
      },
      {
        id: 'prob-5-1-3',
        numberLabel: 'Zadanie 5',
        subtopicId: 'sub-5-1',
        subtopicTitle: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
        difficulty: 'latwe',
        statement:
          'Dane są macierze $A_{4 \\times 2}$, $B_{3 \\times 2}$ i $C_{2 \\times 4}$. Czy określone są następujące iloczyny macierzy:\na) $CAB^T$,\nb) $ABC$,\nc) $BA^TC^T$?',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 34 (PDF str. 11)',
        hint: 'Zapisz wymiary z uwzględnieniem transpozycji ($A^T$ ma wymiar $2 \\times 4$, $B^T$ ma $2 \\times 3$, $C^T$ ma $4 \\times 2$) i sprawdź, czy sąsiednie liczby przy mnożeniu są identyczne!',
      },
      {
        id: 'prob-5-1-4',
        numberLabel: 'Zadanie 8',
        subtopicId: 'sub-5-1',
        subtopicTitle: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
        difficulty: 'latwe',
        statement:
          'Wykonaj mnożenie macierzy: \\[\\begin{bmatrix} 1 & -2 & 1 \\\\ 3 & 2 & 0 \\end{bmatrix} \\cdot \\begin{bmatrix} 1 & 0 \\\\ 2 & 1 \\\\ -1 & 5 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 34 (PDF str. 12)',
        hint: 'Wymiary to $(2 \\times 3) \\cdot (3 \\times 2)$, więc wynik będzie macierzą $2 \\times 2$. Mnożysz każdy wiersz z lewej macierzy przez każdą kolumnę z prawej.',
        solution: {
          krok1CoMowiZadanie:
            'Mamy pomnożyć macierz o wymiarach $2 \\times 3$ przez macierz o wymiarach $3 \\times 2$ zgodnie ze standardową regułą mnożenia macierzy „wiersz razy kolumna”.',
          krok2CoWiemy: [
            'Pierwsza macierz $A = \\begin{bmatrix} 1 & -2 & 1 \\\\ 3 & 2 & 0 \\end{bmatrix}$ ma $2$ wiersze i $3$ kolumny ($2 \\times 3$).',
            'Druga macierz $B = \\begin{bmatrix} 1 & 0 \\\\ 2 & 1 \\\\ -1 & 5 \\end{bmatrix}$ ma $3$ wiersze i $2$ kolumny ($3 \\times 2$).',
          ],
          krok3CoObliczyc:
            'Musimy najpierw potwierdzić wykonalność mnożenia, ustalić wymiar wyniku ($2 \\times 2$), a następnie obliczyć wszystkie 4 elementy $c_{11}, c_{12}, c_{21}, c_{22}$ macierzy wynikowej $C = A \\cdot B$.',
          krok4JakZaczynamy:
            'Sprawdzamy wymiary $(2 \\times 3) \\cdot (3 \\times 2) = 2 \\times 2$, a potem wyliczamy po kolei każdy z czterech elementów macierzy $C$.',
          krok5Rozwiazanie: [
            {
              stepNumber: 1,
              title: 'Sprawdzenie wymiarów',
              whatAndWhy:
                'Liczba kolumn pierwszej macierzy ($3$) równa się liczbie wierszy drugiej macierzy ($3$). Mnożenie jest wykonalne, a zewnętrzne liczby mówią, że wynik będzie miał wymiar $2 \\times 2$.',
              mathLatex: '(2 \\times \\underline{3}) \\cdot (\\underline{3} \\times 2) \\longrightarrow 2 \\times 2',
              resultSummary: 'Szukamy czterech liczb: $c_{11}, c_{12}, c_{21}, c_{22}$.',
            },
            {
              stepNumber: 2,
              title: 'Obliczenie elementu c₁₁ (1. wiersz A × 1. kolumna B)',
              whatAndWhy:
                'Bierzemy 1. wiersz z $A$, czyli $[1,\\; -2,\\; 1]$, oraz 1. kolumnę z $B$, czyli $[1,\\; 2,\\; -1]^T$. Mnożymy odpowiadające pary i dodajemy: $1\\cdot 1 = 1$, $(-2)\\cdot 2 = -4$, $1\\cdot(-1) = -1$.',
              mathLatex: 'c_{11} = 1 \\cdot 1 + (-2) \\cdot 2 + 1 \\cdot (-1) = 1 - 4 - 1 = -4',
              resultSummary: 'Lewy górny element wyniku to $-4$.',
            },
            {
              stepNumber: 3,
              title: 'Obliczenie elementu c₁₂ (1. wiersz A × 2. kolumna B)',
              whatAndWhy:
                'Bierzemy 1. wiersz z $A$ ($[1,\\; -2,\\; 1]$) oraz 2. kolumnę z $B$ ($[0,\\; 1,\\; 5]^T$). Mnożymy pary i sumujemy.',
              mathLatex: 'c_{12} = 1 \\cdot 0 + (-2) \\cdot 1 + 1 \\cdot 5 = 0 - 2 + 5 = 3',
              resultSummary: 'Prawy górny element wyniku to $3$.',
            },
            {
              stepNumber: 4,
              title: 'Obliczenie elementu c₂₁ (2. wiersz A × 1. kolumna B)',
              whatAndWhy:
                'Bierzemy 2. wiersz z $A$ ($[3,\\; 2,\\; 0]$) oraz 1. kolumnę z $B$ ($[1,\\; 2,\\; -1]^T$). Mnożymy pary i sumujemy.',
              mathLatex: 'c_{21} = 3 \\cdot 1 + 2 \\cdot 2 + 0 \\cdot (-1) = 3 + 4 + 0 = 7',
              resultSummary: 'Lewy dolny element wyniku to $7$.',
            },
            {
              stepNumber: 5,
              title: 'Obliczenie elementu c₂₂ (2. wiersz A × 2. kolumna B)',
              whatAndWhy:
                'Bierzemy 2. wiersz z $A$ ($[3,\\; 2,\\; 0]$) oraz 2. kolumnę z $B$ ($[0,\\; 1,\\; 5]^T$). Mnożymy pary i sumujemy.',
              mathLatex: 'c_{22} = 3 \\cdot 0 + 2 \\cdot 1 + 0 \\cdot 5 = 0 + 2 + 0 = 2',
              resultSummary: 'Prawy dolny element wyniku to $2$.',
            },
            {
              stepNumber: 6,
              title: 'Złożenie macierzy wynikowej',
              whatAndWhy: 'Wpisujemy wyliczone liczby $c_{11}, c_{12}, c_{21}, c_{22}$ na ich dokładne pozycje w macierzy $2 \\times 2$.',
              mathLatex:
                '\\begin{bmatrix} 1 & -2 & 1 \\\\ 3 & 2 & 0 \\end{bmatrix} \\cdot \\begin{bmatrix} 1 & 0 \\\\ 2 & 1 \\\\ -1 & 5 \\end{bmatrix} = \\begin{bmatrix} -4 & 3 \\\\ 7 & 2 \\end{bmatrix}',
              resultSummary: 'Mnożenie zakończone.',
            },
          ],
          krok6OdpowiedzKoncowa:
            '\\[\\begin{bmatrix} -4 & 3 \\\\ 7 & 2 \\end{bmatrix}\\]',
          krok7PoChlopsku:
            'Położyliśmy pierwszy wiersz z lewej macierzy na pierwszej kolumnie z prawej, pomnożyliśmy stykające się liczby i zsumowaliśmy — stąd $-4$. Potem to samo dla pozostałych trzech kombinacji wiersza i kolumny.',
          krok8Protip:
            'Zawsze pilnuj minusów w nawiasach, jak $(-2)\\cdot 2$ albo $1\\cdot(-1)$ — najwięcej błędów w mnożeniu macierzy bierze się ze zgubionego minusa w sumie.',
        },
      },
      {
        id: 'prob-5-1-5',
        numberLabel: 'Zadanie 6',
        subtopicId: 'sub-5-1',
        subtopicTitle: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
        difficulty: 'srednie',
        statement:
          'Jakiego wymiaru musi być macierz $B$, aby działanie $A^T \\cdot B \\cdot C = D$ było wykonalne, jeśli $A_{4 \\times 3}$ oraz $C_{2 \\times 7}$? Jaki będzie wymiar macierzy $D$?',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 34 (PDF str. 11)',
        hint: 'Najpierw zapisz wymiar transponowanej macierzy $A^T$ (z $4 \\times 3$ robi się $3 \\times 4$!). Teraz dopasuj wymiar $B_{p \\times q}$ tak, żeby $A^T_{3 \\times 4} \\cdot B_{p \\times q} \\cdot C_{2 \\times 7}$ miało identyczne sąsiednie liczby.',
      },
      {
        id: 'prob-5-1-6',
        numberLabel: 'Zadanie 10',
        subtopicId: 'sub-5-1',
        subtopicTitle: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
        difficulty: 'srednie',
        statement:
          'Wykonaj mnożenie macierzy (zwróć uwagę na transpozycję $T$ nad drugą macierzą!): \\[\\begin{bmatrix} 1 & 6 \\\\ 5 & 2 \\\\ 3 & 4 \\end{bmatrix} \\cdot \\begin{bmatrix} 8 & 1 \\\\ 2 & -7 \\\\ -6 & 3 \\\\ 0 & 0 \\end{bmatrix}^T\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 34 (PDF str. 12)',
        hint: 'Najpierw transponuj drugą macierz (z $4 \\times 2$ zmieni się na $2 \\times 4$)! Wtedy wymiary to $(3 \\times 2) \\cdot (2 \\times 4) = 3 \\times 4$.',
      },
      {
        id: 'prob-5-1-7',
        numberLabel: 'Zadanie 14',
        subtopicId: 'sub-5-1',
        subtopicTitle: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
        difficulty: 'srednie',
        statement:
          'Oblicz iloczyny $A \\cdot B$ i $B \\cdot A$, jeżeli: \\[A = \\begin{bmatrix} 1 & 3 & 6 \\\\ 7 & 2 & 1 \\end{bmatrix} \\quad \\text{i} \\quad B = \\begin{bmatrix} 3 & 2 \\\\ 1 & 6 \\\\ 9 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 35 (PDF str. 13)',
        hint: 'Zwróć uwagę na wymiary! $A \\cdot B$ ma wymiar $(2\\times 3)(3\\times 2) = 2\\times 2$, natomiast $B \\cdot A$ ma wymiar $(3\\times 2)(2\\times 3) = 3\\times 3$ — to świetnie pokazuje, że $AB \\neq BA$!',
      },
      {
        id: 'prob-5-1-8',
        numberLabel: 'Zadanie 15',
        subtopicId: 'sub-5-1',
        subtopicTitle: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
        difficulty: 'srednie',
        statement:
          'Niech: \\[A = \\begin{bmatrix} 2 & -1 & 0 \\\\ 1 & 1 & 5 \\\\ 0 & 1 & 3 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} -1 & 1 & 0 \\\\ -1 & 0 & -5 \\\\ 0 & -1 & -2 \\end{bmatrix}, \\qquad C = \\begin{bmatrix} 1 & 3 \\\\ 2 & 2 \\\\ 3 & 1 \\end{bmatrix}\\] Jeżeli to możliwe, wykonaj działanie: $A \\cdot C + B \\cdot C$.',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 35 (PDF str. 13)',
        hint: 'Sprytny skrót! Zamiast mnożyć dwa razy, wyciągnij $C$ z prawej strony nawiasu: $A \\cdot C + B \\cdot C = (A + B) \\cdot C$. Zobacz, jak pięknie upraszcza się macierz $A + B$!',
      },
      {
        id: 'prob-5-1-9',
        numberLabel: 'Zadanie 22',
        subtopicId: 'sub-5-1',
        subtopicTitle: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
        difficulty: 'trudne',
        statement:
          'Dla macierzy $A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ znajdź wszystkie macierze $B$, spełniające warunek $A \\cdot B = B \\cdot A$.',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 36 (PDF str. 14)',
        hint: 'Żeby iloczyny $AB$ i $BA$ miały taki sam wymiar, $B$ musi być macierzą $2 \\times 2$. Zapisz $B = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$, policz $AB$ oraz $BA$ i przyrównaj wszystkie 4 pola!',
      },
      {
        id: 'prob-5-1-10',
        numberLabel: 'Zadanie 24',
        subtopicId: 'sub-5-1',
        subtopicTitle: 'Działania algebraiczne na macierzach (dodawanie, odejmowanie, mnożenie, transpozycja)',
        difficulty: 'trudne',
        statement:
          'Wyznacz wzór na $n$-tą potęgę $A^n$ (dla $n \\in \\mathbb{N}_+$), gdy: \\[A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 36 (PDF str. 14)',
        hint: 'Policz po kolei $A^2 = A \\cdot A$, $A^3 = A^2 \\cdot A$, $A^4 = A^3 \\cdot A$. Zauważ prosty wzór w prawym górnym rogu i udowodnij go przez indukcję matematyczną!',
      },
    ],
  },
  {
    id: 'sub-5-2',
    code: '5.2',
    title: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
    sourceRefs: [
      'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 10–11)',
      'wszystkie_zadania_matematykas.pdf (str. 14–17, 20, zad. 33–40, 43–46, 49–77, 103–108)',
    ],
    theory: {
      oCoChodzi:
        '**Wyznacznik** ($\\det A$ albo $|A|$ zapisany w **pionowych kreskach**!) to **jedna pojedyncza liczba**, którą obliczamy wyłącznie dla macierzy **kwadratowej** ($n \\times n$). Mówi nam najważniejszą rzecz: czy macierz jest „zdrowa” i odwracalna ($\\det A \\neq 0$, czyli nieosobliwa), czy „spłaszczona/zepsuta” ($\\det A = 0$, czyli osobliwa).',
      wyjasnienieOdPodstaw: [
        '**Odróżniaj zapis macierzy od wyznacznika!** Macierz ma nawiasy kwadratowe $\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ (to tabelka), a wyznacznik ma proste pionowe kreski $\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix}$ (to pojedyncza liczba!).',
        '**Stopień $2 \\times 2$ (na krzyż)**: mnożysz główną przekątną w dół i odejmujesz drugą przekątną: $\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = a \\cdot d - b \\cdot c$.',
        '**Stopień $3 \\times 3$ (Reguła Sarrusa)**: dopisujesz po prawej stronie dwie pierwsze kolumny. Mnożysz liczby na $3$ przekątnych idących w prawo-dół (ze znakiem **plus**), a następnie odejmujesz $3$ przekątne idące w prawo-górę (ze znakiem **minus**). **UWAGA: Sarrus działa WYŁĄCZNIE dla $3 \\times 3$!**',
        '**Stopień $4 \\times 4$ i większe (Rozwinięcie Laplace’a)**: wybierasz jeden dowolny wiersz lub kolumnę — najlepiej ten, który ma **najwięcej zer**! Dla każdej niezerowej liczby $a_{ij}$ w tym wierszu/kolumnie:\n1) bierzesz znak z szachownicy $(-1)^{i+j}$ (lewy górny róg to zawsze $+$, dalej na przemian $+, -, +, -$),\n2) mnożysz przez liczbę $a_{ij}$,\n3) mnożysz przez **minor** $M_{ij}$ (wyznacznik mniejszej macierzy powstałej po wykreśleniu wiersza $i$ i kolumny $j$).\nNa koniec dodajesz wyniki. Zera w wybranym wierszu możesz całkowicie pominąć!',
        '**Jak zrobić zera przed Laplace’em?** Dodanie wielokrotności jednego wiersza do innego (np. $W_2 \\leftarrow W_2 - 3W_1$) **NIE ZMIENIA wyznacznika**! Dzięki temu w macierzy $4 \\times 4$ w 10 sekund robisz trzy zera w jednej kolumnie i jednym krokiem Laplace’a schodzisz do łatwego $3 \\times 3$.',
      ],
      wzory: [
        {
          label: 'Wyznacznik 2×2 oraz szachownica znaków do Laplace’a',
          latex:
            '\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = a \\cdot d - b \\cdot c, \\qquad \\text{Znaki } (-1)^{i+j}: \\; \\begin{bmatrix} + & - & + & - \\\\ - & + & - & + \\\\ + & - & + & - \\\\ - & + & - & + \\end{bmatrix}',
          symbolsExplanation:
            '$i$ — numer wiersza, $j$ — numer kolumny. Jeśli suma $i + j$ jest parzysta, znak to $+$; jeśli nieparzysta, znak to $-$.',
        },
        {
          label: 'Złote własności wyznaczników (dla macierzy kwadratowych stopnia n)',
          latex:
            '\\begin{aligned} \\det(A \\cdot B) &= \\det A \\cdot \\det B \\\\ \\det(A^T) &= \\det A \\\\ \\det(A^{-1}) &= \\frac{1}{\\det A} \\\\ \\det(k \\cdot A) &= k^n \\cdot \\det A \\end{aligned}',
          symbolsExplanation:
            'Uwaga na ostatni wzór! Stałą $k$ wyciąga się osobno z **każdego z $n$ wierszy**, dlatego pojawia się $k^n$ (np. dla macierzy $4 \\times 4$: $\\det(2A) = 2^4 \\det A = 16 \\det A$!).',
        },
      ],
      przyklady: [
        {
          title: 'Wyznacznik 4×4 z zerami z Kompendium (str. 10–11)',
          problem:
            'Oblicz wyznacznik: \\[\\det A = \\begin{vmatrix} 2 & 1 & 0 & 3 \\\\ 0 & 0 & 4 & 0 \\\\ 1 & 3 & 2 & 1 \\\\ 0 & 2 & 5 & 1 \\end{vmatrix}\\]',
          steps: [
            'Wybieramy 2. wiersz, bo ma aż trzy zera i tylko jedną niezerową liczbę $4$ na pozycji $(2, 3)$.',
            'Znak z szachownicy dla $(2, 3)$ to $(-1)^{2+3} = (-1)^5 = -1$. Wykreślamy 2. wiersz i 3. kolumnę: \\[\\det A = (-1) \\cdot 4 \\cdot \\begin{vmatrix} 2 & 1 & 3 \\\\ 1 & 3 & 1 \\\\ 0 & 2 & 1 \\end{vmatrix}\\]',
            'Liczymy wyznacznik $3 \\times 3$ regułą Sarrusa: plusy $= 2\\cdot 3\\cdot 1 + 1\\cdot 1\\cdot 0 + 3\\cdot 1\\cdot 2 = 6 + 0 + 6 = 12$; minusy $= 0\\cdot 3\\cdot 3 + 2\\cdot 1\\cdot 2 + 1\\cdot 1\\cdot 1 = 0 + 4 + 1 = 5$. Różnica: $12 - 5 = 7$.',
            'Mnożymy przez $-4$: $\\det A = -4 \\cdot 7 = -28$.',
          ],
        },
      ],
      kiedyStosujemy: [
        'Gdy zadanie mówi „Oblicz wyznacznik”, „Które z macierzy są osobliwe?” (sprawdzasz, czy $\\det A = 0$) lub „Rozwiąż równanie/nierówność z wyznacznikiem”.',
        'Gdy w zadaniu masz potęgi, odwrotności i stałe wewnątrz $\\det(\\dots)$ (np. zad. 103) — NIE znasz nawet elementów macierzy, używasz samych złotych własności wyznaczników!',
      ],
      coZapamietac: [
        'Macierz jest **osobliwa** $\\iff \\det A = 0$. Macierz jest **nieosobliwa** $\\iff \\det A \\neq 0$.',
        'W macierzy trójkątnej (same zera pod lub nad przekątną) wyznacznik = iloczyn liczb na głównej przekątnej.',
        'Darmowe zero: cały wiersz/kolumna zer, albo dwa identyczne/proporcjonalne wiersze lub kolumny od razu dają $\\det A = 0$!',
      ],
      protipy: [
        'Gdy w macierzy $4 \\times 4$ brakuje zer, znajdź jedynkę (np. w 1. kolumnie) i wyzeruj wszystkie pozostałe liczby w tej kolumnie operacjami $W_i \\leftarrow W_i - k W_1$. To NIE zmienia wyznacznika, a potem robisz tylko jeden jedyny minor $3 \\times 3$!',
        'Zamiana dwóch wierszy (lub kolumn) miejscami **zmienia znak wyznacznika** na przeciwny — pamiętaj o minusie przed wyznacznikiem, jeśli je zamieniasz.',
      ],
      najczestszeBledy: [
        'Stosowanie reguły Sarrusa do macierzy $4 \\times 4$ — to ZAWSZE daje zły wynik (Sarrus działa tylko na $3 \\times 3$)!',
        'Wyciąganie stałej $k$ przed wyznacznik bez podniesienia do potęgi $n$: dla macierzy $4 \\times 4$ mamy $\\det(2A) = 2^4 \\det A = 16 \\det A$, a NIE $2 \\det A$!',
        'Zapominanie znaku $(-1)^{i+j}$ z szachownicy w rozwinięciu Laplace’a.',
      ],
    },
    problems: [
      {
        id: 'prob-5-2-1',
        numberLabel: 'Zadanie 33',
        subtopicId: 'sub-5-2',
        subtopicTitle: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
        difficulty: 'latwe',
        statement: 'Oblicz wyznacznik macierzy: \\[\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 36 (PDF str. 14)',
        hint: 'Zastosuj wzór „na krzyż” dla macierzy $2 \\times 2$: $a \\cdot d - b \\cdot c$.',
      },
      {
        id: 'prob-5-2-2',
        numberLabel: 'Zadanie 36',
        subtopicId: 'sub-5-2',
        subtopicTitle: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
        difficulty: 'latwe',
        statement: 'Oblicz wyznacznik macierzy: \\[\\begin{bmatrix} 1 & \\log_2 3 \\\\ \\log_3 2 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 36 (PDF str. 14)',
        hint: 'Policz na krzyż: $1 \\cdot 1 - \\log_2 3 \\cdot \\log_3 2$. Pamiętaj ze wzoru na zamianę podstawy logarytmu, że $\\log_3 2 = \\frac{1}{\\log_2 3}$!',
      },
      {
        id: 'prob-5-2-3',
        numberLabel: 'Zadanie 43',
        subtopicId: 'sub-5-2',
        subtopicTitle: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
        difficulty: 'latwe',
        statement: 'Oblicz wyznacznik macierzy: \\[\\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 3 & 6 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 37 (PDF str. 15)',
        hint: 'Możesz użyć reguły Sarrusa (dopisz po prawej dwie pierwsze kolumny) albo odjąć 1. wiersz od 2. i 3. wiersza, żeby zrobić dwa zera w 1. kolumnie.',
        solution: {
          krok1CoMowiZadanie:
            'Mamy obliczyć jedną liczbę — wyznacznik podanej macierzy kwadratowej wymiaru $3 \\times 3$.',
          krok2CoWiemy: [
            'Macierz ma wymiar $3 \\times 3$: $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 3 & 6 \\end{bmatrix}$.',
            'Dla macierzy $3 \\times 3$ możemy zastosować bezpośrednio regułę Sarrusa.',
          ],
          krok3CoObliczyc:
            'Szukamy wartości wyznacznika $\\det A = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 3 & 6 \\end{vmatrix}$.',
          krok4JakZaczynamy:
            'Zapisujemy wyznacznik w pionowych kreskach, dopisujemy po prawej dwie pierwsze kolumny i liczymy najpierw sumę trzech przekątnych w dół (plusy), potem trzech przekątnych w górę (minusy).',
          krok5Rozwiazanie: [
            {
              stepNumber: 1,
              title: 'Dopisanie dwóch pierwszych kolumn (układ Sarrusa)',
              whatAndWhy:
                'Przepisujemy kolumnę 1 i kolumnę 2 po prawej stronie wyznacznika, żeby każda przekątna miała dokładnie po 3 liczby.',
              mathLatex:
                '\\begin{array}{ccc|cc} 1 & 1 & 1 & 1 & 1 \\\\ 1 & 2 & 3 & 1 & 2 \\\\ 1 & 3 & 6 & 1 & 3 \\end{array}',
              resultSummary: 'Widzimy wyraźnie wszystkie 6 przekątnych.',
            },
            {
              stepNumber: 2,
              title: 'Obliczenie przekątnych idących w prawo-dół (ze znakiem +)',
              whatAndWhy:
                'Mnożymy trzy przekątne biegnące z lewego górnego rogu w prawy dolny: $(1, 2, 6)$, $(1, 3, 1)$ oraz $(1, 1, 3)$, i dodajemy te iloczyny.',
              mathLatex:
                'S_+ = (1 \\cdot 2 \\cdot 6) + (1 \\cdot 3 \\cdot 1) + (1 \\cdot 1 \\cdot 3) = 12 + 3 + 3 = 18',
              resultSummary: 'Suma przekątnych „na plus” wynosi $18$.',
            },
            {
              stepNumber: 3,
              title: 'Obliczenie przekątnych idących w prawo-górę (ze znakiem −)',
              whatAndWhy:
                'Mnożymy trzy przekątne biegnące z lewego dolnego rogu w prawy górny: $(1, 2, 1)$, $(3, 3, 1)$ oraz $(6, 1, 1)$, i dodajemy je.',
              mathLatex:
                'S_- = (1 \\cdot 2 \\cdot 1) + (3 \\cdot 3 \\cdot 1) + (6 \\cdot 1 \\cdot 1) = 2 + 9 + 6 = 17',
              resultSummary: 'Suma przekątnych „na minus” wynosi $17$.',
            },
            {
              stepNumber: 4,
              title: 'Odjęcie sumy minusów od sumy plusów',
              whatAndWhy: 'Wyznacznik to różnica $S_+ - S_-$.',
              mathLatex:
                '\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 3 & 6 \\end{vmatrix} = 18 - 17 = 1',
              resultSummary: 'Wyznacznik wynosi dokładnie $1$.',
            },
          ],
          krok6OdpowiedzKoncowa:
            '\\[\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 3 & 6 \\end{vmatrix} = 1\\]',
          krok7PoChlopsku:
            'Dopisaliśmy dwie pierwsze kolumny obok wyznacznika, pomnożyliśmy 3 skośne linie w dół ($18$), potem 3 skośne linie w górę ($17$) i odjęliśmy drugie od pierwszych: $18 - 17 = 1$.',
          krok8Protip:
            'Możesz zawsze zrobić szybki test metodą zerowania: odejmując 1. wiersz od 2. i 3., dostaniesz $\\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & 1 & 2 \\\\ 0 & 2 & 5 \\end{vmatrix} = 1 \\cdot (1\\cdot 5 - 2\\cdot 2) = 5 - 4 = 1$ — wynik ten sam!',
        },
      },
      {
        id: 'prob-5-2-4',
        numberLabel: 'Zadanie 45',
        subtopicId: 'sub-5-2',
        subtopicTitle: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
        difficulty: 'latwe',
        statement: 'Oblicz wyznacznik macierzy: \\[\\begin{bmatrix} 7 & 2 & -1 \\\\ 0 & 3 & 5 \\\\ 7 & -1 & -6 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 37 (PDF str. 15)',
        hint: 'Zauważ, że w pierwszej kolumnie są dwie siódemki i zero! Odejmij 1. wiersz od 3. wiersza ($W_3 \\leftarrow W_3 - W_1$), a dostaniesz w 1. kolumnie aż dwa zera — policzysz to bez Sarrusa w jednym kroku!',
      },
      {
        id: 'prob-5-2-5',
        numberLabel: 'Zadanie 49',
        subtopicId: 'sub-5-2',
        subtopicTitle: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
        difficulty: 'srednie',
        statement:
          'Oblicz wyznacznik macierzy, stosując rozwinięcie Laplace’a: \\[\\begin{bmatrix} 1 & 3 & 1 & 2 \\\\ 0 & 1 & 2 & -1 \\\\ 1 & 2 & -1 & 0 \\\\ 1 & -1 & 0 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 37 (PDF str. 15)',
        hint: 'Zanim zrobisz Laplace’a, wyzeruj pierwszą kolumnę pod jedynką: $W_3 \\leftarrow W_3 - W_1$ oraz $W_4 \\leftarrow W_4 - W_1$. Zostanie Ci tylko jedna niezerowa liczba w 1. kolumnie!',
        solution: {
          krok1CoMowiZadanie:
            'Mamy obliczyć wyznacznik macierzy kwadratowej wymiaru $4 \\times 4$ za pomocą rozwinięcia Laplace’a (dla $4 \\times 4$ nie wolno używać Sarrusa!).',
          krok2CoWiemy: [
            'Mamy macierz $4 \\times 4$, w której 1. kolumna to $[1,\\; 0,\\; 1,\\; 1]^T$.',
            'Dodanie lub odjęcie jednego wiersza od innego NIE zmienia wartości wyznacznika.',
            'Rozwinięcie Laplace’a względem kolumny, w której jest tylko jedna niezerowa liczba, natychmiast redukuje wyznacznik $4 \\times 4$ do jednego wyznacznika $3 \\times 3$.',
          ],
          krok3CoObliczyc:
            'Szukamy dokładnej wartości liczbowej wyznacznika $\\det A$.',
          krok4JakZaczynamy:
            'Wykorzystamy jedynkę w lewym górnym rogu (wiersz 1, kolumna 1), aby wyzerować pozostałe jedynki w 1. kolumnie (w wierszach 3 i 4). Następnie rozwiniemy wyznacznik według 1. kolumny.',
          krok5Rozwiazanie: [
            {
              stepNumber: 1,
              title: 'Wyzerowanie 1. kolumny operacjami na wierszach',
              whatAndWhy:
                'W wierszu 2 na pierwszej pozycji mamy już $0$. Aby wyzerować jedynki w wierszu 3 i 4, wykonujemy dwie operacje: $W_3 \\leftarrow W_3 - W_1$ oraz $W_4 \\leftarrow W_4 - W_1$. Obliczamy każdy element:\n- Nowy $W_3$: $[1-1,\\; 2-3,\\; -1-1,\\; 0-2] = [0,\\; -1,\\; -2,\\; -2]$.\n- Nowy $W_4$: $[1-1,\\; -1-3,\\; 0-1,\\; 1-2] = [0,\\; -4,\\; -1,\\; -1]$.',
              mathLatex:
                '\\begin{vmatrix} 1 & 3 & 1 & 2 \\\\ 0 & 1 & 2 & -1 \\\\ 1 & 2 & -1 & 0 \\\\ 1 & -1 & 0 & 1 \\end{vmatrix} \\xrightarrow{\\substack{W_3 \\leftarrow W_3 - W_1 \\\\ W_4 \\leftarrow W_4 - W_1}} \\begin{vmatrix} 1 & 3 & 1 & 2 \\\\ 0 & 1 & 2 & -1 \\\\ 0 & -1 & -2 & -2 \\\\ 0 & -4 & -1 & -1 \\end{vmatrix}',
              resultSummary: 'W 1. kolumnie mamy teraz trzy zera i tylko jedną niezerową liczbę $1$ na pozycji $(1,1)$.',
            },
            {
              stepNumber: 2,
              title: 'Rozwinięcie Laplace’a względem 1. kolumny',
              whatAndWhy:
                'W 1. kolumnie jedyny niezerowy element to $a_{11} = 1$. Znak z szachownicy dla pozycji $(1,1)$ to $(-1)^{1+1} = +1$. Wykreślamy 1. wiersz i 1. kolumnę, zostawiając minor $3 \\times 3$.',
              mathLatex:
                '\\det A = (-1)^{1+1} \\cdot 1 \\cdot \\begin{vmatrix} 1 & 2 & -1 \\\\ -1 & -2 & -2 \\\\ -4 & -1 & -1 \\end{vmatrix} = \\begin{vmatrix} 1 & 2 & -1 \\\\ -1 & -2 & -2 \\\\ -4 & -1 & -1 \\end{vmatrix}',
              resultSummary: 'Sprowadziliśmy wyznacznik $4 \\times 4$ do jednego wyznacznika $3 \\times 3$.',
            },
            {
              stepNumber: 3,
              title: 'Uproszczenie wyznacznika 3×3 (zerowanie 1. kolumny)',
              whatAndWhy:
                'Możemy policzyć ten wyznacznik $3 \\times 3$ jeszcze prościej, zerując 1. kolumnę: $W_2 \\leftarrow W_2 + W_1$ oraz $W_3 \\leftarrow W_3 + 4W_1$.\n- Nowy $W_2$: $[-1+1,\\; -2+2,\\; -2+(-1)] = [0,\\; 0,\\; -3]$.\n- Nowy $W_3$: $[-4+4,\\; -1+8,\\; -1+(-4)] = [0,\\; 7,\\; -5]$.',
              mathLatex:
                '\\begin{vmatrix} 1 & 2 & -1 \\\\ -1 & -2 & -2 \\\\ -4 & -1 & -1 \\end{vmatrix} \\xrightarrow{\\substack{W_2 \\leftarrow W_2 + W_1 \\\\ W_3 \\leftarrow W_3 + 4W_1}} \\begin{vmatrix} 1 & 2 & -1 \\\\ 0 & 0 & -3 \\\\ 0 & 7 & -5 \\end{vmatrix}',
              resultSummary: 'Ponownie mamy same zera pod jedynką w 1. kolumnie!',
            },
            {
              stepNumber: 4,
              title: 'Rozwinięcie do 2×2 i wynik końcowy',
              whatAndWhy:
                'Rozwijamy względem 1. kolumny: $(-1)^{1+1} \\cdot 1$ razy wyznacznik $2 \\times 2$, który liczymy na krzyż: $0 \\cdot (-5) - (-3) \\cdot 7 = 0 - (-21) = 21$.',
              mathLatex:
                '\\det A = 1 \\cdot \\begin{vmatrix} 0 & -3 \\\\ 7 & -5 \\end{vmatrix} = 0 \\cdot (-5) - (-3) \\cdot 7 = 0 + 21 = 21',
              resultSummary: 'Otrzymaliśmy dokładny wynik $\\det A = 21$.',
            },
          ],
          krok6OdpowiedzKoncowa:
            'Wartość wyznacznika wynosi $\\det A = 21$.',
          krok7PoChlopsku:
            'Zamiast liczyć trzy różne wyznaczniki $3 \\times 3$ (bo w 1. kolumnie były trzy jedynki), najpierw odjęliśmy 1. wiersz od 3. i 4., co za darmo wyprodukowało nam zera. Dzięki temu wystarczyło wykreślić jeden wiersz i jedną kolumnę, a potem jeszcze raz wyzerować kolumnę aż do banalnego $2 \\times 2$.',
          krok8Protip:
            'Ta technika („zrób najpierw zera w jednej kolumnie, dopiero potem Laplace”) zmniejsza ilość pracy w macierzach $4 \\times 4$ aż czterokrotnie i minimalizuje ryzyko pomyłki w rachunkach!',
        },
      },
      {
        id: 'prob-5-2-6',
        numberLabel: 'Zadanie 57',
        subtopicId: 'sub-5-2',
        subtopicTitle: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
        difficulty: 'srednie',
        statement:
          'Rozwiąż równanie: \\[\\det \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 - x & 1 \\\\ 1 & 1 & 2 - x \\end{bmatrix} = 0\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 38 (PDF str. 16)',
        hint: 'Nie mnóż na ślepo Sarrusa! Odejmij 1. wiersz od 2. i 3. wiersza ($W_2 \\leftarrow W_2 - W_1$, $W_3 \\leftarrow W_3 - W_1$) — dostaniesz macierz górnotrójkątną z $1$, $-x$ oraz $1 - x$ na przekątnej!',
      },
      {
        id: 'prob-5-2-7',
        numberLabel: 'Zadanie 67',
        subtopicId: 'sub-5-2',
        subtopicTitle: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
        difficulty: 'srednie',
        statement:
          'Sprawdź, czy podana macierz jest osobliwa: \\[\\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 2 \\\\ 7 & 8 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 39 (PDF str. 17)',
        hint: 'Macierz jest osobliwa dokładnie wtedy, gdy jej wyznacznik wynosi $0$. Policz wyznacznik Sarrusa albo zauważ zależność między wierszami ($2W_2 - W_1 = [7, 8, 1] = W_3$!).',
      },
      {
        id: 'prob-5-2-8',
        numberLabel: 'Zadanie 103',
        subtopicId: 'sub-5-2',
        subtopicTitle: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
        difficulty: 'srednie',
        statement:
          'Oblicz $\\det\\!\\left((2AB^T)^{-1}\\right)$, jeśli $A$ i $B$ są macierzami kwadratowymi czwartego stopnia ($4 \\times 4$) oraz $\\det A = \\frac{1}{2}$, $\\det B = -1$.',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 42 (PDF str. 20)',
        hint: 'Rozpakuj po kolei własności od zewnątrz: najpierw $\\det(M^{-1}) = \\frac{1}{\\det M}$, potem wyciągnij stałą $2$ w potędze $4$ (bo stopień macierzy to $4$!), a na końcu użyj $\\det(AB^T) = \\det A \\cdot \\det B$.',
      },
      {
        id: 'prob-5-2-9',
        numberLabel: 'Zadanie 50',
        subtopicId: 'sub-5-2',
        subtopicTitle: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
        difficulty: 'trudne',
        statement:
          'Oblicz wyznacznik macierzy z parametrem $x$, stosując rozwinięcie Laplace’a: \\[\\begin{bmatrix} 2 & 1 & 1 & 2 \\\\ 3 & x & 2 & 1 \\\\ 2 & 1 & 1 & 1 \\\\ 5 & 2 & 3 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 37 (PDF str. 15)',
        hint: 'Zauważ, że wiersz 1 ($[2, 1, 1, 2]$) i wiersz 3 ($[2, 1, 1, 1]$) są prawie identyczne! Odejmij $W_3$ od $W_1$ ($W_1 \\leftarrow W_1 - W_3$), a w 1. wierszu zostaną aż trzy zera i jedna jedynka: $[0, 0, 0, 1]$!',
      },
      {
        id: 'prob-5-2-10',
        numberLabel: 'Zadanie 72',
        subtopicId: 'sub-5-2',
        subtopicTitle: 'Wyznaczniki macierzy (2×2, Sarrus, rozwinięcie Laplace’a, własności)',
        difficulty: 'trudne',
        statement:
          'Wykaż tożsamość: \\[\\det \\begin{bmatrix} 1 & a & b \\\\ 1 & a + x & b \\\\ 1 & a & b + y \\end{bmatrix} = xy\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 39 (PDF str. 17)',
        hint: 'Odejmij 1. wiersz od 2. i od 3. wiersza ($W_2 \\leftarrow W_2 - W_1$, $W_3 \\leftarrow W_3 - W_1$). Dostaniesz natychmiast macierz trójkątną z $1, x, y$ na głównej przekątnej!',
      },
    ],
  },
  {
    id: 'sub-5-3',
    code: '5.3',
    title: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
    sourceRefs: [
      'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 11–13)',
      'wszystkie_zadania_matematykas.pdf (str. 20–23, zad. 109–140)',
    ],
    theory: {
      oCoChodzi:
        '**Rząd macierzy** ($\\operatorname{rz}(A)$ lub $r(A)$) to po ludzku odpowiedź na pytanie: **„Ile jest w tej tabelce naprawdę nowych, niezależnych od siebie wierszy (informacji)?”**. Jeśli tabelka ma $4$ wiersze, ale dwa z nich powstały przez skopiowanie albo dodanie pierwszych dwóch, to prawdziwa liczba niezależnych wierszy (rząd) wynosi $2$. Ważne: rząd można liczyć dla **KAŻDEJ macierzy — także prostokątnej!**',
      wyjasnienieOdPodstaw: [
        '**Metoda 1 — Schodkowa Gaussa (NAJSZYBSZA I NAJBEZPIECZNIEJSZA)**: za pomocą legalnych operacji elementarnych na wierszach (zamiana dwóch wierszy miejscami, pomnożenie wiersza przez liczbę $\\neq 0$, dodanie wielokrotności jednego wiersza do innego) robisz pod przekątną **schodki z zer**. Gdy każdy kolejny niezerowy wiersz zaczyna się dalej w prawo niż poprzedni, po prostu **liczysz, ile zostało niezerowych wierszy** — ta liczba to dokładnie $\\operatorname{rz}(A)$!',
        '**Metoda 2 — Minorowa**: rząd macierzy to największy możliwy rozmiar kwadratowej „wycinanki” (podmacierzy), której wyznacznik (minor) jest różny od zera.',
        '**Ograniczenie z góry**: rząd macierzy o wymiarze $m \\times n$ nigdy nie może przekroczyć mniejszego z jej wymiarów: $0 \\le \\operatorname{rz}(A) \\le \\min(m, n)$. Rząd wynosi $0$ **wyłącznie** dla macierzy złożonej z samych zer.',
        '**Związek z liczbą liniowo niezależnych wierszy i kolumn (zad. 133–140!)**: liczba liniowo niezależnych wierszy macierzy A JEST RÓWNA liczbie liniowo niezależnych kolumn macierzy A i **obie są równe dokładnie rzędowi $\\operatorname{rz}(A)$**!',
      ],
      wzory: [
        {
          label: 'Podstawowe własności rzędu macierzy',
          latex:
            '0 \\le \\operatorname{rz}(A_{m \\times n}) \\le \\min(m, n), \\qquad \\operatorname{rz}(A^T) = \\operatorname{rz}(A)',
          symbolsExplanation:
            '$m$ — liczba wierszy, $n$ — liczba kolumn. Liczba liniowo niezależnych wierszy jest zawsze równa liczbie liniowo niezależnych kolumn i równa $\\operatorname{rz}(A)$.',
        },
        {
          label: 'Legalne operacje niezmieniające rzędu macierzy',
          latex:
            'W_i \\leftrightarrow W_j, \\qquad W_i \\leftarrow c \\cdot W_i \\; (c \\neq 0), \\qquad W_i \\leftarrow W_i + k \\cdot W_j',
          symbolsExplanation:
            'Przy liczeniu rzędu (w przeciwieństwie do odwracania macierzy!) wolno Ci również skreślać wiersze/kolumny samych zer oraz zamieniać miejscami kolumny.',
        },
      ],
      przyklady: [
        {
          title: 'Wyznaczenie rzędu metodą schodkową Gaussa (Kompendium str. 12)',
          problem:
            'Wyznacz rząd macierzy: \\[A = \\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 4 & -2 & 6 \\\\ 1 & 3 & 0 & 5 \\end{bmatrix}\\]',
          steps: [
            'Zerujemy pierwszą kolumnę pod jedynką z lewego górnego rogu:\n- $W_2 \\leftarrow W_2 - 2W_1$ daje $[0, 0, 0, 0]$ (wiersz 2 był dokładnie podwojonym wierszem 1!).\n- $W_3 \\leftarrow W_3 - W_1$ daje $[0, 1, 1, 2]$.',
            'Przesuwamy wiersz zerowy na sam dół (zamieniamy $W_2$ z $W_3$): \\[\\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 1 & 2 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}\\]',
            'Mamy idealną postać schodkową — zostały **2 niezerowe wiersze**, więc $\\operatorname{rz}(A) = 2$.',
          ],
        },
      ],
      kiedyStosujemy: [
        'Gdy zadanie mówi „Znajdź rząd macierzy” albo „Ile liniowo niezależnych wierszy / kolumn ma macierz?” — w obu przypadkach po prostu liczysz $\\operatorname{rz}(A)$ metodą schodkową!',
        'Gdy w macierzy kwadratowej $3 \\times 3$ lub $4 \\times 4$ jest parametr $x$ i pytanie brzmi „Dla jakiego $x$ rząd jest równy 3 / mniejszy od 4?” — najpierw policz $\\det A$! Dla $\\det A \\neq 0$ rząd jest maksymalny, a dla $\\det A = 0$ podstawiasz znalezione wartości $x$ i liczysz rząd na konkretnych liczbach!',
      ],
      coZapamietac: [
        'Zawsze zaczynaj od rzucenia okiem na wiersze/kolumny samych zer i proporcjonalne wiersze — możesz je od razu skreślić!',
        'Rząd macierzy samych zer to $0$. Jeśli w macierzy jest choć jedna niezerowa liczba, to rząd wynosi co najmniej $1$.',
        'Liczba liniowo niezależnych kolumn = liczba liniowo niezależnych wierszy = $\\operatorname{rz}(A)$.',
      ],
      protipy: [
        'Gdy w macierzy kwadratowej jest parametr $x$ (jak zad. 113, 125, 126), **zawsze najpierw policz wyznacznik**! Od razu oddzielisz 99% liczb (gdzie $\\det \\neq 0$ i rząd jest maksymalny) od 1–2 podejrzanych wartości $x$, które sprawdzasz na koniec.',
        'Przy rzędzie wolno przestawiać także kolumny (np. przenieść kolumnę z jedynką na pierwszą pozycję, żeby uniknąć ułamków!).',
      ],
      najczestszeBledy: [
        'Mnożenie wiersza przez $0$ — to nielegalna operacja, bo niszczy informację i sztucznie zmniejsza rząd!',
        'Pułapka jednego minora: w macierzy $3 \\times 4$ wyzerowanie się JEDNEGO wyznacznika $3 \\times 3$ wcale nie oznacza, że rząd jest mniejszy niż $3$ (musiałyby się wyzerować WSZYSTKIE cztery minory $3 \\times 3$). Dlatego metoda schodkowa jest zawsze bezpieczniejsza!',
      ],
    },
    problems: [
      {
        id: 'prob-5-3-1',
        numberLabel: 'Zadanie 109',
        subtopicId: 'sub-5-3',
        subtopicTitle: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
        difficulty: 'latwe',
        statement: 'Znajdź rząd macierzy: \\[\\begin{bmatrix} 1 & 3 \\\\ 2 & 6 \\\\ -1 & -3 \\\\ 1 & 0 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 42 (PDF str. 20)',
        hint: 'Zauważ, że wiersz 2 i wiersz 3 to wielokrotności wiersza 1 (można je wyzerować!), natomiast wiersz 4 ($[1, 0]$) NIE jest proporcjonalny do $[1, 3]$. Macierz ma wymiar $4 \\times 2$, więc jej rząd wynosi maksymalnie $2$.',
      },
      {
        id: 'prob-5-3-2',
        numberLabel: 'Zadanie 110',
        subtopicId: 'sub-5-3',
        subtopicTitle: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
        difficulty: 'latwe',
        statement: 'Znajdź rząd macierzy: \\[\\begin{bmatrix} 1 & 2 & 0 & 1 & 2 & 0 & 1 & 2 \\\\ -1 & -2 & 0 & 1 & 2 & 0 & -1 & -2 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 42 (PDF str. 20)',
        hint: 'Dodaj 1. wiersz do 2. wiersza ($W_2 \\leftarrow W_2 + W_1$). Czy drugi wiersz wyzeruje się w całości? Zwróć uwagę na 4. i 5. kolumnę!',
      },
      {
        id: 'prob-5-3-3',
        numberLabel: 'Zadanie 111',
        subtopicId: 'sub-5-3',
        subtopicTitle: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
        difficulty: 'latwe',
        statement: 'Znajdź rząd macierzy: \\[\\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & -1 & 0 \\\\ 1 & -3 & -3 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 42 (PDF str. 20)',
        hint: 'Wyzeruj pierwszą kolumnę pod jedynką: $W_2 \\leftarrow W_2 - 2W_1$ oraz $W_3 \\leftarrow W_3 - W_1$. Zobacz, jakie dwa wiersze otrzymasz!',
        solution: {
          krok1CoMowiZadanie:
            'Mamy wyznaczyć rząd podanej macierzy $3 \\times 3$, czyli liczbę jej liniowo niezależnych wierszy.',
          krok2CoWiemy: [
            'Macierz $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & -1 & 0 \\\\ 1 & -3 & -3 \\end{bmatrix}$ ma wymiar $3 \\times 3$, więc jej rząd może wynosić $1$, $2$ albo $3$.',
            'W lewym górnym rogu mamy wygodną jedynkę $a_{11} = 1$, idealną do metody schodkowej Gaussa.',
          ],
          krok3CoObliczyc:
            'Sprowadzimy macierz operacjami elementarnymi na wierszach do postaci schodkowej i policzymy, ile niezerowych wierszy pozostało.',
          krok4JakZaczynamy:
            'Używamy 1. wiersza, aby wyzerować liczby $2$ oraz $1$ stojące pod nim w 1. kolumnie.',
          krok5Rozwiazanie: [
            {
              stepNumber: 1,
              title: 'Wyzerowanie 1. kolumny pod jedynką',
              whatAndWhy:
                'Wykonujemy dwie legalne operacje na wierszach:\n- $W_2 \\leftarrow W_2 - 2W_1$: $[2 - 2\\cdot 1,\\; -1 - 2\\cdot 2,\\; 0 - 2\\cdot 3] = [0,\\; -5,\\; -6]$.\n- $W_3 \\leftarrow W_3 - W_1$: $[1 - 1,\\; -3 - 2,\\; -3 - 3] = [0,\\; -5,\\; -6]$.',
              mathLatex:
                '\\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & -1 & 0 \\\\ 1 & -3 & -3 \\end{bmatrix} \\xrightarrow{\\substack{W_2 \\leftarrow W_2 - 2W_1 \\\\ W_3 \\leftarrow W_3 - W_1}} \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & -5 & -6 \\\\ 0 & -5 & -6 \\end{bmatrix}',
              resultSummary: 'Wiersz 2 i wiersz 3 stały się dokładnie takie same: $[0, -5, -6]$!',
            },
            {
              stepNumber: 2,
              title: 'Wyzerowanie zduplikowanego 3. wiersza',
              whatAndWhy:
                'Odejmujemy 2. wiersz od 3. wiersza ($W_3 \\leftarrow W_3 - W_2$): $[0-0,\\; -5-(-5),\\; -6-(-6)] = [0, 0, 0]$.',
              mathLatex:
                '\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & -5 & -6 \\\\ 0 & -5 & -6 \\end{bmatrix} \\xrightarrow{W_3 \\leftarrow W_3 - W_2} \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & -5 & -6 \\\\ 0 & 0 & 0 \\end{bmatrix}',
              resultSummary: 'Macierz ma już pełną postać schodkową: schodki na pozycjach $(1,1)$ oraz $(2,2)$, a 3. wiersz jest całkowicie zerowy.',
            },
            {
              stepNumber: 3,
              title: 'Odczytanie rzędu z postaci schodkowej',
              whatAndWhy:
                'Liczymy niezerowe wiersze w postaci schodkowej: są dokładnie dwa ($[1, 2, 3]$ oraz $[0, -5, -6]$).',
              mathLatex: '\\operatorname{rz}(A) = 2',
              resultSummary: 'Rząd macierzy wynosi $2$.',
            },
          ],
          krok6OdpowiedzKoncowa:
            'Rząd podanej macierzy wynosi $\\operatorname{rz}(A) = 2$.',
          krok7PoChlopsku:
            'Wiersz 3 okazał się zwykłą różnicą drugiego i pierwszego wiersza ($W_2 - W_1 = [2-1,\\; -1-2,\\; 0-3] = [1, -3, -3] = W_3$), więc nie wnosił żadnej nowej informacji i wyzerował się podczas schodkowania. Zostały tylko $2$ prawdziwe, niezależne wiersze.',
          krok8Protip:
            'Jeśli w trakcie metody Gaussa zobaczysz dwa identyczne lub przeciwne wiersze (jak $[0, -5, -6]$ i $[0, -5, -6]$), od razu wiesz, że jeden z nich się wyzeruje i rząd spadnie o $1$.',
        },
      },
      {
        id: 'prob-5-3-4',
        numberLabel: 'Zadanie 122',
        subtopicId: 'sub-5-3',
        subtopicTitle: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
        difficulty: 'latwe',
        statement: 'Znajdź rząd macierzy: \\[\\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 43 (PDF str. 21)',
        hint: 'To macierz zerowa — ile niezerowych wierszy się w niej znajduje?',
      },
      {
        id: 'prob-5-3-5',
        numberLabel: 'Zadanie 112',
        subtopicId: 'sub-5-3',
        subtopicTitle: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
        difficulty: 'srednie',
        statement: 'Znajdź rząd macierzy: \\[\\begin{bmatrix} 3 & 5 & 5 & 1 \\\\ -1 & 0 & -2 & 2 \\\\ 2 & 1 & 1 & 3 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 42 (PDF str. 20)',
        hint: 'Zamień najpierw wiersz 1 z wierszem 2 (żeby mieć $-1$ w lewym górnym rogu zamiast ułamków z trójki!) i wyzeruj pierwszą kolumnę metodą schodkową.',
      },
      {
        id: 'prob-5-3-6',
        numberLabel: 'Zadanie 114',
        subtopicId: 'sub-5-3',
        subtopicTitle: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
        difficulty: 'srednie',
        statement: 'Znajdź rząd macierzy: \\[\\begin{bmatrix} 1 & 2 & 3 & 4 & 5 \\\\ -5 & -4 & -3 & -2 & -1 \\\\ 0 & 0 & 0 & 0 & 0 \\\\ 1 & 2 & -1 & 0 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 42 (PDF str. 20)',
        hint: 'Wiersz 3 to same zera — od razu go wykreśl! Zostają tylko 3 wiersze, więc rząd to maksymalnie $3$. Wyzeruj 1. kolumnę pod jedynką z $W_1$.',
      },
      {
        id: 'prob-5-3-7',
        numberLabel: 'Zadanie 126',
        subtopicId: 'sub-5-3',
        subtopicTitle: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
        difficulty: 'srednie',
        statement: 'Dla jakiego $x$ rząd macierzy $A$ jest równy $3$: \\[A = \\begin{bmatrix} 1 & 1 & x \\\\ 2 & 3 & 2 \\\\ 3 & 4 & 2 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 43 (PDF str. 21)',
        hint: 'Macierz jest kwadratowa $3 \\times 3$! Jej rząd jest równy $3$ wtedy i tylko wtedy, gdy jej wyznacznik $\\det A \\neq 0$. Policz $\\det A$ i wyklucz jedno konkretne $x$!',
      },
      {
        id: 'prob-5-3-8',
        numberLabel: 'Zadanie 133',
        subtopicId: 'sub-5-3',
        subtopicTitle: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
        difficulty: 'srednie',
        statement: 'Ile liniowo niezależnych wierszy (oraz kolumn) ma macierz: \\[A = \\begin{bmatrix} 1 & 3 & 5 & 1 \\\\ -2 & 0 & -1 & 3 \\\\ -1 & 3 & 4 & 4 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 44 (PDF str. 22)',
        hint: 'Sprawdź sumę 1. i 2. wiersza ($W_1 + W_2$)! Porównaj ją dokładnie z 3. wierszem $W_3$.',
      },
      {
        id: 'prob-5-3-9',
        numberLabel: 'Zadanie 113',
        subtopicId: 'sub-5-3',
        subtopicTitle: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
        difficulty: 'trudne',
        statement: 'Znajdź rząd macierzy (w zależności od parametru $a \\in \\mathbb{R}$): \\[\\begin{bmatrix} a & 1 & 2 \\\\ -1 & a & 0 \\\\ -2 & 0 & a \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 42 (PDF str. 20)',
        hint: 'Policz najpierw wyznacznik $\\det A = a(a^2 + 5)$! Zastanów się, dla jakich $a \\in \\mathbb{R}$ wyznacznik wynosi $0$ (uwaga: $a^2 + 5$ jest zawsze dodatnie dla liczb rzeczywistych!), a potem osobno sprawdź przypadek $a = 0$.',
      },
      {
        id: 'prob-5-3-10',
        numberLabel: 'Zadanie 125',
        subtopicId: 'sub-5-3',
        subtopicTitle: 'Rząd macierzy i liniowa niezależność wierszy/kolumn',
        difficulty: 'trudne',
        statement: 'Dla jakiego $x$ rząd macierzy $A$ jest mniejszy od $4$: \\[A = \\begin{bmatrix} 2 & 1 & 1 & 2 \\\\ 3 & x & 2 & 1 \\\\ 2 & 1 & 1 & 1 \\\\ 5 & 2 & 3 & 2 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 43 (PDF str. 21)',
        hint: 'Macierz $4 \\times 4$ ma rząd mniejszy od $4$ wtedy i tylko wtedy, gdy $\\det A = 0$! Zauważ, że $W_1 - W_3 = [0, 0, 0, 1]$ — to błyskawicznie redukuje wyznacznik do $3 \\times 3$!',
      },
    ],
  },
];
