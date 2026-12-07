import type { Subtopic, Topic } from '../../src/types/math.ts';
import { MATRIX_SUBTOPICS_PART_1 } from './topicsMatricesPart1.ts';

const MATRIX_SUBTOPICS_PART_2: Subtopic[] = [
  {
    id: 'sub-5-4',
    code: '5.4',
    title: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
    sourceRefs: [
      'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 13–14)',
      'wszystkie_zadania_matematykas.pdf (str. 18, zad. 78–86, 89–93)',
    ],
    theory: {
      oCoChodzi:
        'W zwykłych liczbach, gdy masz $5 \\cdot x = 15$, dzielisz przez $5$ (czyli mnożysz przez odwrotność $\\frac{1}{5}$, bo $5 \\cdot \\frac{1}{5} = 1$). **W macierzach NIE MA DZIELENIA!** Zamiast dzielić przez macierz $A$, szukamy **macierzy odwrotnej $A^{-1}$**, która po pomnożeniu przez $A$ daje „macierzową jedynkę”, czyli macierz jednostkową $I$ (same jedynki na przekątnej, reszta zera): $A \\cdot A^{-1} = A^{-1} \\cdot A = I$.',
      wyjasnienieOdPodstaw: [
        '**Warunek absolutny istnienia**: macierz odwrotna $A^{-1}$ istnieje **TYLKO wtedy**, gdy spełnione są oba warunki:\n1) $A$ jest macierzą **kwadratową** ($n \\times n$),\n2) jej wyznacznik jest **różny od zera** ($\\det A \\neq 0$, co jest równoważne temu, że jej rząd jest maksymalny: $\\operatorname{rz}(A) = n$).',
        '**Sposób 1 — Ekspresowy wzór dla $2 \\times 2$**: dla $A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ zamieniasz miejscami elementy na głównej przekątnej ($a \\leftrightarrow d$), na drugiej zmieniasz znaki ($-b, -c$) i dzielisz całość przez $\\det A = ad - bc$.',
        '**Sposób 2 — Metoda dopełnień algebraicznych (idealna dla $3 \\times 3$)**:\n1) Liczysz $\\det A$ i upewniasz się, że $\\det A \\neq 0$.\n2) Dla każdego z $9$ pól $(i, j)$ wyliczasz **dopełnienie algebraiczne** $d_{ij} = (-1)^{i+j} \\cdot M_{ij}$ (wykreślasz wiersz $i$ i kolumnę $j$, liczysz mały wyznacznik $2 \\times 2$ i dajesz znak z szachownicy).\n3) Układasz z nich macierz dopełnień $A^D$.\n4) **TRANSPONUJESZ** macierz dopełnień $(A^D)^T$ (zamieniasz wiersze na kolumny!) i mnożysz przez $\\frac{1}{\\det A}$.',
        '**Sposób 3 — Metoda bezwyznacznikowa Gaussa-Jordana (najlepsza dla $3 \\times 3$ i $4 \\times 4$)**: stawiasz obok siebie macierz $A$ i macierz jednostkową $I$ jako jeden blok $[A \\mid I]$. Wykonujesz operacje **WYŁĄCZNIE na wierszach** obu bloków naraz, aż po lewej powstanie macierz jednostkowa $I$. To, co wtedy pojawi się po prawej, to gotowa macierz odwrotna: $[A \\mid I] \\longrightarrow [I \\mid A^{-1}]$.',
      ],
      wzory: [
        {
          label: 'Ekspresowy wzór na macierz odwrotną 2×2',
          latex:
            'A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\implies A^{-1} = \\frac{1}{a\\cdot d - b\\cdot c} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix} \\qquad (\\det A = ad - bc \\neq 0)',
          symbolsExplanation:
            'Główną przekątną ($a, d$) zamieniamy miejscami, na drugiej przekątnej ($b, c$) zmieniamy znaki na przeciwne, a całość dzielimy przez wyznacznik.',
        },
        {
          label: 'Wzór dopełnień algebraicznych (dla dowolnego n×n)',
          latex:
            'A^{-1} = \\frac{1}{\\det A} \\cdot (A^D)^T, \\qquad d_{ij} = (-1)^{i+j} \\cdot M_{ij}',
          symbolsExplanation:
            '$A^D$ to macierz dopełnień algebraicznych $d_{ij}$, symbol $T$ oznacza **transpozycję** (nigdy o niej nie zapominaj!), a $M_{ij}$ to minor po wykreśleniu wiersza $i$ i kolumny $j$.',
        },
        {
          label: 'Schemat Gaussa-Jordana i test poprawności',
          latex:
            '[A \\mid I] \\xrightarrow{\\text{operacje na wierszach}} [I \\mid A^{-1}], \\qquad \\text{Test: } A \\cdot A^{-1} = I',
          symbolsExplanation:
            'Jeśli po lewej stronie pojawi się wiersz samych zer, oznacza to $\\det A = 0$ i macierz odwrotna nie istnieje.',
        },
      ],
      przyklady: [
        {
          title: 'Odwracanie macierzy 3×3 metodą Gaussa-Jordana (Kompendium str. 14)',
          problem:
            'Wyznacz macierz odwrotną do $A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{bmatrix}$ metodą Gaussa-Jordana.',
          steps: [
            'Sprawdzamy wyznacznik: $\\det A = 1\\cdot(1-0) - 2\\cdot(0-1) + 0 = 3 \\neq 0$ (odwrotna istnieje!).',
            'Dopisujemy $I_3$ po prawej i zerujemy pod przekątną ($W_3 \\leftarrow W_3 - W_1$, potem $W_3 \\leftarrow W_3 + 2W_2$): \\[\\left[\\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 & 1 & 0 \\\\ 1 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right] \\to \\left[\\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & -2 & 1 & -1 & 0 & 1 \\end{array}\\right] \\to \\left[\\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 3 & -1 & 2 & 1 \\end{array}\\right]\\]',
            'Dzielimy $W_3$ przez $3$, a potem zerujemy nad przekątną ($W_2 \\leftarrow W_2 - W_3$ oraz $W_1 \\leftarrow W_1 - 2W_2$): \\[\\left[\\begin{array}{ccc|ccc} 1 & 0 & 0 & \\frac{1}{3} & -\\frac{2}{3} & \\frac{2}{3} \\\\ 0 & 1 & 0 & \\frac{1}{3} & \\frac{1}{3} & -\\frac{1}{3} \\\\ 0 & 0 & 1 & -\\frac{1}{3} & \\frac{2}{3} & \\frac{1}{3} \\end{array}\\right] \\implies A^{-1} = \\frac{1}{3} \\begin{bmatrix} 1 & -2 & 2 \\\\ 1 & 1 & -1 \\\\ -1 & 2 & 1 \\end{bmatrix}\\]',
          ],
        },
      ],
      kiedyStosujemy: [
        'Gdy zadanie mówi „Oblicz macierz odwrotną” lub „Dla jakiego $x$ macierz odwrotna nie istnieje?” (wtedy rozwiązujesz $\\det A = 0$!).',
        'Jako główny etap rozwiązywania równań macierzowych (podtemat 5.5).',
      ],
      coZapamietac: [
        '**Zawsze zaczynaj od policzenia $\\det A$!** Jeśli $\\det A = 0$, piszesz „Macierz odwrotna nie istnieje” i nie marnujesz czasu.',
        'W metodzie dopełnień **MUSISZ transponować** macierz $A^D$!',
        'W metodzie Gaussa-Jordana $[A \\mid I]$ wolno operować **TYLKO na wierszach** — nigdy na kolumnach!',
      ],
      protipy: [
        '**Złoty test poprawności w 15 sekund**: po wyznaczeniu $A^{-1}$ ZAWSZE pomnóż na brudno $A \\cdot A^{-1}$! Jeśli dostaniesz macierz jednostkową $I$, masz **100% gwarancji**, że nie popełniłeś żadnego błędu rachunkowego!',
        'Macierz diagonalna (tylko liczby $x_1, x_2, \\dots, x_n$ na przekątnej, poza nią same zera) ma banalną odwrotność: po prostu odwracasz każdą liczbę na przekątnej na $\\frac{1}{x_i}$!',
      ],
      najczestszeBledy: [
        'Zapomnienie transpozycji $T$ w metodzie dopełnień $A^{-1} = \\frac{1}{\\det A}(A^D)^T$ — to absolutny numer 1 błędów na kolokwiach!',
        'Próba odwracania macierzy prostokątnej (np. $3 \\times 5$ albo $5 \\times 4$ — zad. 93c i 93d!) — dla macierzy niekwadratowej macierz odwrotna NIGDY nie istnieje!',
      ],
    },
    problems: [
      {
        id: 'prob-5-4-1',
        numberLabel: 'Zadanie 78',
        subtopicId: 'sub-5-4',
        subtopicTitle: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
        difficulty: 'latwe',
        statement: 'Oblicz macierz odwrotną macierzy (jeśli istnieje): \\[A = \\begin{bmatrix} 7 \\\\ 5 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 40 (PDF str. 18)',
        hint: 'Zatrzymaj się i sprawdź wymiar tej macierzy! Ma $2$ wiersze i $1$ kolumnę ($2 \\times 1$) — czy jest macierzą kwadratową?',
      },
      {
        id: 'prob-5-4-2',
        numberLabel: 'Zadanie 79',
        subtopicId: 'sub-5-4',
        subtopicTitle: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
        difficulty: 'latwe',
        statement: 'Oblicz macierz odwrotną macierzy: \\[B = \\begin{bmatrix} 3 & 1 \\\\ 0 & 2 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 40 (PDF str. 18)',
        hint: 'Policz $\\det B = 3\\cdot 2 - 1\\cdot 0$ i zastosuj szybki wzór dla macierzy $2 \\times 2$.',
        solution: {
          krok1CoMowiZadanie:
            'Mamy wyznaczyć macierz odwrotną $B^{-1}$ do podanej macierzy kwadratowej wymiaru $2 \\times 2$.',
          krok2CoWiemy: [
            'Macierz $B = \\begin{bmatrix} 3 & 1 \\\\ 0 & 2 \\end{bmatrix}$ jest kwadratowa ($2 \\times 2$), gdzie $a = 3, b = 1, c = 0, d = 2$.',
            'Dla macierzy $2 \\times 2$ istnieje szybki wzór: $B^{-1} = \\frac{1}{ad - bc} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$.',
          ],
          krok3CoObliczyc:
            'Sprawdzimy najpierw, czy $\\det B \\neq 0$, a następnie wyliczymy wszystkie 4 elementy macierzy $B^{-1}$ i zrobimy sprawdzenie $B \\cdot B^{-1} = I$.',
          krok4JakZaczynamy:
            'Zawsze zaczynamy od wyznacznika $\\det B$, żeby mieć pewność, że macierz odwrotna w ogóle istnieje.',
          krok5Rozwiazanie: [
            {
              stepNumber: 1,
              title: 'Obliczenie wyznacznika det B',
              whatAndWhy:
                'Mnożymy elementy na przekątnych na krzyż: $3 \\cdot 2 - 1 \\cdot 0 = 6 - 0 = 6$. Ponieważ $6 \\neq 0$, macierz odwrotna istnieje.',
              mathLatex: '\\det B = \\begin{vmatrix} 3 & 1 \\\\ 0 & 2 \\end{vmatrix} = 3 \\cdot 2 - 1 \\cdot 0 = 6 \\neq 0',
              resultSummary: 'Wiemy, że $B^{-1}$ istnieje, a przed macierzą stanie ułamek $\\frac{1}{6}$.',
            },
            {
              stepNumber: 2,
              title: 'Zastosowanie wzoru na macierz odwrotną 2×2',
              whatAndWhy:
                'Zamieniamy miejscami główną przekątną ($3$ i $2$ zamieniają się na $2$ i $3$), a na drugiej przekątnej zmieniamy znaki ($1 \\to -1$, $0 \\to -0 = 0$). Całość mnożymy przez $\\frac{1}{6}$.',
              mathLatex:
                'B^{-1} = \\frac{1}{6} \\begin{bmatrix} 2 & -1 \\\\ 0 & 3 \\end{bmatrix} = \\begin{bmatrix} \\frac{2}{6} & -\\frac{1}{6} \\\\ \\frac{0}{6} & \\frac{3}{6} \\end{bmatrix} = \\begin{bmatrix} \\frac{1}{3} & -\\frac{1}{6} \\\\ 0 & \\frac{1}{2} \\end{bmatrix}',
              resultSummary: 'Otrzymaliśmy kandydatkę na macierz odwrotną $B^{-1}$.',
            },
            {
              stepNumber: 3,
              title: 'Złoty test sprawdzający: B · B⁻¹ = I',
              whatAndWhy:
                'Mnożymy $B \\cdot B^{-1}$ (wiersz razy kolumna), aby mieć 100% pewności wyniku.',
              mathLatex:
                'B \\cdot B^{-1} = \\begin{bmatrix} 3 & 1 \\\\ 0 & 2 \\end{bmatrix} \\cdot \\begin{bmatrix} \\frac{1}{3} & -\\frac{1}{6} \\\\ 0 & \\frac{1}{2} \\end{bmatrix} = \\begin{bmatrix} 3\\cdot\\frac{1}{3} + 1\\cdot 0 & 3\\cdot(-\\frac{1}{6}) + 1\\cdot\\frac{1}{2} \\\\ 0\\cdot\\frac{1}{3} + 2\\cdot 0 & 0\\cdot(-\\frac{1}{6}) + 2\\cdot\\frac{1}{2} \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I',
              resultSummary: 'Wyszła idealna macierz jednostkowa $I$ — wynik jest w 100% poprawny!',
            },
          ],
          krok6OdpowiedzKoncowa:
            '\\[B^{-1} = \\begin{bmatrix} \\frac{1}{3} & -\\frac{1}{6} \\\\ 0 & \\frac{1}{2} \\end{bmatrix}\\]',
          krok7PoChlopsku:
            'Policzyliśmy wyznacznik ($6$), zamieniliśmy $3$ z $2$, zmieniliśmy znak przy jedynce na $-1$ i podzieliliśmy każde pole przez $6$. Na końcu pomnożyliśmy $B \\cdot B^{-1}$ i wyszła jedynka macierzowa.',
          krok8Protip:
            'Zawsze dla macierzy górnotrójkątnej (z zerem w lewym dolnym rogu) jej odwrotność też ma zero w lewym dolnym rogu, a na przekątnej stoją po prostu odwrotności liczb wyjściowych ($\\frac{1}{3}$ i $\\frac{1}{2}$)!',
        },
      },
      {
        id: 'prob-5-4-3',
        numberLabel: 'Zadanie 80',
        subtopicId: 'sub-5-4',
        subtopicTitle: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
        difficulty: 'latwe',
        statement: 'Oblicz macierz odwrotną macierzy (określ najpierw, dla jakich $a \\in \\mathbb{R}$ istnieje): \\[C = \\begin{bmatrix} 2a & 2 \\\\ 4 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 40 (PDF str. 18)',
        hint: 'Policz $\\det C = 2a - 8$. Macierz odwrotna istnieje tylko wtedy, gdy $2a - 8 \\neq 0$, czyli $a \\neq 4$. Następnie użyj wzoru $2 \\times 2$.',
      },
      {
        id: 'prob-5-4-4',
        numberLabel: 'Zadanie 93',
        subtopicId: 'sub-5-4',
        subtopicTitle: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
        difficulty: 'latwe',
        statement:
          'Co możesz powiedzieć o istnieniu macierzy odwrotnej do macierzy $A$, która jest postaci:\na) $A_{4 \\times 4}$ i $\\operatorname{rz}(A) = 3$;\nb) $A_{4 \\times 4}$ i $\\operatorname{rz}(A) = 4$;\nc) $A_{3 \\times 5}$ i $\\operatorname{rz}(A) = 3$;\nd) $A_{5 \\times 4}$ i $\\operatorname{rz}(A) = 4$.',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 40 (PDF str. 18)',
        hint: 'Sprawdź oba warunki jednocześnie: (1) czy macierz jest kwadratowa ($m = n$)? (2) czy rząd równa się stopniowi macierzy ($\\operatorname{rz}(A) = n$)?',
      },
      {
        id: 'prob-5-4-5',
        numberLabel: 'Zadanie 81',
        subtopicId: 'sub-5-4',
        subtopicTitle: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
        difficulty: 'srednie',
        statement: 'Oblicz macierz odwrotną macierzy: \\[D = \\begin{bmatrix} 2 & 1 & -1 \\\\ 5 & 2 & 4 \\\\ 7 & 3 & 2 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 40 (PDF str. 18)',
        hint: 'Najpierw policz wyznacznik $\\det D$ regułą Sarrusa — czeka Cię miła niespodzianka: wyjdzie $\\det D = 1$, więc w macierzy odwrotnej nie będzie żadnych ułamków!',
        solution: {
          krok1CoMowiZadanie:
            'Mamy obliczyć macierz odwrotną $D^{-1}$ do podanej macierzy kwadratowej wymiaru $3 \\times 3$.',
          krok2CoWiemy: [
            'Mamy macierz $D = \\begin{bmatrix} 2 & 1 & -1 \\\\ 5 & 2 & 4 \\\\ 7 & 3 & 2 \\end{bmatrix}$.',
            'Możemy użyć metody dopełnień algebraicznych: $D^{-1} = \\frac{1}{\\det D} \\cdot (D^D)^T$.',
          ],
          krok3CoObliczyc:
            'Obliczymy wyznacznik $\\det D$, wszystkie $9$ dopełnień algebraicznych $d_{ij}$, przetransponujemy macierz dopełnień i zweryfikujemy wynik mnożeniem $D \\cdot D^{-1} = I$.',
          krok4JakZaczynamy:
            'Liczymy wyznacznik $\\det D$ regułą Sarrusa, żeby sprawdzić czy macierz jest nieosobliwa ($\\det D \\neq 0$).',
          krok5Rozwiazanie: [
            {
              stepNumber: 1,
              title: 'Obliczenie wyznacznika det D regułą Sarrusa',
              whatAndWhy:
                'Mnożymy trzy przekątne w dół (plusy) oraz trzy w górę (minusy):\n- Plusy: $2\\cdot 2\\cdot 2 + 1\\cdot 4\\cdot 7 + (-1)\\cdot 5\\cdot 3 = 8 + 28 - 15 = 21$.\n- Minusy: $7\\cdot 2\\cdot (-1) + 3\\cdot 4\\cdot 2 + 2\\cdot 5\\cdot 1 = -14 + 24 + 10 = 20$.',
              mathLatex:
                '\\det D = \\begin{vmatrix} 2 & 1 & -1 \\\\ 5 & 2 & 4 \\\\ 7 & 3 & 2 \\end{vmatrix} = 21 - 20 = 1 \\neq 0',
              resultSummary: 'Wyznacznik wynosi dokładnie $1$! Odwrotna istnieje i nie będzie żadnych ułamków.',
            },
            {
              stepNumber: 2,
              title: 'Obliczenie dopełnień algebraicznych dla 1. wiersza (d₁₁, d₁₂, d₁₃)',
              whatAndWhy:
                'Pamiętamy o znakach z szachownicy $(+, -, +)$ dla 1. wiersza i wykreślamy odpowiedni wiersz oraz kolumnę:',
              mathLatex:
                '\\begin{aligned} d_{11} &= +\\begin{vmatrix} 2 & 4 \\\\ 3 & 2 \\end{vmatrix} = +(4 - 12) = -8 \\\\ d_{12} &= -\\begin{vmatrix} 5 & 4 \\\\ 7 & 2 \\end{vmatrix} = -(10 - 28) = -(-18) = 18 \\\\ d_{13} &= +\\begin{vmatrix} 5 & 2 \\\\ 7 & 3 \\end{vmatrix} = +(15 - 14) = 1 \\end{aligned}',
              resultSummary: 'Pierwszy wiersz macierzy dopełnień $D^D$ to $[-8,\\; 18,\\; 1]$.',
            },
            {
              stepNumber: 3,
              title: 'Obliczenie dopełnień algebraicznych dla 2. wiersza (d₂₁, d₂₂, d₂₃)',
              whatAndWhy:
                'Znaki z szachownicy dla 2. wiersza to $(-, +, -)$:',
              mathLatex:
                '\\begin{aligned} d_{21} &= -\\begin{vmatrix} 1 & -1 \\\\ 3 & 2 \\end{vmatrix} = -(2 - (-3)) = -5 \\\\ d_{22} &= +\\begin{vmatrix} 2 & -1 \\\\ 7 & 2 \\end{vmatrix} = +(4 - (-7)) = 11 \\\\ d_{23} &= -\\begin{vmatrix} 2 & 1 \\\\ 7 & 3 \\end{vmatrix} = -(6 - 7) = 1 \\end{aligned}',
              resultSummary: 'Drugi wiersz macierzy dopełnień $D^D$ to $[-5,\\; 11,\\; 1]$.',
            },
            {
              stepNumber: 4,
              title: 'Obliczenie dopełnień algebraicznych dla 3. wiersza (d₃₁, d₃₂, d₃₃)',
              whatAndWhy:
                'Znaki z szachownicy dla 3. wiersza to $(+, -, +)$:',
              mathLatex:
                '\\begin{aligned} d_{31} &= +\\begin{vmatrix} 1 & -1 \\\\ 2 & 4 \\end{vmatrix} = +(4 - (-2)) = 6 \\\\ d_{32} &= -\\begin{vmatrix} 2 & -1 \\\\ 5 & 4 \\end{vmatrix} = -(8 - (-5)) = -13 \\\\ d_{33} &= +\\begin{vmatrix} 2 & 1 \\\\ 5 & 2 \\end{vmatrix} = +(4 - 5) = -1 \\end{aligned}',
              resultSummary: 'Trzeci wiersz macierzy dopełnień $D^D$ to $[6,\\; -13,\\; -1]$.',
            },
            {
              stepNumber: 5,
              title: 'Złożenie macierzy dopełnień Dᴰ i jej TRANSPONOWANIE',
              whatAndWhy:
                'Najważniejszy moment — przepisujemy wiersze macierzy dopełnień $D^D$ jako **kolumny** macierzy $(D^D)^T$, a potem dzielimy przez $\\det D = 1$.',
              mathLatex:
                'D^D = \\begin{bmatrix} -8 & 18 & 1 \\\\ -5 & 11 & 1 \\\\ 6 & -13 & -1 \\end{bmatrix} \\implies D^{-1} = \\frac{1}{1} (D^D)^T = \\begin{bmatrix} -8 & -5 & 6 \\\\ 18 & 11 & -13 \\\\ 1 & 1 & -1 \\end{bmatrix}',
              resultSummary: 'Otrzymaliśmy macierz odwrotną $D^{-1}$.',
            },
            {
              stepNumber: 6,
              title: 'Sprawdzenie poprawności: D · D⁻¹ = I₃',
              whatAndWhy:
                'Mnożymy wyjściową macierz $D$ przez $D^{-1}$, żeby upewnić się, że nie było pomyłki w żadnym znaku:',
              mathLatex:
                '\\begin{bmatrix} 2 & 1 & -1 \\\\ 5 & 2 & 4 \\\\ 7 & 3 & 2 \\end{bmatrix} \\begin{bmatrix} -8 & -5 & 6 \\\\ 18 & 11 & -13 \\\\ 1 & 1 & -1 \\end{bmatrix} = \\begin{bmatrix} -16+18-1 & -10+11-1 & 12-13+1 \\\\ -40+36+4 & -25+22+4 & 30-26-4 \\\\ -56+54+2 & -35+33+2 & 42-39-2 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}',
              resultSummary: 'Idealna macierz jednostkowa $I_3$! Wynik w 100% pewny.',
            },
          ],
          krok6OdpowiedzKoncowa:
            '\\[D^{-1} = \\begin{bmatrix} -8 & -5 & 6 \\\\ 18 & 11 & -13 \\\\ 1 & 1 & -1 \\end{bmatrix}\\]',
          krok7PoChlopsku:
            'Sprawdziliśmy wyznacznik (wyszedł $1$), policzyliśmy wszystkie 9 małych wyznaczników $2 \\times 2$ z naprzemiennymi znakami szachownicy, a na końcu obróciliśmy tabelkę (transpozycja). Mnożenie sprawdzające dało same jedynki na przekątnej i zera poza nią.',
          krok8Protip:
            'Zawsze rób test mnożenia choćby pierwszego wiersza $D$ przez wszystkie kolumny $D^{-1}$ — jeśli zapomniałeś transpozycji, wyjdzie Ci to natychmiast!',
        },
      },
      {
        id: 'prob-5-4-6',
        numberLabel: 'Zadanie 83',
        subtopicId: 'sub-5-4',
        subtopicTitle: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
        difficulty: 'srednie',
        statement: 'Oblicz macierz odwrotną macierzy: \\[F = \\begin{bmatrix} 1 & 2 & 1 \\\\ 1 & 4 & 2 \\\\ 1 & 3 & 2 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 40 (PDF str. 18)',
        hint: 'Tu świetnie sprawdzi się metoda Gaussa-Jordana $[F \\mid I_3]$, bo w 1. kolumnie są same jedynki! Zacznij od $W_2 \\leftarrow W_2 - W_1$ oraz $W_3 \\leftarrow W_3 - W_1$.',
      },
      {
        id: 'prob-5-4-7',
        numberLabel: 'Zadanie 89',
        subtopicId: 'sub-5-4',
        subtopicTitle: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
        difficulty: 'srednie',
        statement:
          'Wyznacz macierz odwrotną do macierzy $A$, gdy $x$ jest pewną liczbą rzeczywistą. Dla jakiego $x$ zadanie nie ma rozwiązania? \\[A = \\begin{bmatrix} 1 & x \\\\ -2 & 0 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 40 (PDF str. 18)',
        hint: 'Oblicz $\\det A = 1\\cdot 0 - x\\cdot(-2) = 2x$. Dla jakiego $x$ wyznacznik jest zerem? Dla pozostałych użyj wzoru $2 \\times 2$.',
      },
      {
        id: 'prob-5-4-8',
        numberLabel: 'Zadanie 91',
        subtopicId: 'sub-5-4',
        subtopicTitle: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
        difficulty: 'srednie',
        statement:
          'Wyznacz macierz odwrotną do macierzy $A$, gdy $x$ jest pewną liczbą rzeczywistą. Dla jakiego $x$ zadanie nie ma rozwiązania? \\[A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 0 & 1 & x \\\\ 1 & 0 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 40 (PDF str. 18)',
        hint: 'Policz $\\det A = x$! Wyznacznik zeruje się tylko dla $x = 0$. Dla $x \\neq 0$ użyj metody Gaussa-Jordana lub dopełnień.',
      },
      {
        id: 'prob-5-4-9',
        numberLabel: 'Zadanie 84',
        subtopicId: 'sub-5-4',
        subtopicTitle: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
        difficulty: 'trudne',
        statement:
          'Oblicz macierz odwrotną macierzy $4 \\times 4$: \\[G = \\begin{bmatrix} 2 & 1 & 0 & 0 \\\\ 3 & 2 & 0 & 0 \\\\ 1 & 1 & 3 & 4 \\\\ 2 & -1 & 2 & 3 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 40 (PDF str. 18)',
        hint: 'Zastosuj metodę Gaussa-Jordana $[G \\mid I_4]$ — zauważ, że macierz ma piękny blok zer w prawym górnym rogu! Najpierw wyzeruj lewy górny blok $2 \\times 2$ do $I_2$, a potem wyzeruj liczby pod nim i odwróć prawy dolny blok $2 \\times 2$ (oba bloki mają wyznacznik równy $1$!).',
      },
      {
        id: 'prob-5-4-10',
        numberLabel: 'Zadanie 90',
        subtopicId: 'sub-5-4',
        subtopicTitle: 'Macierz odwrotna (warunek istnienia, wzór 2×2, dopełnienia algebraiczne, Gauss-Jordan)',
        difficulty: 'trudne',
        statement:
          'Wyznacz macierz odwrotną do macierzy $A$, gdy $x$ jest pewną liczbą rzeczywistą. Dla jakiego $x$ zadanie nie ma rozwiązania? \\[A = \\begin{bmatrix} 1 & 2 & 2 \\\\ x & 2 & 0 \\\\ 1 & 0 & 2 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 40 (PDF str. 18)',
        hint: 'Policz $\\det A = 4 - 4x = 4(1 - x)$. Macierz nie ma odwrotnej dla $x = 1$. Dla $x \\neq 1$ policz dopełnienia algebraiczne i pamiętaj o transpozycji!',
      },
    ],
  },
  {
    id: 'sub-5-5',
    code: '5.5',
    title: 'Równania macierzowe',
    note: 'W załączonym zbiorze zadań znajduje się dokładnie 9 zadań z równań macierzowych (zad. 94–102, str. 41). Ujęto wszystkie 9 bez wymyślania dodatkowego zadania.',
    sourceRefs: [
      'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 15–16)',
      'wszystkie_zadania_matematykas.pdf (str. 19, zad. 94–102)',
    ],
    theory: {
      oCoChodzi:
        '**Równanie macierzowe** to zwykłe szukanie niewiadomej $X$, tyle że $X$ jest całą macierzą! Ponieważ **nie wolno dzielić przez macierz** ani przestawiać kolejności mnożenia, pozbywamy się macierzy stojących przy $X$, mnożąc obie strony równania przez ich **macierze odwrotne — zawsze dokładnie z TEJ SAMEJ strony!**',
      wyjasnienieOdPodstaw: [
        '**Złota zasada nr 1 — najpierw działaj TYLKO na literkach!** Nigdy nie wstawiaj od razu wielkich tabelek z liczbami do równania. Najpierw przenieś wszystkie $X$ na lewą stronę, resztę na prawą, wyciągnij $X$ przed (lub za) nawias i wyprowadź czysty wzór na literkach (np. $X = (A - I)^{-1} \\cdot 4B$). Dopiero na końcu podstaw liczby!',
        '**Złota zasada nr 2 — lewa strona to lewa, prawa to prawa**:\n- Gdy masz $A \\cdot X = B$, macierz $A$ stoi po **lewej** stronie $X$, więc mnożysz obie strony z **lewej** przez $A^{-1}$: $X = A^{-1} \\cdot B$.\n- Gdy masz $X \\cdot A = B$, macierz $A$ stoi po **prawej** stronie $X$, więc mnożysz obie strony z **prawej** przez $A^{-1}$: $X = B \\cdot A^{-1}$.',
        '**Złota zasada nr 3 — przy wyciąganiu $X$ wstawiaj macierz jednostkową $I$!** Z równania $A \\cdot X - X = B$ po wyciągnięciu $X$ na prawo dostajesz $(A - I) \\cdot X = B$ — **NIGDY $(A - 1) \\cdot X$**, bo od macierzy nie da się odjąć gołej liczby $1$!',
        '**Złota zasada nr 4 — „reguła skarpetek i butów”**: przy odwracaniu albo transponowaniu iloczynu kolejność macierzy się odwraca: $(A \\cdot B)^{-1} = B^{-1} \\cdot A^{-1}$ oraz $(A \\cdot B)^T = B^T \\cdot A^T$.',
      ],
      wzory: [
        {
          label: '5 gotowych schematów równań macierzowych (z Kompendium str. 15)',
          latex:
            '\\begin{aligned} A \\cdot X = B &\\implies X = A^{-1} \\cdot B \\\\ X \\cdot A = B &\\implies X = B \\cdot A^{-1} \\\\ A \\cdot X \\cdot B = C &\\implies X = A^{-1} \\cdot C \\cdot B^{-1} \\\\ A \\cdot X + k \\cdot X = B &\\implies (A + kI) \\cdot X = B \\implies X = (A + kI)^{-1} \\cdot B \\\\ (A \\cdot X)^T = B &\\implies A \\cdot X = B^T \\implies X = A^{-1} \\cdot B^T \\end{aligned}',
          symbolsExplanation:
            'Warunkiem wykonalności każdego kroku jest istnienie odpowiedniej macierzy odwrotnej ($\\det \\neq 0$). Pamiętaj, że z której strony stoi $X$, z tej samej strony musisz go wyciągnąć z nawiasu!',
        },
        {
          label: 'Reguła skarpetek i butów (transpozycja i odwrotność iloczynu)',
          latex: '(A \\cdot B)^T = B^T \\cdot A^T, \\qquad (A \\cdot B)^{-1} = B^{-1} \\cdot A^{-1}',
          symbolsExplanation:
            'Tak jak zdejmujesz najpierw buty, a potem skarpetki — odwrotność i transpozycja odwracają kolejność czynników.',
        },
      ],
      przyklady: [
        {
          title: 'Rozwiązanie równania A·X + 2X = B (Kompendium str. 15–16)',
          problem:
            'Rozwiąż równanie $A \\cdot X + 2X = B$ dla $A = \\begin{bmatrix} 1 & 1 \\\\ 2 & 0 \\end{bmatrix}$ oraz $B = \\begin{bmatrix} 5 & 1 \\\\ 6 & 2 \\end{bmatrix}$.',
          steps: [
            'Wyciągamy $X$ z prawej strony (wstawiając $2I$ zamiast $2$): $(A + 2I) \\cdot X = B$. Oznaczamy $M = A + 2I$, stąd $X = M^{-1} \\cdot B$.',
            'Liczymy $M = A + 2I = \\begin{bmatrix} 1 & 1 \\\\ 2 & 0 \\end{bmatrix} + \\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix} = \\begin{bmatrix} 3 & 1 \\\\ 2 & 2 \\end{bmatrix}$.',
            'Odwracamy $M$: $\\det M = 3\\cdot 2 - 1\\cdot 2 = 4 \\neq 0$, więc $M^{-1} = \\frac{1}{4} \\begin{bmatrix} 2 & -1 \\\\ -2 & 3 \\end{bmatrix}$.',
            'Mnożymy $X = M^{-1} B$ (ułamek $\\frac{1}{4}$ trzymamy przed macierzą do samego końca!): \\[X = \\frac{1}{4} \\begin{bmatrix} 2 & -1 \\\\ -2 & 3 \\end{bmatrix} \\begin{bmatrix} 5 & 1 \\\\ 6 & 2 \\end{bmatrix} = \\frac{1}{4} \\begin{bmatrix} 4 & 0 \\\\ 8 & 4 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 2 & 1 \\end{bmatrix}\\]',
          ],
        },
      ],
      kiedyStosujemy: [
        'Zawsze, gdy w zadaniu masz równość z niewiadomą macierzą $X$ (np. $AX + BX = X + A$, $3X + XA = B$, $AX = X + 4B$).',
      ],
      coZapamietac: [
        'NIGDY nie pisz $X = \\frac{B}{A}$ — dzielenie przez macierz nie istnieje!',
        'Zawsze wyciągaj $X$ **z tej samej strony**, po której stoi w każdym wyrazie (nie mieszaj $AX + XA$ w jeden nawias!).',
        'Gdy przed $X$ stoi liczba $k$, po wyciągnięciu $X$ przed nawias zostaje $k \\cdot I$ (macierz jednostkowa pomnożona przez $k$).',
      ],
      protipy: [
        '**Trzymaj ułamek $\\frac{1}{\\det M}$ przed macierzą aż do samej końcowej linijki!** Pomnóż najpierw ładne liczby całkowite, a podziel przez wyznacznik dopiero na samym końcu — zaoszczędzisz połowę czasu i unikniesz błędów w ułamkach.',
        'Wstaw wynik $X$ do oryginalnego równania na brudno — jeśli lewa strona równa się prawej, masz 100% punktów!',
      ],
      najczestszeBledy: [
        'Mylenie kolejności mnożenia przy $X \\cdot A = B$ (pisanie $A^{-1} B$ zamiast poprawnego $B \\cdot A^{-1}$).',
        'Pisanie $(A - 1)X$ zamiast $(A - I)X$ — od macierzy nie można odjąć liczby $1$!',
      ],
    },
    problems: [
      {
        id: 'prob-5-5-1',
        numberLabel: 'Zadanie 96',
        subtopicId: 'sub-5-5',
        subtopicTitle: 'Równania macierzowe',
        difficulty: 'latwe',
        statement:
          'Za pomocą macierzy odwrotnej rozwiąż równanie macierzowe $AX - B = A$, gdzie: \\[A = \\begin{bmatrix} 1 & 3 & 5 \\\\ -1 & 0 & -2 \\\\ 1 & 1 & 1 \\end{bmatrix} \\quad \\text{i} \\quad B = \\begin{bmatrix} -3 & 0 & 0 \\\\ 0 & -3 & 0 \\\\ 0 & 0 & -3 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 41 (PDF str. 19)',
        hint: 'Przenieś $B$ na prawą stronę ($AX = A + B$), pomnóż z lewej przez $A^{-1}$: $X = A^{-1}(A + B) = I + A^{-1}B$. Zauważ jeszcze sprytniejszą rzecz: $B = -3I$, więc $X = I - 3A^{-1}$!',
      },
      {
        id: 'prob-5-5-2',
        numberLabel: 'Zadanie 98',
        subtopicId: 'sub-5-5',
        subtopicTitle: 'Równania macierzowe',
        difficulty: 'latwe',
        statement:
          'Za pomocą macierzy odwrotnej rozwiąż równanie macierzowe $A - X \\cdot A = I$, gdzie: \\[A = \\begin{bmatrix} 1 & 0 & 3 \\\\ 2 & -1 & 0 \\\\ -1 & 2 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 41 (PDF str. 19)',
        hint: 'Przenieś $X \\cdot A$ na prawo, a $I$ na lewo: $X \\cdot A = A - I$. Teraz pomnóż obie strony z **prawej** przez $A^{-1}$: $X = (A - I)A^{-1} = I - A^{-1}$! Wystarczy policzyć samo $A^{-1}$!',
      },
      {
        id: 'prob-5-5-3',
        numberLabel: 'Zadanie 100',
        subtopicId: 'sub-5-5',
        subtopicTitle: 'Równania macierzowe',
        difficulty: 'latwe',
        statement:
          'Za pomocą macierzy odwrotnej rozwiąż równanie macierzowe $3X - AX = B$, gdzie: \\[A = \\begin{bmatrix} 3 & -1 & 3 \\\\ -1 & 1 & 1 \\\\ 3 & 1 & 1 \\end{bmatrix} \\quad \\text{i} \\quad B = \\begin{bmatrix} -4 & 1 & 0 \\\\ -2 & 1 & 1 \\\\ 0 & 2 & -3 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 41 (PDF str. 19)',
        hint: 'Wyciągnij $X$ z prawej strony: $(3I - A)X = B$. Policz $M = 3I - A$, odwróć $M$ i pomnóż $X = M^{-1} B$.',
      },
      {
        id: 'prob-5-5-4',
        numberLabel: 'Zadanie 101',
        subtopicId: 'sub-5-5',
        subtopicTitle: 'Równania macierzowe',
        difficulty: 'latwe',
        statement:
          'Za pomocą macierzy odwrotnej rozwiąż równanie macierzowe $AX = X + 4 \\cdot B$, gdzie: \\[A = \\begin{bmatrix} -1 & -1 & 0 \\\\ -1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{bmatrix} \\quad \\text{i} \\quad B = \\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 0 \\\\ -1 & 0 & -1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 41 (PDF str. 19)',
        hint: 'Przenieś $X$ na lewą stronę: $AX - X = 4B \\implies (A - I)X = 4B \\implies X = 4(A - I)^{-1}B$. Wyznacznik $A - I$ wynosi tylko $2$!',
        solution: {
          krok1CoMowiZadanie:
            'Mamy wyznaczyć nieznaną macierz $X$ (wymiaru $3 \\times 3$), która spełnia równanie macierzowe $AX = X + 4B$, korzystając z macierzy odwrotnej.',
          krok2CoWiemy: [
            'Dane są macierze $3 \\times 3$: $A = \\begin{bmatrix} -1 & -1 & 0 \\\\ -1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{bmatrix}$ oraz $B = \\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 0 \\\\ -1 & 0 & -1 \\end{bmatrix}$.',
            'Macierz jednostkowa $3 \\times 3$ to $I = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$.',
          ],
          krok3CoObliczyc:
            'Musimy najpierw wyprowadzić wzór na $X$ na literkach, potem policzyć $M = A - I$, wyznaczyć $M^{-1}$ i obliczyć $X = 4 M^{-1} B$.',
          krok4JakZaczynamy:
            'Przenosimy wszystkie wyrazy z $X$ na lewą stronę równania, wyciągamy $X$ z prawej strony nawiasu (pamiętając o macierzy $I$!) i mnożymy obie strony z lewej przez $(A - I)^{-1}$.',
          krok5Rozwiazanie: [
            {
              stepNumber: 1,
              title: 'Przekształcenie równania na literkach',
              whatAndWhy:
                'Odejmujemy $X$ od obu stron równania: $AX - X = 4B$. Zapisujemy $X$ jako $I \\cdot X$ i wyciągamy $X$ z prawej strony nawiasu. Oznaczamy $M = A - I$. Ponieważ $M$ stoi po lewej stronie $X$, mnożymy obie strony z lewej przez $M^{-1}$.',
              mathLatex:
                '\\begin{aligned} AX &= X + 4B \\\\ AX - I \\cdot X &= 4B \\\\ (A - I) \\cdot X &= 4B \\\\ X &= 4 \\cdot (A - I)^{-1} \\cdot B \\end{aligned}',
              resultSummary: 'Mamy gotowy, czysty wzór na $X$: $X = 4 M^{-1} B$, gdzie $M = A - I$.',
            },
            {
              stepNumber: 2,
              title: 'Obliczenie macierzy pośredniej M = A − I',
              whatAndWhy:
                'Odejmujemy jedynki od elementów na głównej przekątnej macierzy $A$ (pozostałe pola zostają bez zmian).',
              mathLatex:
                'M = A - I = \\begin{bmatrix} -1 & -1 & 0 \\\\ -1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{bmatrix} - \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} = \\begin{bmatrix} -2 & -1 & 0 \\\\ -1 & -1 & 1 \\\\ 0 & 1 & 0 \\end{bmatrix}',
              resultSummary: 'Otrzymaliśmy macierz $M$ (zauważ, jak dużo ma zer!).',
            },
            {
              stepNumber: 3,
              title: 'Obliczenie wyznacznika det M',
              whatAndWhy:
                'Rozwijamy wyznacznik według 3. wiersza, bo ma aż dwa zera i tylko jedną jedynkę na pozycji $(3, 2)$! Znak z szachownicy to $(-1)^{3+2} = -1$.',
              mathLatex:
                '\\det M = \\begin{vmatrix} -2 & -1 & 0 \\\\ -1 & -1 & 1 \\\\ 0 & 1 & 0 \\end{vmatrix} = (-1)^{3+2} \\cdot 1 \\cdot \\begin{vmatrix} -2 & 0 \\\\ -1 & 1 \\end{vmatrix} = (-1) \\cdot (-2 \\cdot 1 - 0) = 2 \\neq 0',
              resultSummary: 'Wyznacznik wynosi $2 \\neq 0$, więc $M^{-1}$ istnieje!',
            },
            {
              stepNumber: 4,
              title: 'Obliczenie macierzy dopełnień Mᴰ i macierzy odwrotnej M⁻¹',
              whatAndWhy:
                'Wyznaczamy wszystkie $9$ dopełnień algebraicznych $d_{ij} = (-1)^{i+j} M_{ij}$:\n$d_{11} = +(0 - 1) = -1$, $d_{12} = -(0 - 0) = 0$, $d_{13} = +(-1 - 0) = -1$;\n$d_{21} = -(0 - 0) = 0$, $d_{22} = +(0 - 0) = 0$, $d_{23} = -(-2 - 0) = 2$;\n$d_{31} = +(-1 - 0) = -1$, $d_{32} = -(-2 - 0) = 2$, $d_{33} = +(2 - 1) = 1$.\nTransponujemy $M^D$ (tu macierz jest akurat symetryczna!) i mnożymy przez $\\frac{1}{\\det M} = \\frac{1}{2}$.',
              mathLatex:
                'M^{-1} = \\frac{1}{2} (M^D)^T = \\frac{1}{2} \\begin{bmatrix} -1 & 0 & -1 \\\\ 0 & 0 & 2 \\\\ -1 & 2 & 1 \\end{bmatrix}',
              resultSummary: 'Mamy gotowe $M^{-1}$ z wygodnym czynnikiem $\\frac{1}{2}$ przed nawiasem.',
            },
            {
              stepNumber: 5,
              title: 'Obliczenie X = 4 · M⁻¹ · B',
              whatAndWhy:
                'Świetny skrót: $4 \\cdot \\frac{1}{2} = 2$, więc ułamki całkowicie znikają! Mnożymy najpierw obie macierze na całkowitych liczbach, a na końcu mnożymy każdy element przez $2$.',
              mathLatex:
                '\\begin{aligned} X &= 4 \\cdot \\frac{1}{2} \\begin{bmatrix} -1 & 0 & -1 \\\\ 0 & 0 & 2 \\\\ -1 & 2 & 1 \\end{bmatrix} \\cdot \\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 0 \\\\ -1 & 0 & -1 \\end{bmatrix} \\\\ &= 2 \\cdot \\begin{bmatrix} -1+0+1 & 0+0+0 & -1+0+1 \\\\ 0+0-2 & 0+0+0 & 0+0-2 \\\\ -1+0-1 & 0+2+0 & -1+0-1 \\end{bmatrix} \\\\ &= 2 \\cdot \\begin{bmatrix} 0 & 0 & 0 \\\\ -2 & 0 & -2 \\\\ -2 & 2 & -2 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 & 0 \\\\ -4 & 0 & -4 \\\\ -4 & 4 & -4 \\end{bmatrix} \\end{aligned}',
              resultSummary: 'Otrzymaliśmy kompletną macierz $X$.',
            },
          ],
          krok6OdpowiedzKoncowa:
            '\\[X = \\begin{bmatrix} 0 & 0 & 0 \\\\ -4 & 0 & -4 \\\\ -4 & 4 & -4 \\end{bmatrix}\\]',
          krok7PoChlopsku:
            'Najpierw uporządkowaliśmy równanie na literkach do $(A - I)X = 4B$, żeby wyznaczyć $X = 4(A - I)^{-1}B$. Odjęliśmy jedynki na przekątnej $A$, odwróciliśmy prostą macierz $M$ z wieloma zerami, skróciliśmy $4 \\cdot \\frac{1}{2} = 2$ i pomnożyliśmy przez $B$.',
          krok8Protip:
            'Zauważ, jak zostawienie ułamka $\\frac{1}{2}$ przed macierzą $M^{-1}$ pozwoliło skrócić go od razu z czwórką ze wzoru $4B$ — zero ułamków w mnożeniu macierzy!',
        },
      },
      {
        id: 'prob-5-5-5',
        numberLabel: 'Zadanie 94',
        subtopicId: 'sub-5-5',
        subtopicTitle: 'Równania macierzowe',
        difficulty: 'srednie',
        statement:
          'Za pomocą macierzy odwrotnej rozwiąż równanie macierzowe $AX + BX = X + A$, gdzie: \\[A = \\begin{bmatrix} 1 & 0 & 1 \\\\ 2 & 1 & 1 \\\\ 0 & 0 & 3 \\end{bmatrix} \\quad \\text{i} \\quad B = \\begin{bmatrix} 2 & -1 & 1 \\\\ -1 & 0 & 0 \\\\ -2 & 1 & 0 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 41 (PDF str. 19)',
        hint: 'Przenieś $X$ na lewo i wyciągnij go z prawej strony: $(A + B - I)X = A \\implies X = (A + B - I)^{-1} A$. Najpierw policz macierz $M = A + B - I$!',
      },
      {
        id: 'prob-5-5-6',
        numberLabel: 'Zadanie 95',
        subtopicId: 'sub-5-5',
        subtopicTitle: 'Równania macierzowe',
        difficulty: 'srednie',
        statement:
          'Za pomocą macierzy odwrotnej rozwiąż równanie macierzowe $AX = BX - 2I$, gdzie: \\[A = \\begin{bmatrix} 3 & 1 & -1 \\\\ -2 & 2 & 2 \\\\ -1 & 2 & 3 \\end{bmatrix} \\quad \\text{i} \\quad B = \\begin{bmatrix} 1 & 2 & -3 \\\\ -3 & 2 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 41 (PDF str. 19)',
        hint: 'Przenieś $BX$ na lewo: $(A - B)X = -2I \\implies X = -2(A - B)^{-1}$! Nie musisz nawet mnożyć przez żadną drugą macierz na końcu!',
      },
      {
        id: 'prob-5-5-7',
        numberLabel: 'Zadanie 97',
        subtopicId: 'sub-5-5',
        subtopicTitle: 'Równania macierzowe',
        difficulty: 'srednie',
        statement:
          'Za pomocą macierzy odwrotnej rozwiąż równanie macierzowe $3 \\cdot X + X \\cdot A = B$, gdzie: \\[A = \\begin{bmatrix} -2 & 3 & 5 \\\\ -1 & -3 & -2 \\\\ 1 & 1 & -2 \\end{bmatrix} \\quad \\text{i} \\quad B = \\begin{bmatrix} 1 & 2 & -1 \\\\ 1 & 2 & -1 \\\\ 1 & 2 & -1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 41 (PDF str. 19)',
        hint: 'UWAGA NA STRONĘ! Tutaj $X$ stoi po **LEWEJ** stronie macierzy $A$! Wyciągasz $X$ z **lewej**: $X \\cdot (3I + A) = B \\implies X = B \\cdot (3I + A)^{-1}$!',
      },
      {
        id: 'prob-5-5-8',
        numberLabel: 'Zadanie 99',
        subtopicId: 'sub-5-5',
        subtopicTitle: 'Równania macierzowe',
        difficulty: 'srednie',
        statement:
          'Za pomocą macierzy odwrotnej rozwiąż równanie macierzowe $2X = -3AX - B$, gdzie: \\[A = \\begin{bmatrix} -\\frac{1}{3} & 1 & \\frac{5}{3} \\\\ \\frac{1}{3} & -\\frac{2}{3} & -\\frac{2}{3} \\\\ \\frac{1}{3} & \\frac{1}{3} & -\\frac{1}{3} \\end{bmatrix} \\quad \\text{i} \\quad B = \\begin{bmatrix} -1 & -1 & -1 \\\\ -2 & -2 & -2 \\\\ 1 & 1 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 41 (PDF str. 19)',
        hint: 'Przenieś $-3AX$ na lewo: $(2I + 3A)X = -B$. Zauważ, że pomnożenie macierzy $A$ przez $3$ natychmiast kasuje wszystkie trójki z mianowników!',
      },
      {
        id: 'prob-5-5-9',
        numberLabel: 'Zadanie 102',
        subtopicId: 'sub-5-5',
        subtopicTitle: 'Równania macierzowe',
        difficulty: 'trudne',
        statement:
          '$A$ i $X$ są macierzami kwadratowymi tego samego stopnia (nieosobliwymi). Rozwiąż równanie macierzowe ze względu na $X$:\na) $(X^T \\cdot X)^{-1} \\cdot X^T = A$;\nb) $X^T(X \\cdot X^T)^{-1} + X(X^T \\cdot X)^{-1} - (X^T \\cdot X)^{-1} X^T = A$.',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 41 (PDF str. 19)',
        hint: 'Zastosuj regułę skarpetek i butów $(P \\cdot Q)^{-1} = Q^{-1} \\cdot P^{-1}$ dla macierzy kwadratowych! W podpunkcie (a): $(X^T X)^{-1} X^T = X^{-1} (X^T)^{-1} X^T = X^{-1} \\cdot I = X^{-1}$!',
      },
    ],
  },
  {
    id: 'sub-5-6',
    code: '5.6',
    title: 'Wartości własne i wektory własne macierzy',
    note: 'Uwaga z pliku wszystkie_zadania_matematykas.pdf (str. 25): ten temat NIE obowiązuje na Kolokwium 1, ale znajduje się w zbiorze zadań (zad. 141–148, 151–154) — dodany dla pełnej kompletności Twoich materiałów.',
    sourceRefs: ['wszystkie_zadania_matematykas.pdf (str. 23–25, zad. 141–148, 151–154)'],
    theory: {
      oCoChodzi:
        'Gdy mnożysz macierz $A$ przez dowolny wektor $v$, ten wektor zazwyczaj się obraca i zmienia długość. **Wektor własny** to taki wyjątkowy niezerowy wektor $v$, który po pomnożeniu przez macierz $A$ **NIE zmienia kierunku**, a jedynie rozciąga się lub skraca o pewną liczbę $\\lambda$ (zwaną **wartością własną**): $A \\cdot v = \\lambda \\cdot v$.',
      wyjasnienieOdPodstaw: [
        '**Krok 1 — Równanie charakterystyczne (szukamy wartości własnych $\\lambda$)**: z definicji $Av = \\lambda v \\iff (A - \\lambda I)v = \\mathbf{0}$. Aby istniał niezerowy wektor $v$, wyznacznik macierzy $A - \\lambda I$ musi być równy zeru: $\\det(A - \\lambda I) = 0$.',
        'W praktyce odejmujesz $\\lambda$ od każdej liczby stojącej na **głównej przekątnej** macierzy $A$, liczysz wyznacznik i dostajesz zwykłe równanie wielomianowe (kwadratowe dla $2 \\times 2$, sześcienne dla $3 \\times 3$). Jego pierwiastki rzeczywiste to szukane **wartości własne $\\lambda_1, \\lambda_2, \\dots$**.',
        '**Krok 2 — Szukanie wektorów własnych dla każdej $\\lambda$**: podstawiasz po kolei każdą znalezioną wartość $\\lambda$ do układu równań jednorodnych $(A - \\lambda I) \\cdot v = \\mathbf{0}$ i wyznaczasz niezerowe rozwiązania $v$ (zazwyczaj zależne od parametru $t \\in \\mathbb{R} \\setminus \\{0\\}$).',
        '**Twierdzenie Cayleya-Hamiltona (zad. 151–154)**: każda macierz kwadratowa jest pierwiastkiem swojego wielomianu charakterystycznego $W(\\lambda) = \\det(A - \\lambda I)$, tzn. po wstawieniu macierzy $A$ w miejsce $\\lambda$ (i $I$ przy wyrazie wolnym) dostajesz macierz zerową $W(A) = \\mathbf{0}$!',
      ],
      wzory: [
        {
          label: 'Definicja i równanie charakterystyczne',
          latex:
            'A \\cdot v = \\lambda \\cdot v \\quad (v \\neq \\mathbf{0}), \\qquad \\det(A - \\lambda I) = 0',
          symbolsExplanation:
            '$\\lambda \\in \\mathbb{R}$ — wartość własna, $v \\neq \\mathbf{0}$ — odpowiadający jej wektor własny, $I$ — macierz jednostkowa tego samego stopnia co $A$.',
        },
      ],
      przyklady: [
        {
          title: 'Wartości własne prostej macierzy 2×2',
          problem: 'Wyznacz wartości własne macierzy $A = \\begin{bmatrix} 1 & 4 \\\\ 1 & 1 \\end{bmatrix}$.',
          steps: [
            'Odejmujemy $\\lambda$ od głównej przekątnej i przyrównujemy wyznacznik do zera: \\[\\det(A - \\lambda I) = \\begin{vmatrix} 1 - \\lambda & 4 \\\\ 1 & 1 - \\lambda \\end{vmatrix} = (1 - \\lambda)^2 - 4 = 0\\]',
            'Rozwiązujemy równanie kwadratowe: $(1 - \\lambda)^2 = 4 \\implies 1 - \\lambda = 2$ lub $1 - \\lambda = -2$.',
            'Otrzymujemy dwie wartości własne: $\\lambda_1 = -1$ oraz $\\lambda_2 = 3$.',
          ],
        },
      ],
      kiedyStosujemy: [
        'Gdy zadanie mówi „Wyznacz wartości własne i wektory własne przekształcenia/macierzy” lub „Sprawdź, że macierz jest pierwiastkiem swojego równania charakterystycznego”.',
      ],
      coZapamietac: [
        'Wektor własny $v$ z definicji **NIE może być wektorem zerowym** ($v \\neq \\mathbf{0}$)!',
        'Dla macierzy trójkątnej (lub diagonalnej) wartości własne stoją gotowe **wprost na głównej przekątnej**!',
      ],
      protipy: [
        'Szybki test poprawności wartości własnych: **suma wszystkich wartości własnych** równa się zawsze sumie elementów na głównej przekątnej (ślad macierzy), a ich **iloczyn** równa się $\\det A$!',
      ],
      najczestszeBledy: [
        'Wstawianie wektora zerowego $v = [0, 0]^T$ jako wektora własnego — wektor zerowy nigdy nie jest wektorem własnym!',
        'Zapominanie, że nad ciałem $\\mathbb{R}$ równanie charakterystyczne z ujemną deltą ($\\Delta < 0$) nie ma rzeczywistych wartości własnych.',
      ],
    },
    problems: [
      {
        id: 'prob-5-6-1',
        numberLabel: 'Zadanie 141',
        subtopicId: 'sub-5-6',
        subtopicTitle: 'Wartości własne i wektory własne macierzy',
        difficulty: 'latwe',
        statement: 'Wyznacz wartości własne i wektory własne przekształcenia liniowego nad ciałem liczb rzeczywistych: \\[A = \\begin{bmatrix} 1 & 4 \\\\ 1 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 44 (PDF str. 23)',
        hint: 'Rozwiąż $(1 - \\lambda)^2 - 4 = 0$, a potem dla każdej z dwóch wartości $\\lambda_1 = -1$ oraz $\\lambda_2 = 3$ rozwiąż układ $(A - \\lambda I)v = \\mathbf{0}$.',
      },
      {
        id: 'prob-5-6-2',
        numberLabel: 'Zadanie 142',
        subtopicId: 'sub-5-6',
        subtopicTitle: 'Wartości własne i wektory własne macierzy',
        difficulty: 'latwe',
        statement: 'Wyznacz wartości własne i wektory własne przekształcenia liniowego nad ciałem liczb rzeczywistych: \\[B = \\begin{bmatrix} 3 & -2 \\\\ 1 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 44 (PDF str. 23)',
        hint: 'Zapisz równanie charakterystyczne $(3 - \\lambda)(1 - \\lambda) - (-2) = 0$ i policz deltę! Sprawdź, czy równanie ma rozwiązania rzeczywiste.',
      },
      {
        id: 'prob-5-6-3',
        numberLabel: 'Zadanie 143',
        subtopicId: 'sub-5-6',
        subtopicTitle: 'Wartości własne i wektory własne macierzy',
        difficulty: 'latwe',
        statement: 'Wyznacz wartości własne i wektory własne przekształcenia liniowego nad ciałem liczb rzeczywistych: \\[C = \\begin{bmatrix} 1 & 5 \\\\ 2 & 4 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 44 (PDF str. 23)',
        hint: 'Równanie charakterystyczne to $(1 - \\lambda)(4 - \\lambda) - 10 = \\lambda^2 - 5\\lambda - 6 = 0$. Rozłóż na $(\\lambda - 6)(\\lambda + 1) = 0$.',
      },
      {
        id: 'prob-5-6-4',
        numberLabel: 'Zadanie 152',
        subtopicId: 'sub-5-6',
        subtopicTitle: 'Wartości własne i wektory własne macierzy',
        difficulty: 'latwe',
        statement: 'Wyznacz wartości własne macierzy i sprawdź, że dana macierz jest pierwiastkiem macierzowym swojego równania charakterystycznego: \\[B = \\begin{bmatrix} 3 & 0 \\\\ 0 & 3 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 45 (PDF str. 24)',
        hint: 'Wielomian charakterystyczny to $(3 - \\lambda)^2 = \\lambda^2 - 6\\lambda + 9$. Sprawdź, że $B^2 - 6B + 9I = \\mathbf{0}$!',
      },
      {
        id: 'prob-5-6-5',
        numberLabel: 'Zadanie 144',
        subtopicId: 'sub-5-6',
        subtopicTitle: 'Wartości własne i wektory własne macierzy',
        difficulty: 'srednie',
        statement: 'Wyznacz wartości własne i wektory własne przekształcenia liniowego nad ciałem liczb rzeczywistych: \\[D = \\begin{bmatrix} 1 & 2 & 0 \\\\ -1 & 1 & 2 \\\\ 0 & 3 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 44 (PDF str. 23)',
        hint: 'Rozwiń wyznacznik $\\det(D - \\lambda I)$ względem 1. wiersza (ma zero!). Łatwo wyciągniesz wspólny czynnik $(1 - \\lambda)$ przed nawias!',
      },
      {
        id: 'prob-5-6-6',
        numberLabel: 'Zadanie 146',
        subtopicId: 'sub-5-6',
        subtopicTitle: 'Wartości własne i wektory własne macierzy',
        difficulty: 'srednie',
        statement: 'Wyznacz wartości własne i wektory własne przekształcenia liniowego nad ciałem liczb rzeczywistych: \\[F = \\begin{bmatrix} 1 & 1 & 0 \\\\ -2 & 1 & 0 \\\\ 0 & 0 & 3 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 44 (PDF str. 23)',
        hint: 'Rozwiń względem 3. wiersza (same zera oprócz $3 - \\lambda$)! Pierwszy czynnik daje $\\lambda = 3$, a drugi czynnik $(1 - \\lambda)^2 + 2$ nie ma pierwiastków rzeczywistych.',
      },
      {
        id: 'prob-5-6-7',
        numberLabel: 'Zadanie 147',
        subtopicId: 'sub-5-6',
        subtopicTitle: 'Wartości własne i wektory własne macierzy',
        difficulty: 'srednie',
        statement: 'Wyznacz wartości własne i wektory własne przekształcenia liniowego nad ciałem liczb rzeczywistych: \\[G = \\begin{bmatrix} 2 & 1 & 0 \\\\ 0 & 1 & 0 \\\\ 1 & 0 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 44 (PDF str. 23)',
        hint: 'Rozwiń $\\det(G - \\lambda I)$ według 3. kolumny — od razu dostaniesz postać iloczynową $(1 - \\lambda)^2(2 - \\lambda) = 0$!',
      },
      {
        id: 'prob-5-6-8',
        numberLabel: 'Zadanie 151',
        subtopicId: 'sub-5-6',
        subtopicTitle: 'Wartości własne i wektory własne macierzy',
        difficulty: 'srednie',
        statement: 'Wyznacz wartości własne macierzy i sprawdź, że dana macierz jest pierwiastkiem macierzowym swojego równania charakterystycznego: \\[A = \\begin{bmatrix} 1 & -2 \\\\ 3 & -5 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 45 (PDF str. 24)',
        hint: 'Policz wielomian charakterystyczny $W(\\lambda) = \\lambda^2 + 4\\lambda + 1$, znajdź jego pierwiastki, a potem policz $A^2 + 4A + I$ i sprawdź, że wyjdzie macierz samych zer!',
      },
      {
        id: 'prob-5-6-9',
        numberLabel: 'Zadanie 145',
        subtopicId: 'sub-5-6',
        subtopicTitle: 'Wartości własne i wektory własne macierzy',
        difficulty: 'trudne',
        statement: 'Wyznacz wartości własne i wektory własne przekształcenia liniowego nad ciałem liczb rzeczywistych: \\[E = \\begin{bmatrix} 0 & 1 & 5 \\\\ 1 & 3 & -2 \\\\ 1 & 4 & 1 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 44 (PDF str. 23)',
        hint: 'Zapisz wielomian charakterystyczny 3. stopnia i poszukaj jego całkowitych pierwiastków wśród dzielników wyrazu wolnego (schemat Hornera).',
      },
      {
        id: 'prob-5-6-10',
        numberLabel: 'Zadanie 154',
        subtopicId: 'sub-5-6',
        subtopicTitle: 'Wartości własne i wektory własne macierzy',
        difficulty: 'trudne',
        statement: 'Wyznacz wartości własne macierzy i sprawdź, że dana macierz jest pierwiastkiem macierzowym swojego równania charakterystycznego: \\[D = \\begin{bmatrix} 3 & 2 & 1 \\\\ -1 & 0 & 1 \\\\ 2 & 3 & 4 \\end{bmatrix}\\]',
        sourceFile: 'wszystkie_zadania_matematykas.pdf',
        sourcePage: 'str. 45 (PDF str. 24)',
        hint: 'Wyznacz wielomian charakterystyczny 3. stopnia $W(\\lambda) = \\det(D - \\lambda I)$, policz $D^2$ oraz $D^3$, a potem wstaw do $W(D)$ i pokaż, że otrzymasz macierz zerową $3 \\times 3$.',
      },
    ],
  },
];

export const TOPIC_MATRICES: Topic = {
  id: 'topic-5-macierze',
  order: 5,
  title: '5. Macierze i wyznaczniki',
  shortDescription:
    'Kompletny dział macierzy: działania algebraiczne, wyznaczniki (2×2, Sarrus, Laplace), rząd macierzy, macierz odwrotna, równania macierzowe oraz wartości własne.',
  subtopics: [...MATRIX_SUBTOPICS_PART_1, ...MATRIX_SUBTOPICS_PART_2],
};
