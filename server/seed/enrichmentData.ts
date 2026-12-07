import type {
  GlossaryTerm,
  Topic,
  WorkedExample,
} from '../../src/types/math.ts';

export const CURRENT_SEED_VERSION = 4;

export const INITIAL_GLOSSARY: GlossaryTerm[] = [
  {
    id: 'gloss-macierz',
    term: 'Macierz',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Prostokątna tabelka liczb zapisana w nawiasach kwadratowych. Zawsze czytamy jej rozmiar w kolejności: najpierw liczba wierszy (poziomo), potem liczba kolumn (pionowo).',
    miniExample:
      'Macierz $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}$ ma $2$ wiersze i $3$ kolumny, więc jej wymiar to $2 \\times 3$.',
  },
  {
    id: 'gloss-macierz-kwadratowa',
    term: 'Macierz kwadratowa',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Macierz, która ma dokładnie tyle samo wierszy co kolumn (np. $2 \\times 2$, $3 \\times 3$, $4 \\times 4$). Tylko dla macierzy kwadratowych można liczyć wyznacznik i macierz odwrotną.',
    miniExample:
      '$\\begin{bmatrix} 2 & -1 \\\\ 0 & 5 \\end{bmatrix}$ to macierz kwadratowa stopnia $2$.',
  },
  {
    id: 'gloss-macierz-jednostkowa',
    term: 'Macierz jednostkowa ($I$)',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Macierz kwadratowa z samymi jedynkami na głównej przekątnej (od lewego górnego rogu do prawego dolnego) i zerami wszędzie poza nią. W mnożeniu macierzy działa dokładnie tak samo jak liczba $1$ w zwykłym mnożeniu: $A \\cdot I = I \\cdot A = A$.',
    miniExample:
      '$I_2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$, $I_3 = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$.',
  },
  {
    id: 'gloss-transpozycja',
    term: 'Transpozycja macierzy ($A^T$)',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Przewrócenie macierzy na bok tak, że pierwszy wiersz staje się pierwszą kolumną, drugi wiersz drugą kolumną itd. Wymiar $m \\times n$ zmienia się na $n \\times m$.',
    miniExample:
      'Jeśli $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}$, to $A^T = \\begin{bmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{bmatrix}$.',
  },
  {
    id: 'gloss-wyznacznik',
    term: 'Wyznacznik ($\\det A$ lub $|A|$)',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Pojedyncza liczba przypisana macierzy kwadratowej. Najważniejsza informacja, jaką daje: jeśli $\\det A \\neq 0$, macierz można odwrócić; jeśli $\\det A = 0$, macierz odwrotna nie istnieje.',
    miniExample:
      '$\\begin{vmatrix} 3 & 2 \\\\ 1 & 4 \\end{vmatrix} = 3 \\cdot 4 - 2 \\cdot 1 = 12 - 2 = 10$.',
  },
  {
    id: 'gloss-minor',
    term: 'Minor ($M_{ij}$)',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Mniejszy wyznacznik, który powstaje po wykreśleniu jednego wiersza ($i$) i jednej kolumny ($j$) z większej macierzy. Używamy go w rozwinięciu Laplace’a oraz przy liczeniu macierzy odwrotnej.',
    miniExample:
      'W macierzy $3 \\times 3$ wykreślenie 1. wiersza i 1. kolumny zostawia prosty minor $2 \\times 2$.',
  },
  {
    id: 'gloss-dopelnienie',
    term: 'Dopełnienie algebraiczne ($D_{ij}$)',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'To po prostu minor $M_{ij}$ z doklejonym znakiem z „szachownicy znaków” $(-1)^{i+j}$. Jeśli suma numeru wiersza i kolumny ($i+j$) jest parzysta — zostawiasz znak bez zmian; jeśli nieparzysta — zmieniasz znak na przeciwny.',
    miniExample:
      'Dla pozycji $(1,2)$ mamy $1+2=3$ (nieparzysta), więc $D_{12} = -M_{12}$.',
  },
  {
    id: 'gloss-macierz-odwrotna',
    term: 'Macierz odwrotna ($A^{-1}$)',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Odpowiednik odwrotności liczby (jak $\\frac{1}{5}$ dla liczby $5$). Pomnożenie macierzy $A$ przez jej odwrotność $A^{-1}$ daje macierz jednostkową $I$. Istnieje tylko dla macierzy kwadratowych o $\\det A \\neq 0$.',
    miniExample:
      '$A \\cdot A^{-1} = I$ oraz $A^{-1} \\cdot A = I$.',
  },
  {
    id: 'gloss-osobliwa',
    term: 'Macierz osobliwa i nieosobliwa',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      '**Osobliwa** znaczy $\\det A = 0$ (nie da się jej odwrócić). **Nieosobliwa** znaczy $\\det A \\neq 0$ (istnieje dla niej macierz odwrotna $A^{-1}$).',
    miniExample:
      'Jeśli w zadaniu napisano „macierz $A$ jest nieosobliwa”, od razu wiesz, że $\\det A \\neq 0$.',
  },
  {
    id: 'gloss-rzad',
    term: 'Rząd macierzy ($\\text{rz}(A)$)',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Liczba naprawdę niezależnych (niepowtarzających się i niewynikających z innych) wierszy w macierzy. Po sprowadzeniu macierzy do postaci schodkowej rząd to po prostu liczba niezerowych wierszy.',
    miniExample:
      'W macierzy $\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ drugi wiersz jest $2$ razy większy od pierwszego, więc ma tylko $1$ niezależny wiersz: $\\text{rz}(A) = 1$.',
  },
  {
    id: 'gloss-operacje-elementarne',
    term: 'Operacje elementarne na wierszach',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Dozwolone przekształcenia tabelki (zamiana wierszy miejscami, mnożenie wiersza przez liczbę $\\neq 0$, dodanie do jednego wiersza wielokrotności innego wiersza), które pomagają wstawiać zera bez zepsucia rzędu ani rozwiązania układu równań.',
    miniExample:
      'Zapis $W_2 \\leftarrow W_2 - 3W_1$ oznacza: od drugiego wiersza odejmujemy trzy razy pierwszy wiersz.',
  },
  {
    id: 'gloss-gauss-jordan',
    term: 'Metoda Gaussa-Jordana',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Sposób znajdowania macierzy odwrotnej bez liczenia dopełnień: stawiasz obok siebie $[A \\mid I]$ i wykonujesz operacje na całych wierszach aż po lewej stronie pojawi się $I$. Wtedy po prawej stoi gotowe $A^{-1}$.',
    miniExample:
      '$[A \\mid I] \\xrightarrow{\\text{operacje na wierszach}} [I \\mid A^{-1}]$.',
  },
  {
    id: 'gloss-rownanie-macierzowe',
    term: 'Równanie macierzowe',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Równanie, w którym niewiadomą $X$ nie jest zwykła liczba, lecz cała macierz (np. $A \\cdot X = B$). Zamiast dzielić przez $A$ (dzielenie macierzy nie istnieje!), mnożymy obie strony z tej samej strony przez $A^{-1}$.',
    miniExample:
      'Z $A \\cdot X = B$ mnożymy obie strony **z lewej** przez $A^{-1}$ i dostajemy $X = A^{-1} \\cdot B$.',
  },
  {
    id: 'gloss-wartosc-wlasna',
    term: 'Wartość własna ($\\lambda$) i wektor własny',
    category: 'Macierze i wyznaczniki',
    simpleExplanation:
      'Wektor własny to niezerowy wektor, który po pomnożeniu przez macierz $A$ nie zmienia kierunku — zostaje jedynie rozciągnięty lub skrócony przez liczbę $\\lambda$ (wartość własną). Szukamy $\\lambda$ z równania $\\det(A - \\lambda I) = 0$.',
    miniExample:
      '$A \\cdot v = \\lambda \\cdot v$, gdzie $\\lambda$ to liczba, a $v \\neq \\vec{0}$.',
  },
  {
    id: 'gloss-kombinacja-liniowa',
    term: 'Kombinacja liniowa wektorów',
    category: 'Wektory',
    simpleExplanation:
      'Dowolna suma wektorów pomnożonych przez zwykłe liczby (współczynniki). To tak, jakbyś mieszał składniki w różnych proporcjach.',
    miniExample:
      '$2\\vec{v}_1 - 3\\vec{v}_2 + 5\\vec{v}_3$ jest kombinacją liniową wektorów $\\vec{v}_1, \\vec{v}_2, \\vec{v}_3$.',
  },
  {
    id: 'gloss-niezaleznosc-liniowa',
    term: 'Liniowa niezależność wektorów',
    category: 'Wektory',
    simpleExplanation:
      'Wektory są liniowo niezależne, gdy żaden z nich nie jest „kopią” ani mieszanką pozostałych. Rachunkowo: z równania $\\alpha_1 v_1 + \\alpha_2 v_2 + \\dots + \\alpha_n v_n = \\vec{0}$ musi wynikać wyłącznie $\\alpha_1 = \\alpha_2 = \\dots = 0$.',
    miniExample:
      'Wektory $(1,0)$ i $(0,1)$ są liniowo niezależne; wektory $(1,2)$ i $(2,4)$ są liniowo zależne, bo drugi to $2 \\cdot$ pierwszy.',
  },
  {
    id: 'gloss-tautologia',
    term: 'Tautologia (prawo logiczne)',
    category: 'Logika matematyczna',
    simpleExplanation:
      'Formuła logiczna, która jest ZAWSZE prawdziwa (daje wynik $1$) niezależnie od tego, jakie wartości prawdy/fałszu ($0$ czy $1$) wstawisz za literki $p, q, r$.',
    miniExample:
      '$p \\lor \\neg p$ („pada albo nie pada”) ma w ostatniej kolumnie tabelki same jedynki, więc jest tautologią.',
  },
  {
    id: 'gloss-implikacja',
    term: 'Implikacja ($p \\Rightarrow q$)',
    category: 'Logika matematyczna',
    simpleExplanation:
      'Zdanie warunkowe „jeśli $p$, to $q$”. Jest fałszywe **tylko w jednym przypadku**: gdy warunek $p$ jest prawdziwy ($1$), a obiecany wniosek $q$ okazuje się fałszywy ($0$).',
    miniExample:
      '$1 \\Rightarrow 0$ daje $0$ (fałsz); w pozostałych trzech przypadkach ($1\\Rightarrow 1$, $0\\Rightarrow 1$, $0\\Rightarrow 0$) daje $1$ (prawdę).',
  },
  {
    id: 'gloss-rownowaznosc',
    term: 'Równoważność logiczna ($p \\Leftrightarrow q$)',
    category: 'Logika matematyczna',
    simpleExplanation:
      'Zdanie „$p$ wtedy i tylko wtedy, gdy $q$”. Jest prawdziwe ($1$) dokładnie wtedy, gdy oba zdania $p$ i $q$ mają taką samą wartość logiczną (oba są prawdziwe albo oba fałszywe).',
    miniExample:
      '$1 \\Leftrightarrow 1$ daje $1$, $0 \\Leftrightarrow 0$ daje $1$, ale $1 \\Leftrightarrow 0$ daje $0$.',
  },
  {
    id: 'gloss-kwantyfikator',
    term: 'Kwantyfikator ($\\forall$ i $\\exists$)',
    category: 'Logika matematyczna',
    simpleExplanation:
      'Symbol określający „dla ilu obiektów” zdanie jest prawdziwe. $\\forall$ (albo $\\bigwedge$) oznacza **„dla każdego”**, a $\\exists$ (albo $\\bigvee$) oznacza **„istnieje co najmniej jeden”**.',
    miniExample:
      '$\\forall_{x \\in \\mathbb{R}}\\; x^2 \\ge 0$ czytamy: „dla każdej liczby rzeczywistej $x$ jej kwadrat jest nieujemny”.',
  },
  {
    id: 'gloss-iloczyn-kartezjanski',
    term: 'Iloczyn kartezjański ($A \\times B$)',
    category: 'Zbiory i relacje',
    simpleExplanation:
      'Zbiór wszystkich możliwych uporządkowanych par $(a, b)$, gdzie pierwszy element pochodzi ze zbioru $A$, a drugi ze zbioru $B$. Kolejność w parze ma znaczenie: $(1,2) \\neq (2,1)$.',
    miniExample:
      'Dla $A = \\{1,2\\}$ i $B = \\{x,y\\}$ mamy $A \\times B = \\{(1,x), (1,y), (2,x), (2,y)\\}$.',
  },
  {
    id: 'gloss-relacja-rownowaznosci',
    term: 'Relacja równoważności',
    category: 'Zbiory i relacje',
    simpleExplanation:
      'Relacja, która zachowuje się jak „bycie w tej samej grupie” — musi spełniać naraz $3$ warunki: **zwrotność** ($xRx$), **symetryczność** ($xRy \\Rightarrow yRx$) oraz **przechodniość** ($xRy \\land yRz \\Rightarrow xRz$).',
    miniExample:
      'Relacja „mieć tę samą resztę z dzielenia przez $3$” jest relacją równoważności.',
  },
  {
    id: 'gloss-klasa-abstrakcji',
    term: 'Klasa abstrakcji ($[a]_R$)',
    category: 'Zbiory i relacje',
    simpleExplanation:
      'Szufladka (zbiór) ze wszystkimi elementami, które są w relacji równoważności z wybranym elementem $a$. Klasy abstrakcji dzielą cały zbiór na rozłączne grupy.',
    miniExample:
      'Dla reszty z dzielenia przez $2$ mamy dwie klasy abstrakcji: liczby parzyste $[0]$ oraz nieparzyste $[1]$.',
  },
  {
    id: 'gloss-cyklometria',
    term: 'Funkcje cyklometryczne ($\\arcsin, \\arccos, \\operatorname{arctg}, \\operatorname{arcctg}$)',
    category: 'Funkcje i cyklometria',
    simpleExplanation:
      'Funkcje odwrotne do trygonometrycznych — działają na odwrót: podajesz im wartość (np. $\\frac{1}{2}$), a one zwracają **kąt w radianach**, dla którego sinus/cosinus/tangens tyle wynosi.',
    miniExample:
      '$\\arcsin\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{6}$, bo $\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$ i $\\frac{\\pi}{6} \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$.',
  },
  {
    id: 'gloss-logarytm',
    term: 'Logarytm ($\\log_a b$)',
    category: 'Funkcje i cyklometria',
    simpleExplanation:
      'Odpowiedź na pytanie: **„do jakiej potęgi muszę podnieść podstawę $a$, żeby otrzymać liczbę $b$?”**. Wymaga założeń: $a > 0$, $a \\neq 1$ oraz $b > 0$.',
    miniExample:
      '$\\log_2 8 = 3$, ponieważ $2^3 = 8$.',
  },
  {
    id: 'gloss-zbior-potegowy',
    term: 'Zbiór potęgowy ($2^A$ lub $\\mathcal{P}(A)$)',
    category: 'Zbiory i relacje',
    simpleExplanation:
      'Zbiór złożony ze **wszystkich możliwych podzbiorów** zbioru $A$, wliczając w to zbiór pusty $\\emptyset$ oraz sam cały zbiór $A$. Jeśli $A$ ma $n$ elementów, to zbiór potęgowy ma $2^n$ elementów.',
    miniExample:
      'Dla $A = \\{1, 2\\}$ mamy $2^A = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1,2\\}\\}$ (łącznie $2^2 = 4$ podzbiory).',
  },
];

export const FORMULA_METADATA: Record<
  string,
  { whenToUse: string; shortExample: string }
> = {
  'Działania na potęgach i pierwiastkach': {
    whenToUse:
      'Gdy w wyrażeniu pojawiają się ułamki z potęgami, ujemne wykładniki lub pierwiastki, które chcesz uprościć przed rozwiązaniem równania.',
    shortExample:
      '$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$ oraz $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^2 = 2^2 = 4$.',
  },
  'Definicja i główne wzory logarytmiczne': {
    whenToUse:
      'Gdy musisz policzyć konkretną wartość logarytmu albo zamienić równanie z logarytmem na zwykłe równanie potęgowe.',
    shortExample:
      '$\\log_3 81 = c \\iff 3^c = 81 = 3^4 \\implies c = 4$.',
  },
  'Działania na logarytmach o tej samej podstawie': {
    whenToUse:
      'Gdy dodajesz lub odejmujesz dwa logarytmy o identycznej podstawie albo widzisz potęgę w środku logarytmu.',
    shortExample:
      '$\\log_2 4 + \\log_2 8 = \\log_2(4 \\cdot 8) = \\log_2 32 = 5$.',
  },
  'Jedynka trygonometryczna i wzory kątów podwojonych': {
    whenToUse:
      'Gdy znasz $\\sin x$, a potrzebujesz $\\cos x$ (albo odwrotnie) oraz gdy upraszczasz wyrażenia z $\\sin(2x)$ lub $\\cos(2x)$.',
    shortExample:
      'Dla $\\sin x = \\frac{3}{5}$ (I ćwiartka): $\\cos x = \\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$.',
  },
  'Wartości dla podstawowych kątów (0°, 30°, 45°, 60°, 90°, 180°)': {
    whenToUse:
      'W niemal każdym zadaniu z cyklometrii i trygonometrii — żeby od razu zamieniać liczby typu $\\frac{\\sqrt{3}}{2}$ na kąt w radianach.',
    shortExample:
      'Widzisz $\\frac{\\sqrt{2}}{2}$ przy sinusie $\\implies$ natychmiast kojarzysz kąt $\\frac{\\pi}{4}$ ($45^\\circ$).',
  },
  'Dziedziny, zbiory wartości i wzory na minusy w środku': {
    whenToUse:
      'Zawsze gdy wyznaczasz dziedzinę funkcji cyklometrycznej (sprawdzasz, co wolno włożyć do środka) lub gdy w środku stoi liczba ujemna.',
    shortExample:
      '$\\arccos\\left(-\\frac{1}{2}\\right) = \\pi - \\arccos\\left(\\frac{1}{2}\\right) = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$.',
  },
  'Znoszenie się funkcji odwrotnych': {
    whenToUse:
      'Gdy funkcja trygonometryczna i cyklometryczna stoją jedna w drugiej (np. $\\arcsin(\\sin x)$) — ale uwaga na przedział kątów!',
    shortExample:
      '$\\sin\\left(\\arcsin\\frac{1}{3}\\right) = \\frac{1}{3}$, bo $\\frac{1}{3} \\in [-1, 1]$.',
  },
  'Tabelka wartości logicznych wszystkich 5 spójników': {
    whenToUse:
      'Gdy sprawdzasz metodą zero-jedynkową, czy zdanie jest tautologią, albo wyznaczasz wartość logiczną złożonego zdania.',
    shortExample:
      'Dla $p=1, q=0$: koniunkcja $p \\land q = 0$, alternatywa $p \\lor q = 1$, implikacja $p \\Rightarrow q = 0$.',
  },
  'Prawa De Morgana i negacja implikacji (najważniejsze na kolokwium!)': {
    whenToUse:
      'Gdy polecenie każe „zbudować zaprzeczenie zdania” albo gdy chcesz zdjąć znak negacji $\\neg$ stojący przed nawiasem.',
    shortExample:
      '$\\neg(p \\Rightarrow q) \\iff p \\land \\neg q$: zaprzeczeniem „jeśli pada, to biorę parasol” jest „pada i nie biorę parasola”.',
  },
  'Oznaczenia kwantyfikatorów (w wykładach i w Twoim zbiorze zadań)': {
    whenToUse:
      'Gdy zapisujesz zdanie w języku logiki symbolicznej albo tłumaczysz napis ze zbioru zadań na normalny polski.',
    shortExample:
      '$\\exists_{x \\in \\mathbb{R}}\\; x^2 = 9$ znaczy: „istnieje liczba rzeczywista, której kwadrat wynosi $9$” (prawda, np. $x=3$).',
  },
  'Prawa negacji kwantyfikatorów': {
    whenToUse:
      'Gdy masz zaprzeczyć zdanie z kwantyfikatorem („każdy…”, „istnieje…”) — zamieniasz kwantyfikator na przeciwny i negujesz warunek w środku.',
    shortExample:
      '$\\neg(\\forall_x\\; x > 0) \\iff \\exists_x\\; x \\le 0$.',
  },
  'Podstawowe działania na zbiorach': {
    whenToUse:
      'Gdy wyznaczasz sumę $A \\cup B$, przekrój $A \\cap B$, różnicę $A \\setminus B$ lub dopełnienie $A\'$ na przedziałach albo zbiorach skończonych.',
    shortExample:
      'Dla $A=\\{1,2,3\\}$ i $B=\\{2,3,4\\}$: $A \\cup B = \\{1,2,3,4\\}$, $A \\cap B = \\{2,3\\}$, $A \\setminus B = \\{1\\}$.',
  },
  'Zbiór potęgowy (zbiór wszystkich podzbiorów)': {
    whenToUse:
      'Gdy zadanie prosi o wypisanie wszystkich podzbiorów zbioru $A$ (np. $2^A$) albo obliczenie ich liczby.',
    shortExample:
      'Dla $A = \\{a, b\\}$ ($n=2$): mamy $2^2 = 4$ podzbiory: $\\emptyset, \\{a\\}, \\{b\\}, \\{a,b\\}$.',
  },
  'Formalne definicje własności relacji R ⊂ X × X': {
    whenToUse:
      'Gdy masz zbadać, czy dana relacja jest zwrotna, symetryczna, antysymetryczna, przechodnia lub czy jest relacją równoważności.',
    shortExample:
      'Relacja $x \\le y$ jest zwrotna ($x \\le x$), antysymetryczna i przechodnia, ale nie jest symetryczna (bo $2 \\le 5$, ale nie $5 \\le 2$).',
  },
  'Klasa abstrakcji elementu a (dla relacji równoważności)': {
    whenToUse:
      'Gdy już pokażesz, że $R$ jest relacją równoważności i zadanie prosi o wyznaczenie klas abstrakcji (szufladek).',
    shortExample:
      'Dla relacji $xRy \\iff 2 \\mid (x-y)$ w $\\mathbb{Z}$: $[0]_R = \\{\\dots,-2,0,2,4,\\dots\\}$ (parzyste).',
  },
  'Definicja kombinacji liniowej i liniowej niezależności': {
    whenToUse:
      'Zawsze gdy sprawdzasz liniową niezależność wektorów (szczególnie gdy liczba wektorów nie równa się wymiarowi przestrzeni).',
    shortExample:
      'Ustawiasz $\\alpha_1(1,0) + \\alpha_2(0,1) = (0,0) \\implies \\alpha_1=0, \\alpha_2=0 \\implies$ wektory są liniowo niezależne.',
  },
  'Szybki test wyznacznikowy (dla n wektorów w ℝⁿ)': {
    whenToUse:
      'Gdy masz dokładnie $2$ wektory w $\\mathbb{R}^2$, $3$ wektory w $\\mathbb{R}^3$ lub $4$ wektory w $\\mathbb{R}^4$ — wpisujesz je w macierz kwadratową i liczysz jeden wyznacznik!',
    shortExample:
      'Dla $(1,2)$ i $(3,5)$: $\\begin{vmatrix} 1 & 2 \\\\ 3 & 5 \\end{vmatrix} = 5 - 6 = -1 \\neq 0 \\implies$ liniowo niezależne.',
  },
  'Warunek wykonalności mnożenia i wymiar wyniku': {
    whenToUse:
      'ZANIM zaczniesz mnożyć dwie macierze albo gdy zadanie pyta „czy iloczyn $AB$ istnieje i jaki ma wymiar?”.',
    shortExample:
      'Macierz $2 \\times 3$ razy macierz $3 \\times 4$: środkowe trójki się zgadzają $\\implies$ wynik ma wymiar $2 \\times 4$.',
  },
  'Przykład mnożenia wiersz razy kolumna': {
    whenToUse:
      'W każdym zadaniu, w którym liczysz iloczyn macierzy $A \\cdot B$, potęgę $A^2 = A \\cdot A$ albo sprawdzasz $A \\cdot A^{-1} = I$.',
    shortExample:
      '$\\begin{bmatrix} 1 & 2 \\\\ 0 & 3 \\end{bmatrix} \\cdot \\begin{bmatrix} 4 \\\\ 5 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot 4 + 2\\cdot 5 \\\\ 0\\cdot 4 + 3\\cdot 5 \\end{bmatrix} = \\begin{bmatrix} 14 \\\\ 15 \\end{bmatrix}$.',
  },
  'Własności transpozycji (reguła skarpetek i butów)': {
    whenToUse:
      'Gdy w wyrażeniu lub równaniu macierzowym pojawia się transpozycja iloczynu $(A \\cdot B)^T$ albo podwójna transpozycja $(A^T)^T$.',
    shortExample:
      '$(A \\cdot B)^T = B^T \\cdot A^T$ — najpierw odwracasz kolejność macierzy, a każdej doklejasz znaczek $T$.',
  },
  'Wyznacznik 2×2 oraz szachownica znaków do Laplace’a': {
    whenToUse:
      'Wzór $ad - bc$ stosujesz przy każdej macierzy $2 \\times 2$; szachownicę znaków przy rozwinięciu Laplace’a dla $3 \\times 3$, $4 \\times 4$ i większych.',
    shortExample:
      '$\\begin{vmatrix} 2 & -1 \\\\ 3 & 4 \\end{vmatrix} = 2\\cdot 4 - (-1)\\cdot 3 = 8 + 3 = 11$.',
  },
  'Złote własności wyznaczników (dla macierzy kwadratowych stopnia n)': {
    whenToUse:
      'W zadaniach typu „oblicz $\\det(2AB^T)$” lub „oblicz $\\det((3A)^{-1})$”, gdy NIE znasz elementów macierzy, a znasz tylko $\\det A$ i $\\det B$.',
    shortExample:
      'Dla macierzy $3 \\times 3$ i $\\det A = 4$: $\\det(2A) = 2^3 \\cdot \\det A = 8 \\cdot 4 = 32$.',
  },
  'Podstawowe własności rzędu macierzy': {
    whenToUse:
      'Żeby szybko oszacować maksymalny możliwy rząd macierzy prostokątnej lub powiązać rząd z wyznacznikiem ($\\det A \\neq 0 \\iff \\text{rz}(A) = n$).',
    shortExample:
      'Macierz wymiaru $3 \\times 5$ może mieć rząd co najwyżej $\\min(3, 5) = 3$.',
  },
  'Legalne operacje niezmieniające rzędu macierzy': {
    whenToUse:
      'Podczas sprowadzania macierzy do postaci schodkowej (metoda Gaussa), żeby wstawić zera pod przekątną i policzyć niezerowe wiersze.',
    shortExample:
      'Wykonując $W_2 \\leftarrow W_2 - 2W_1$ zerujesz pierwszą liczbę w drugim wierszu bez zmiany rzędu macierzy.',
  },
  'Ekspresowy wzór na macierz odwrotną 2×2': {
    whenToUse:
      'ZAWSZE gdy odwracasz macierz $2 \\times 2$ — zajmuje 10 sekund zamiast długich dopełnień czy Gaussa-Jordana!',
    shortExample:
      'Dla $A = \\begin{bmatrix} 2 & 1 \\\\ 5 & 3 \\end{bmatrix}$: $\\det A = 6 - 5 = 1$, więc $A^{-1} = \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}$.',
  },
  'Wzór dopełnień algebraicznych (dla dowolnego n×n)': {
    whenToUse:
      'Gdy odwracasz macierz $3 \\times 3$ i wolisz policzyć 9 krótkich minorów $2 \\times 2$ niż wykonywać operacje na wierszach.',
    shortExample:
      'Obliczasz $\\det A$, budujesz macierz dopełnień $D$, **transponujesz** ją ($D^T$) i dzielisz każdy element przez $\\det A$.',
  },
  'Schemat Gaussa-Jordana i test poprawności': {
    whenToUse:
      'Gdy odwracasz macierz $3 \\times 3$ lub $4 \\times 4$ (zwłaszcza gdy ma już sporo zer) oraz ZAWSZE na końcu jako test $A \\cdot A^{-1} = I$.',
    shortExample:
      'Stawiasz $[A \\mid I]$, zerujesz poza przekątną, a po lewej zostaje $I$ — prawa połowa to dokładne $A^{-1}$.',
  },
  '5 gotowych schematów równań macierzowych (z Kompendium str. 15)': {
    whenToUse:
      'Gdy masz wyznaczyć nieznaną macierz $X$ z równania typu $AX = B$, $XA = B$ lub $AXB = C$.',
    shortExample:
      'Z $X \\cdot A = B$ mnożymy obie strony **z prawej** przez $A^{-1}$: $X \\cdot A \\cdot A^{-1} = B \\cdot A^{-1} \\implies X = B \\cdot A^{-1}$.',
  },
  'Reguła skarpetek i butów (transpozycja i odwrotność iloczynu)': {
    whenToUse:
      'Gdy musisz zdjąć nawias z $(A \\cdot B)^{-1}$ lub $(A \\cdot B)^T$ — zawsze odwracasz kolejność czynników!',
    shortExample:
      '$(A \\cdot B)^{-1} = B^{-1} \\cdot A^{-1}$ (zdejmujesz najpierw but $B$, potem skarpetkę $A$).',
  },
  'Definicja i równanie charakterystyczne': {
    whenToUse:
      'Gdy zadanie prosi o wyznaczenie wartości własnych $\\lambda$ oraz odpowiadających im wektorów własnych macierzy kwadratowej $A$.',
    shortExample:
      'Odejmujesz $\\lambda$ na głównej przekątnej $A$, liczysz wyznacznik $\\det(A - \\lambda I) = 0$ i wyznaczasz pierwiastki $\\lambda$.',
  },
};

/**
 * Educational helper examples (clearly labeled as "Przykład edukacyjny", never confused with
 * user source problems) paired so every subtopic has:
 * - a super-simple beginner starter explaining every sign flip, term move, and formula choice;
 * - a slightly harder applied example explaining how to recognize similar exam tasks;
 * - for all matrix subtopics: explicit initial matrix -> operation -> intermediate matrices ->
 *   element-by-element calculations -> final matrix.
 */
export const SUBTOPIC_EXTRA_EXAMPLES: Record<string, WorkedExample[]> = {
  'sub-0-1': [
    {
      title: 'Prosty start: jak okiełznać ujemną potęgę i prosty logarytm',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Oblicz krok po kroku wartość wyrażenia: \\[W = 3^{-2} + \\log_2 16\\]',
      steps: [
        'Krok 1 (Skąd się bierze wynik dla $3^{-2}$?): Znak **minus w wykładniku** NIE oznacza liczby ujemnej! Oznacza: „odwróć liczbę do góry nogami, czyli wstaw ją do mianownika ułamka z jedynką u góry”. Dlatego ze wzoru $a^{-n} = \\frac{1}{a^n}$ dostajemy: \\[3^{-2} = \\frac{1}{3^2} = \\frac{1}{3 \\cdot 3} = \\frac{1}{9}\\]',
        'Krok 2 (Jak czytać $\\log_2 16$?): Zadajemy sobie proste pytanie: „do jakiej potęgi podnieść podstawę $2$, żeby dostać $16$?”. Liczymy po kolei: $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, **$2^4 = 16$**. Zatem $\\log_2 16 = 4$.',
        'Krok 3 (Dodanie ułamka i liczby całkowitej): Chcemy dodać $\\frac{1}{9} + 4$. Żeby dodać liczbę całkowitą do ułamka o mianowniku $9$, zamieniamy $4$ na ułamek z mianownikiem $9$: $4 = \\frac{4 \\cdot 9}{9} = \\frac{36}{9}$.',
        'Krok 4 (Wynik końcowy): Dodajemy liczniki, a mianownik przepisujemy bez zmian: \\[W = \\frac{1}{9} + \\frac{36}{9} = \\frac{37}{9} = 4\\frac{1}{9}\\]',
      ],
      howToRecognize:
        'Gdy widzisz ujemną potęgę ($a^{-n}$), natychmiast zamieniaj ją na ułamek $\\frac{1}{a^n}$. Gdy widzisz $\\log_a b$, zawsze zadaj sobie w myślach pytanie „$a$ do której potęgi daje $b$?”.',
    },
    {
      title: 'Nieco trudniejszy przykład: równanie z logarytmami i przenoszeniem liczb',
      isEducationalExample: true,
      difficultyLevel: 'rozszerzony',
      problem:
        'Rozwiąż równanie: \\[\\log_3(2x - 1) - 2 = 0\\]',
      steps: [
        'Krok 1 (Dziedzina — obowiązkowy start): W środku logarytmu musi stać liczba **ściśle większa od zera**. Zapisujemy warunek $2x - 1 > 0$. Przenosimy $-1$ na prawą stronę — **dlaczego zmieniamy znak na $+$?** Bo w rzeczywistości dodajemy $+1$ do obu stron równania, żeby „wyzerować” $-1$ po lewej: $2x > 1$. Teraz dzielimy obie strony przez $2$ (bo między $2$ a $x$ stoi mnożenie, a działaniem odwrotnym do mnożenia jest dzielenie): $x > \\frac{1}{2}$.',
        'Krok 2 (Izolujemy logarytm po lewej stronie): W równaniu $\\log_3(2x - 1) - 2 = 0$ przeszkadza nam $-2$. Dodajemy $+2$ do obu stron (czyli przenosimy $-2$ na prawo ze zmianą znaku): \\[\\log_3(2x - 1) = 2\\]',
        'Krok 3 (Zdejmujemy logarytm z definicji): Z definicji $\\log_a b = c \\iff a^c = b$ podstawa $3$ podniesiona do potęgi $2$ musi dać wnętrze $(2x - 1)$: \\[2x - 1 = 3^2 \\implies 2x - 1 = 9\\]',
        'Krok 4 (Rozwiązanie równania liniowego): Dodajemy $+1$ do obu stron, aby zniknęło $-1$ po lewej: $2x = 9 + 1 = 10$. Dzielimy obie strony przez $2$, aby zostało samo $x$: \\[x = \\frac{10}{2} = 5\\]',
        'Krok 5 (Sprawdzenie dziedziny): Czy $5 > \\frac{1}{2}$? Tak! Sprawdzamy w oryginalnym równaniu: $\\log_3(2\\cdot 5 - 1) - 2 = \\log_3 9 - 2 = 2 - 2 = 0$. Zgadza się!',
      ],
      howToRecognize:
        'Gdy niewiadoma $x$ siedzi w środku logarytmu: (1) najpierw dziedzina $> 0$, (2) zostaw sam logarytm po jednej stronie, (3) użyj definicji $a^c = b$, żeby pozbyć się logarytmu.',
    },
  ],
  'sub-1-1': [
    {
      title: 'Prosty start: obliczanie wartości arcsin i arccos od absolutnego zera',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Oblicz wartość wyrażenia: \\[A = \\arcsin\\left(\\frac{1}{2}\\right) + \\arccos\\left(-\\frac{\\sqrt{2}}{2}\\right)\\]',
      steps: [
        'Krok 1 (Jak policzyć $\\arcsin\\left(\\frac{1}{2}\\right)$?): Zadajemy pytanie: „dla jakiego kąta z przedziału $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ sinus wynosi $\\frac{1}{2}$?”. Z tabelki kątów podstawowych wiemy, że $\\sin 30^\\circ = \\frac{1}{2}$, a $30^\\circ = \\frac{\\pi}{6}$. Zatem $\\arcsin\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{6}$.',
        'Krok 2 (Uwaga na minus w $\\arccos$!): Dla **arccos** NIE wolno po prostu wyciągnąć minusa przed funkcję (bo zbiór wartości $\\arccos$ to $[0, \\pi]$, same kąty nieujemne!). Używamy obowiązkowego wzoru $\\arccos(-x) = \\pi - \\arccos(x)$: \\[\\arccos\\left(-\\frac{\\sqrt{2}}{2}\\right) = \\pi - \\arccos\\left(\\frac{\\sqrt{2}}{2}\\right)\\]',
        'Krok 3 (Odczyt kąta dla dodatniego cosinusa): Cosinus wynosi $\\frac{\\sqrt{2}}{2}$ dla $45^\\circ = \\frac{\\pi}{4}$. Zatem odejmujemy ułamki (zamieniamy $\\pi$ na $\\frac{4\\pi}{4}$, żeby mieć ten sam mianownik): \\[\\pi - \\frac{\\pi}{4} = \\frac{4\\pi}{4} - \\frac{\\pi}{4} = \\frac{3\\pi}{4}\\]',
        'Krok 4 (Dodanie obu wyników): Mamy $\\frac{\\pi}{6} + \\frac{3\\pi}{4}$. Wspólny mianownik dla $6$ i $4$ to $12$. Pierwszy ułamek mnożymy u góry i u dołu przez $2$, a drugi przez $3$: \\[A = \\frac{2\\pi}{12} + \\frac{9\\pi}{12} = \\frac{11\\pi}{12}\\]',
      ],
      howToRecognize:
        'Zawsze gdy widzisz minus w środku funkcji cyklometrycznej, zatrzymaj się na sekundę: dla $\\arcsin$ i $\\operatorname{arctg}$ minus wychodzi przed funkcję, a dla $\\arccos$ i $\\operatorname{arcctg}$ piszesz **$\\pi -$ funkcja bez minusa**!',
    },
    {
      title: 'Nieco trudniejszy przykład: wyznaczanie dziedziny funkcji z arcsin',
      isEducationalExample: true,
      difficultyLevel: 'rozszerzony',
      problem:
        'Wyznacz dziedzinę funkcji: \\[f(x) = \\arcsin(2x - 3)\\]',
      steps: [
        'Krok 1 (Dlaczego w ogóle liczymy dziedzinę?): Funkcja $\\arcsin(\\text{coś})$ przyjmuje wyłącznie liczby z przedziału $[-1, 1]$ (bo sinus nigdy nie wychodzi poza $[-1, 1]$). Dlatego wnętrze $2x - 3$ musi siedzieć między $-1$ a $1$: \\[-1 \\le 2x - 3 \\le 1\\]',
        'Krok 2 (Pozbywamy się $-3$ ze środka): Dodajemy $+3$ do **wszystkich trzech części** nierówności jednocześnie, żeby w środku zostało samo $2x$: \\[-1 + 3 \\le 2x - 3 + 3 \\le 1 + 3 \\implies 2 \\le 2x \\le 4\\]',
        'Krok 3 (Pozbywamy się dwójki przy $x$): Dzielimy wszystkie trzy części przez dodatnią liczbę $2$ (ponieważ $2 > 0$, znaki nierówności $\\le$ pozostają bez zmian): \\[\\frac{2}{2} \\le \\frac{2x}{2} \\le \\frac{4}{2} \\implies 1 \\le x \\le 2\\]',
        'Krok 4 (Zapis odpowiedzi): Dziedzina funkcji to przedział domknięty $D_f = [1, 2]$.',
      ],
      howToRecognize:
        'Gdy polecenie pyta o dziedzinę $\\arcsin(\dots)$ lub $\\arccos(\dots)$, ZAWSZE wpisujesz całe wnętrze w podwójną nierówność $-1 \\le \\text{wnętrze} \\le 1$.',
    },
  ],
  'sub-2-1': [
    {
      title: 'Prosty start: sprawdzenie wartości logicznej złożonego zdania krok po kroku',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Wiadomo, że zdanie $p$ jest **prawdziwe** ($1$), a zdanie $q$ jest **fałszywe** ($0$). Oblicz wartość logiczną zdania: \\[(p \\land \\neg q) \\Rightarrow (p \\lor q)\\]',
      steps: [
        'Krok 1 (Wstawiamy $1$ i $0$ zamiast literek): Podstawiamy $p = 1$ oraz $q = 0$: \\[(1 \\land \\neg 0) \\Rightarrow (1 \\lor 0)\\]',
        'Krok 2 (Najpierw liczymy negację $\\neg 0$): Negacja po prostu odwraca wartość logiczną na przeciwną. Przeciwieństwem fałszu ($0$) jest prawda ($1$), więc $\\neg 0 = 1$. Dostajemy: \\[(1 \\land 1) \\Rightarrow (1 \\lor 0)\\]',
        'Krok 3 (Liczymy wnętrze obu nawiasów): W lewym nawiasie mamy koniunkcję („i”): $1 \\land 1 = 1$ (bo oba składniki są prawdziwe). W prawym nawiasie mamy alternatywę („lub”): $1 \\lor 0 = 1$ (bo przynajmniej jeden składnik jest prawdziwy).',
        'Krok 4 (Główny spójnik — implikacja): Zostało $1 \\Rightarrow 1$. Implikacja jest fałszywa TYLKO dla $1 \\Rightarrow 0$, więc $1 \\Rightarrow 1 = 1$. Całe zdanie jest **prawdziwe ($1$)**.',
      ],
      howToRecognize:
        'Kolejność działań w logice jest jak w arytmetyce: najpierw negacje $\\neg$, potem wnętrza nawiasów ($\\land, \\lor$), a na samym końcu główny spójnik między nawiasami ($\\Rightarrow$ lub $\\Leftrightarrow$).',
    },
    {
      title: 'Nieco trudniejszy przykład: zaprzeczenie zdania z implikacją i koniunkcją',
      isEducationalExample: true,
      difficultyLevel: 'rozszerzony',
      problem:
        'Zbuduj zaprzeczenie zdania (bez zostawiania znaku $\\neg$ przed nawiasami): \\[\\neg\\big((p \\land q) \\Rightarrow r\\big)\\]',
      steps: [
        'Krok 1 (Rozpoznajemy główny spójnik w środku): Całe wnętrze ma postać $A \\Rightarrow B$, gdzie $A = (p \\land q)$, a $B = r$.',
        'Krok 2 (Stosujemy prawo negacji implikacji): Ze wzoru $\\neg(A \\Rightarrow B) \\iff A \\land \\neg B$ przepisujemy pierwszą część $A$ **bez zmian**, zmieniamy strzałkę $\\Rightarrow$ na **„i” ($\\land$)**, a drugą część $B$ **negujemy**: \\[\\neg\\big((p \\land q) \\Rightarrow r\\big) \\iff (p \\land q) \\land \\neg r\\]',
        'Krok 3 (Sprawdzenie po ludzku): Kiedy obietnica „jeśli zdasz teorię ($p$) i zadania ($q$), to zdasz kolokwium ($r$)” okazuje się kłamstwem? Dokładnie wtedy, gdy zdałeś teorię ($p$) **i** zadania ($q$), **a mimo to** nie zdałeś kolokwium ($\\neg r$).',
      ],
      howToRecognize:
        'Gdy przed nawiasem z implikacją stoi znak $\\neg$, NIE zmieniaj implikacji na alternatywę na chybił trafił — od razu użyj wzoru $\\neg(A \\Rightarrow B) \\iff A \\land \\neg B$!',
    },
  ],
  'sub-2-2': [
    {
      title: 'Prosty start: jak zaprzeczyć zdaniu z jednym kwantyfikatorem',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Zapisz zaprzeczenie zdania: \\[\\forall_{x \\in \\mathbb{R}}\\; (x^2 > 4)\\]',
      steps: [
        'Krok 1 (Zasada zamiany kwantyfikatora): Kiedy negujemy zdanie „dla każdego $x$ zachodzi warunek”, wystarczy wskazać choć jednego „buntownika”, dla którego warunek NIE zachodzi. Dlatego kwantyfikator ogólny $\\forall$ („dla każdego”) zamieniamy na egzystencjalny $\\exists$ („istnieje”).',
        'Krok 2 (Negacja nierówności w środku): Zaprzeczeniem ostrej nierówności $x^2 > 4$ NIE jest $x^2 < 4$ (bo wtedy zgubilibyśmy przypadek równości $= 4$!). Zaprzeczeniem znaku $>$ jest **$\\le$** („mniejsze lub równe”).',
        'Krok 3 (Gotowe zaprzeczenie): \\[\\exists_{x \\in \\mathbb{R}}\\; (x^2 \\le 4)\\]',
        'Krok 4 (Sprawdzenie prawdziwości): Oryginalne zdanie jest fałszywe (bo np. dla $x = 1$ mamy $1^2 = 1$, co nie jest większe od $4$), a nasze zaprzeczenie jest prawdziwe (właśnie dla $x = 1$).',
      ],
      howToRecognize:
        'Przy negacji kwantyfikatora pamiętaj o 2 krokach: (1) odwróć kwantyfikator ($\\forall \\leftrightarrow \\exists$), (2) zaneguj formułę za nim (pamiętając, że negacją $>$ jest $\\le$, a negacją $\\ge$ jest $<$).',
    },
    {
      title: 'Nieco trudniejszy przykład: negacja zdania z dwoma kwantyfikatorami i implikacją',
      isEducationalExample: true,
      difficultyLevel: 'rozszerzony',
      problem:
        'Zaneguj zdanie: \\[\\forall_{x \\in \\mathbb{R}}\\; \\exists_{y \\in \\mathbb{R}}\\; (x > 0 \\Rightarrow x + y = 0)\\]',
      steps: [
        'Krok 1 (Przepychamy negację przez pierwszy kwantyfikator $\\forall_x$): $\\forall_x$ zamienia się na $\\exists_x$, a negacja wchodzi głębiej: \\[\\exists_{x \\in \\mathbb{R}}\\; \\neg\\Big(\\exists_{y \\in \\mathbb{R}}\\; (x > 0 \\Rightarrow x + y = 0)\\Big)\\]',
        'Krok 2 (Przepychamy negację przez drugi kwantyfikator $\\exists_y$): $\\exists_y$ zamienia się na $\\forall_y$, a negacja staje przed implikacją: \\[\\exists_{x \\in \\mathbb{R}}\\; \\forall_{y \\in \\mathbb{R}}\\; \\neg(x > 0 \\Rightarrow x + y = 0)\\]',
        'Krok 3 (Negujemy implikację ze wzoru $\\neg(A \\Rightarrow B) \\iff A \\land \\neg B$): Lewa strona ($x > 0$) zostaje bez zmian, strzałka zamienia się na $\\land$, a prawa strona ($x + y = 0$) zmienia się w $x + y \\neq 0$: \\[\\exists_{x \\in \\mathbb{R}}\\; \\forall_{y \\in \\mathbb{R}}\\; (x > 0 \\land x + y \\neq 0)\\]',
      ],
      howToRecognize:
        'Gdy przed zdaniem stoi ciąg kilku kwantyfikatorów, przesuwaj znak $\\neg$ krok po kroku od lewej do prawej — każdy mijany kwantyfikator odwraca się na przeciwny.',
    },
  ],
  'sub-3-1': [
    {
      title: 'Prosty start: suma, przekrój, różnica i iloczyn kartezjański małych zbiorów',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Dla zbiorów $A = \\{1, 2, 3\\}$ oraz $B = \\{2, 4\\}$ wyznacz $A \\cup B$, $A \\cap B$, $A \\setminus B$ oraz $A \\times B$.',
      steps: [
        'Krok 1 (Suma $A \\cup B$ — „wszystko razem do jednego worka”): Wrzucamy elementy z $A$ i z $B$, ale powtarzającą się dwójkę zapisujemy tylko raz: \\[A \\cup B = \\{1, 2, 3, 4\\}\\]',
        'Krok 2 (Przekrój / część wspólna $A \\cap B$): Szukamy wyłącznie liczb, które siedzą naraz i w $A$, i w $B$. Wspólna jest tylko liczba $2$: \\[A \\cap B = \\{2\\}\\]',
        'Krok 3 (Różnica $A \\setminus B$ — „weź $A$ i wyrzuć to, co należy do $B$”): Z $A = \\{1, 2, 3\\}$ wykreślamy $2$ (bo jest w $B$). Liczba $4$ w ogóle nie była w $A$, więc ignorujemy ją. Zostaje: \\[A \\setminus B = \\{1, 3\\}\\]',
        'Krok 4 (Iloczyn kartezjański $A \\times B$ — wszystkie pary „pierwsza z $A$, druga z $B$”): Ponieważ $A$ ma $3$ elementy, a $B$ ma $2$ elementy, dostaniemy dokładnie $3 \\cdot 2 = 6$ par uporządkowanych: \\[A \\times B = \\{(1,2), (1,4), (2,2), (2,4), (3,2), (3,4)\\}\\]',
      ],
      howToRecognize:
        'Zwracaj uwagę na kierunek symbolu: $\\cup$ jak miska („wszystko razem”), $\\cap$ jak daszek („tylko część wspólna pod dachem”), a w $A \\times B$ liczba par zawsze wynosi $|A| \\cdot |B|$.',
    },
    {
      title: 'Nieco trudniejszy przykład: działania na przedziałach liczbowych (oś liczbowa)',
      isEducationalExample: true,
      difficultyLevel: 'rozszerzony',
      problem:
        'Dla przedziałów $A = (-2, 5]$ oraz $B = [1, 7)$ wyznacz $A \\cap B$ oraz $A \\setminus B$.',
      steps: [
        'Krok 1 (Wyobrażamy sobie oś liczbową): Zbiór $A$ biegnie od $-2$ (kółko otwarte, $-2$ nie należy) do $5$ (kółko zamalowane, $5$ należy). Zbiór $B$ biegnie od $1$ (zamalowane) do $7$ (otwarte).',
        'Krok 2 (Część wspólna $A \\cap B$ — gdzie oba przedziały się nakładają?): Oba przedziały występują razem od $1$ aż do $5$. Liczba $1$ należy do $A$ i do $B$, więc nawias jest kwadratowy $[1$. Liczba $5$ należy do $A$ i do $B$, więc nawias jest kwadratowy $5]$: \\[A \\cap B = [1, 5]\\]',
        'Krok 3 (Różnica $A \\setminus B$ — z $(-2, 5]$ wycinamy $[1, 7)$): Zostaje lewy kawałek od $-2$ do $1$. **UWAGA NA KRAŃCE!** Ponieważ liczba $1$ NALEŻAŁA do $B$, została wycięta! Dlatego przy $1$ nawias zmienia się na okrągły $)$: \\[A \\setminus B = (-2, 1)\\]',
      ],
      howToRecognize:
        'Przy różnicy przedziałów $A \\setminus B$ punkt graniczny, który należał do $B$, ZAWSZE wypada — więc kwadratowy nawias z $B$ zamienia się w okrągły nawias w wyniku!',
    },
  ],
  'sub-3-2': [
    {
      title: 'Prosty start: badanie 3 cech relacji równoważności na prostym wzorze',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'W zbiorze liczb całkowitych $\\mathbb{Z}$ określamy relację: $xRy \\iff x - y$ jest liczbą parzystą. Sprawdź krok po kroku, czy $R$ jest relacją równoważności.',
      steps: [
        'Krok 1 (Zwrotność — czy każdy element jest w relacji z samym sobą: $xRx$?): Wstawiamy $y = x$ do wzoru: $x - x = 0$. Czy $0$ jest liczbą parzystą? Tak, bo $0 = 2 \\cdot 0$! Zatem relacja jest **zwrotna**.',
        'Krok 2 (Symetryczność — czy z $xRy$ wynika $yRx$?): Zakładamy, że $x - y = 2k$ (dla pewnego $k \\in \\mathbb{Z}$). Chcemy sprawdzić $y - x$. Zauważamy, że $y - x = -(x - y) = -2k = 2 \\cdot (-k)$. Ponieważ $-k$ też jest całkowite, $y - x$ jest parzyste! Relacja jest **symetryczna**.',
        'Krok 3 (Przechodniość — czy z $xRy$ i $yRz$ wynika $xRz$?): Zakładamy $x - y = 2k$ oraz $y - z = 2m$. Dodajemy oba równania stronami (środkowe $-y$ i $+y$ się znoszą!): \\[(x - y) + (y - z) = 2k + 2m \\implies x - z = 2(k + m)\\] Ponieważ $k + m \\in \\mathbb{Z}$, różnica $x - z$ też jest parzysta! Relacja jest **przechodnia**.',
        'Krok 4 (Wniosek i klasy abstrakcji): Wszystkie 3 warunki zachodzą, więc $R$ **jest relacją równoważności**. Dzieli liczby całkowite na $2$ szufladki (klasy abstrakcji): liczby parzyste $[0]_R$ oraz liczby nieparzyste $[1]_R$.',
      ],
      howToRecognize:
        'Gdy w zadaniu o relacji równoważności pojawia się podzielność (np. $n \\mid (x-y)$), ZAWSZE zapisuj definicję podzielności jako $x - y = n \\cdot k$ — w przechodniości wystarczy wtedy dodać dwa równania stronami!',
    },
  ],
  'sub-4-1': [
    {
      title: 'Prosty start: sprawdzenie liniowej niezależności 2 wektorów na dwa sposoby',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Sprawdź, czy wektory $v_1 = (2, 1)$ oraz $v_2 = (4, 3)$ są liniowo niezależne w $\\mathbb{R}^2$.',
      steps: [
        'Krok 1 (Sposób 1 — z definicji, żeby zrozumieć sens): Zapisujemy kombinację liniową przyrównaną do wektora zerowego $(0, 0)$: \\[\\alpha_1 (2, 1) + \\alpha_2 (4, 3) = (0, 0)\\] Mnożymy współrzędne i porównujemy pierwszą z pierwszą oraz drugą z drugą: \\[\\begin{cases} 2\\alpha_1 + 4\\alpha_2 = 0 \\\\ \\alpha_1 + 3\\alpha_2 = 0 \\end{cases}\\]',
        'Krok 2 (Rozwiązanie układu równań): Z drugiego równania wyznaczamy $\\alpha_1$: przenosimy $+3\\alpha_2$ na prawą stronę (odejmujemy $3\\alpha_2$ od obu stron), więc $\\alpha_1 = -3\\alpha_2$. Podstawiamy to do pierwszego równania: \\[2(-3\\alpha_2) + 4\\alpha_2 = 0 \\implies -6\\alpha_2 + 4\\alpha_2 = 0 \\implies -2\\alpha_2 = 0\\] Dzielimy obie strony przez $-2$ i mamy $\\alpha_2 = 0$, a stąd $\\alpha_1 = -3 \\cdot 0 = 0$. Jedyne rozwiązanie to $(0, 0)$ $\\implies$ wektory są **liniowo niezależne**!',
        'Krok 3 (Sposób 2 — ekspresowy test wyznacznikowy): Ponieważ mamy dokładnie $2$ wektory w $\\mathbb{R}^2$, wpisujemy je w wiersze macierzy $2 \\times 2$ i liczymy wyznacznik: \\[\\det \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix} = 2 \\cdot 3 - 1 \\cdot 4 = 6 - 4 = 2 \\neq 0\\] Wyznacznik jest różny od zera, więc w 5 sekund potwierdzamy: wektory są **liniowo niezależne**!',
      ],
      howToRecognize:
        'Jeśli liczba wektorów równa się liczbie ich współrzędnych (np. 2 wektory w $\\mathbb{R}^2$ albo 3 wektory w $\\mathbb{R}^3$), ZAWSZE licz wyznacznik: $\\det \\neq 0$ oznacza niezależność, a $\\det = 0$ zależność!',
    },
  ],
  'sub-5-1': [
    {
      title: 'Prosty start z macierzami: dodawanie, mnożenie przez liczbę i mnożenie 2×2 krok po kroku',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Dla macierzy początkowych \\[A = \\begin{bmatrix} 2 & -1 \\\\ 0 & 3 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} 1 & 4 \\\\ 2 & -2 \\end{bmatrix}\\] oblicz kolejno: (a) $2A + B$ oraz (b) iloczyn $A \\cdot B$.',
      steps: [
        'Krok 1 (Macierz początkowa i mnożenie przez liczbę $2A$): Bierzemy macierz początkową $A$ i **każdy** z jej $4$ elementów mnożymy przez $2$ (uwaga na znak przy $-1$: $2 \\cdot (-1) = -2$): \\[2A = 2 \\cdot \\begin{bmatrix} 2 & -1 \\\\ 0 & 3 \\end{bmatrix} = \\begin{bmatrix} 2\\cdot 2 & 2\\cdot(-1) \\\\ 2\\cdot 0 & 2\\cdot 3 \\end{bmatrix} = \\begin{bmatrix} 4 & -2 \\\\ 0 & 6 \\end{bmatrix}\\]',
        'Krok 2 (Dodanie macierzy pośredniej $2A$ do $B$ — pole do pola): Obie macierze mają wymiar $2 \\times 2$, więc dodajemy liczby stojące dokładnie w tych samych polach: \\[2A + B = \\begin{bmatrix} 4 & -2 \\\\ 0 & 6 \\end{bmatrix} + \\begin{bmatrix} 1 & 4 \\\\ 2 & -2 \\end{bmatrix} = \\begin{bmatrix} 4 + 1 & -2 + 4 \\\\ 0 + 2 & 6 + (-2) \\end{bmatrix} = \\begin{bmatrix} 5 & 2 \\\\ 2 & 4 \\end{bmatrix}\\]',
        'Krok 3 (Mnożenie $A \\cdot B$ — sprawdzenie wymiarów): Macierz $A$ ma wymiar $(2 \\times \\underline{2})$, macierz $B$ ma wymiar $(\\underline{2} \\times 2)$. Środkowe liczby są równe ($2 = 2$), więc mnożenie jest wykonalne, a macierz końcowa będzie miała wymiar $2 \\times 2$.',
        'Krok 4 (Dokładne obliczenia wszystkich 4 elementów wyniku $C = A \\cdot B$ metodą wiersz $\\times$ kolumna):\n• $c_{11}$ (1. wiersz $A$ $\\times$ 1. kolumna $B$): $2 \\cdot 1 + (-1) \\cdot 2 = 2 - 2 = 0$\n• $c_{12}$ (1. wiersz $A$ $\\times$ 2. kolumna $B$): $2 \\cdot 4 + (-1) \\cdot (-2) = 8 + 2 = 10$ (minus razy minus daje plus!)\n• $c_{21}$ (2. wiersz $A$ $\\times$ 1. kolumna $B$): $0 \\cdot 1 + 3 \\cdot 2 = 0 + 6 = 6$\n• $c_{22}$ (2. wiersz $A$ $\\times$ 2. kolumna $B$): $0 \\cdot 4 + 3 \\cdot (-2) = 0 - 6 = -6$',
        'Krok 5 (Macierz końcowa iloczynu $A \\cdot B$): Wpisujemy obliczone cztery liczby na ich pozycje: \\[A \\cdot B = \\begin{bmatrix} 2 & -1 \\\\ 0 & 3 \\end{bmatrix} \\cdot \\begin{bmatrix} 1 & 4 \\\\ 2 & -2 \\end{bmatrix} = \\begin{bmatrix} 0 & 10 \\\\ 6 & -6 \\end{bmatrix}\\]',
      ],
      howToRecognize:
        'Gdy w zadaniu masz kombinację typu $2A + B$ albo $A \\cdot B$, rozbij ją zawsze na osobne etapy: najpierw zapisz macierze pośrednie ($2A$, $C^T$), a przy mnożeniu wypisz osobno każdy element $c_{ij}$ zanim złożysz macierz końcową.',
    },
  ],
  'sub-5-2': [
    {
      title: 'Prosty start: wyznacznik 2×2 i 3×3 z dokładnym rozpisaniem przekątnych',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Oblicz dwa wyznaczniki: \\[D_1 = \\begin{vmatrix} 4 & -2 \\\\ 3 & 5 \\end{vmatrix} \\qquad \\text{oraz} \\qquad D_2 = \\begin{vmatrix} 1 & 2 & 0 \\\\ 3 & 1 & 4 \\\\ 0 & -1 & 2 \\end{vmatrix}\\]',
      steps: [
        'Krok 1 (Wyznacznik $2 \\times 2$ — „na krzyż z minusem w środku”): Mnożymy liczby na głównej przekątnej ($4 \\cdot 5$) i **odejmujemy** iloczyn z drugiej przekątnej ($(-2) \\cdot 3$). Uwaga na podwójny minus! \\[D_1 = 4 \\cdot 5 - (-2) \\cdot 3 = 20 - (-6) = 20 + 6 = 26\\]',
        'Krok 2 (Wyznacznik $3 \\times 3$ — wybór najlepszego wiersza do Laplace’a): Patrzymy na macierz początkową $D_2$. W **1. wierszu** mamy jedno zero, a w **1. kolumnie** też mamy jedno zero i jedynkę! Wybierzmy **1. kolumnę** (elementy: $1, 3, 0$) z szachownicą znaków $(+, -, +)$:',
        'Krok 3 (Zapis rozwinięcia Laplace’a z macierzami pośrednimi — minorami $2 \\times 2$): Wykreślając kolejno wiersz i kolumnę każdego elementu z 1. kolumny dostajemy: \\[D_2 = (+1) \\cdot \\begin{vmatrix} 1 & 4 \\\\ -1 & 2 \\end{vmatrix} - 3 \\cdot \\begin{vmatrix} 2 & 0 \\\\ -1 & 2 \\end{vmatrix} + 0 \\cdot \\begin{vmatrix} 2 & 0 \\\\ 1 & 4 \\end{vmatrix}\\] Trzeci składnik od razu znika, bo mnożymy przez $0$!',
        'Krok 4 (Dokładne obliczenie obu minorów $2 \\times 2$):\n• Pierwszy minor: $1 \\cdot 2 - 4 \\cdot (-1) = 2 - (-4) = 2 + 4 = 6$\n• Drugi minor: $2 \\cdot 2 - 0 \\cdot (-1) = 4 - 0 = 4$',
        'Krok 5 (Wynik końcowy): Podstawiamy obliczone minory z powrotem: \\[D_2 = 1 \\cdot 6 - 3 \\cdot 4 = 6 - 12 = -6\\]',
      ],
      howToRecognize:
        'Gdy w macierzy $3 \\times 3$ lub $4 \\times 4$ widzisz zera, ZAWSZE wybieraj wiersz lub kolumnę z największą liczbą zer — każde zero oszczędza Ci liczenie jednego całego minora!',
    },
    {
      title: 'Macierz 3×3 z operacją na wierszach przed Laplace’em (tworzenie zer krok po kroku)',
      isEducationalExample: true,
      difficultyLevel: 'rozszerzony',
      problem:
        'Oblicz wyznacznik, najpierw wstawiając zera operacją na wierszach: \\[D = \\begin{vmatrix} 1 & 2 & 3 \\\\ 2 & 5 & 7 \\\\ 3 & 6 & 11 \\end{vmatrix}\\]',
      steps: [
        'Krok 1 (Macierz początkowa i plan zerowania): W lewym górnym rogu mamy wygodną jedynkę! Chcemy wyzerować liczby $2$ i $3$ stojące pod nią w 1. kolumnie. Dodanie wielokrotności jednego wiersza do drugiego **nie zmienia wartości wyznacznika**!',
        'Krok 2 (Operacja 1: $W_2 \\leftarrow W_2 - 2W_1$): Od każdego elementu 2. wiersza odejmujemy $2$ razy odpowiedni element 1. wiersza: $2 - 2\\cdot 1 = 0$, $5 - 2\\cdot 2 = 1$, $7 - 2\\cdot 3 = 1$. Macierz pośrednia po 1. operacji: \\[D = \\begin{vmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 3 & 6 & 11 \\end{vmatrix}\\]',
        'Krok 3 (Operacja 2: $W_3 \\leftarrow W_3 - 3W_1$): Od 3. wiersza odejmujemy $3$ razy 1. wiersz: $3 - 3\\cdot 1 = 0$, $6 - 3\\cdot 2 = 0$, $11 - 3\\cdot 3 = 2$. Macierz pośrednia (już trójkątna górna!): \\[D = \\begin{vmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 2 \\end{vmatrix}\\]',
        'Krok 4 (Wynik końcowy z własności macierzy trójkątnej): Pod główną przekątną mamy same zera! Wyznacznik macierzy trójkątnej to po prostu iloczyn liczb na głównej przekątnej: \\[D = 1 \\cdot 1 \\cdot 2 = 2\\]',
      ],
      howToRecognize:
        'Gdy w pierwszej kolumnie stoi $1$ (albo $-1$), dwa szybkie ruchy $W_2 - kW_1$ i $W_3 - mW_1$ dają zera pod jedynką i zamieniają wyznacznik $3 \\times 3$ w jeden malutki wyznacznik $2 \\times 2$!',
    },
  ],
  'sub-5-3': [
    {
      title: 'Prosty start z rzędem macierzy: pełne sprowadzenie 3×3 do postaci schodkowej',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Wyznacz rząd macierzy początkowej: \\[A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 3 & 4 \\end{bmatrix}\\]',
      steps: [
        'Krok 1 (Macierz początkowa i cel): Chcemy za pomocą operacji na wierszach wyzerować wszystko pod główną przekątną (zrobić „schodki”). Na początku w lewym górnym rogu mamy wygodną jedynkę.',
        'Krok 2 (Operacja 1: $W_2 \\leftarrow W_2 - 2W_1$ — zerujemy $2$ w 2. wierszu): Liczymy element po elemencie: $2 - 2\\cdot 1 = 0$, $4 - 2\\cdot 2 = 0$, $6 - 2\\cdot 3 = 0$. Cały drugi wiersz się wyzerował! Macierz pośrednia: \\[A \\sim \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 0 & 0 \\\\ 1 & 3 & 4 \\end{bmatrix}\\]',
        'Krok 3 (Operacja 2: $W_3 \\leftarrow W_3 - W_1$ — zerujemy $1$ w 3. wierszu): Liczymy: $1 - 1 = 0$, $3 - 2 = 1$, $4 - 3 = 1$. Macierz pośrednia: \\[A \\sim \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 0 & 0 \\\\ 0 & 1 & 1 \\end{bmatrix}\\]',
        'Krok 4 (Operacja 3: zamiana $W_2 \\leftrightarrow W_3$, żeby zerowy wiersz był na samym dole): Otrzymujemy czytelną macierz schodkową końcową: \\[A \\sim \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}\\]',
        'Krok 5 (Odczyt rzędu): Liczymy niezerowe wiersze w postaci schodkowej — mamy dokładnie **$2$ niezerowe wiersze** (1. i 2. wiersz), więc $\\text{rz}(A) = 2$.',
      ],
      howToRecognize:
        'Jeśli dwa wiersze w macierzy są do siebie proporcjonalne (tu $W_2 = 2 \\cdot W_1$), to po odjęciu jeden z nich ZAWSZE zamieni się w sam rząd zer i rząd macierzy od razu spada!',
    },
  ],
  'sub-5-4': [
    {
      title: 'Prosty start: macierz odwrotna 2×2 z obowiązkowym sprawdzeniem A · A⁻¹ = I',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Wyznacz macierz odwrotną $A^{-1}$ dla macierzy początkowej: \\[A = \\begin{bmatrix} 4 & 7 \\\\ 1 & 2 \\end{bmatrix}\\]',
      steps: [
        'Krok 1 (Sprawdzenie, czy $A^{-1}$ w ogóle istnieje): Liczymy wyznacznik macierzy początkowej $A$: \\[\\det A = 4 \\cdot 2 - 7 \\cdot 1 = 8 - 7 = 1\\] Ponieważ $\\det A = 1 \\neq 0$, macierz jest nieosobliwa i odwrotność istnieje!',
        'Krok 2 (Zastosowanie ekspresowego wzoru $2 \\times 2$): W macierzy $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ zamieniamy miejscami główną przekątną ($4 \\leftrightarrow 2$), a na drugiej przekątnej zmieniamy znaki na przeciwne ($7 \\to -7$, $1 \\to -1$), po czym dzielimy przez $\\det A = 1$: \\[A^{-1} = \\frac{1}{1} \\cdot \\begin{bmatrix} 2 & -7 \\\\ -1 & 4 \\end{bmatrix} = \\begin{bmatrix} 2 & -7 \\\\ -1 & 4 \\end{bmatrix}\\]',
        'Krok 3 (Sprawdzenie końcowe — mnożenie $A \\cdot A^{-1}$ musi dać $I_2$!): Liczymy element po elemencie:\n• $(1,1)$: $4\\cdot 2 + 7\\cdot(-1) = 8 - 7 = 1$\n• $(1,2)$: $4\\cdot(-7) + 7\\cdot 4 = -28 + 28 = 0$\n• $(2,1)$: $1\\cdot 2 + 2\\cdot(-1) = 2 - 2 = 0$\n• $(2,2)$: $1\\cdot(-7) + 2\\cdot 4 = -7 + 8 = 1$\n\\[A \\cdot A^{-1} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I_2\\] Wynik jest w 100% poprawny!',
      ],
      howToRecognize:
        'Dla każdej macierzy $2 \\times 2$ używaj wyłącznie ekspresowego wzoru (zamiana głównej przekątnej, minusy na pobocznej, dzielenie przez $\\det A$). Zawsze sprawdź przynajmniej pierwszy wiersz iloczynu $A \\cdot A^{-1}$!',
    },
    {
      title: 'Nieco trudniejszy przykład: odwracanie macierzy 3×3 metodą Gaussa-Jordana [A | I] krok po kroku',
      isEducationalExample: true,
      difficultyLevel: 'rozszerzony',
      problem:
        'Wyznacz macierz odwrotną metodą Gaussa-Jordana dla: \\[A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 1 \\end{bmatrix}\\]',
      steps: [
        'Krok 1 (Macierz początkowa rozszerzona $[A \\mid I_3]$): Obok macierzy $A$ dopisujemy macierz jednostkową $I_3$. Każdą operację wykonujemy na **całym** 6-elementowym wierszu: \\[\\left[\\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 3 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right]\\]',
        'Krok 2 (Operacja 1: $W_2 \\leftarrow W_2 - 3W_3$ — zerujemy $3$ nad dolną jedynką): W lewej części $3 - 3\\cdot 1 = 0$, a w prawej części $0 - 3\\cdot 1 = -3$. Macierz pośrednia: \\[\\left[\\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 0 & 1 & -3 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right]\\]',
        'Krok 3 (Operacja 2: $W_1 \\leftarrow W_1 - 2W_2$ — zerujemy $2$ w pierwszym wierszu): Liczymy dla całego 1. wiersza:\n• lewa strona: $[1-0,\\; 2-2,\\; 0-0] = [1,\\; 0,\\; 0]$\n• prawa strona: $[1-0,\\; 0-2\\cdot 1,\\; 0-2\\cdot(-3)] = [1,\\; -2,\\; 6]$ (uwaga: $-2 \\cdot (-3) = +6$!).\nMacierz końcowa rozszerzona: \\[\\left[\\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -2 & 6 \\\\ 0 & 1 & 0 & 0 & 1 & -3 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right]\\]',
        'Krok 4 (Odczyt macierzy końcowej $A^{-1}$): Ponieważ po lewej stronie stoi już dokładnie $I_3$, po prawej mamy gotową macierz odwrotną: \\[A^{-1} = \\begin{bmatrix} 1 & -2 & 6 \\\\ 0 & 1 & -3 \\\\ 0 & 0 & 1 \\end{bmatrix}\\]',
      ],
      howToRecognize:
        'Gdy macierz $3 \\times 3$ ma dużo zer lub jest trójkątna, metoda Gaussa-Jordana $[A \\mid I]$ rozwiązuje ją w 2–3 linijkach bez konieczności liczenia 9 dopełnień!',
    },
  ],
  'sub-5-5': [
    {
      title: 'Prosty start: równanie macierzowe A · X = B krok po kroku (dlaczego mnożymy z LEWEJ?)',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Rozwiąż równanie macierzowe $A \\cdot X = B$, gdzie: \\[A = \\begin{bmatrix} 2 & 1 \\\\ 5 & 3 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} 4 & 1 \\\\ 11 & 2 \\end{bmatrix}\\]',
      steps: [
        'Krok 1 (Przekształcenie symboliczne — z której strony mnożymy?): Chcemy, żeby po lewej stronie zostało samo $X$. Przeszkadza nam macierz $A$ stojąca **z lewej strony** $X$. Ponieważ mnożenie macierzy nie jest przemienne, mnożymy obie strony **z LEWEJ** przez $A^{-1}$: \\[A^{-1} \\cdot A \\cdot X = A^{-1} \\cdot B \\implies I \\cdot X = A^{-1} \\cdot B \\implies X = A^{-1} \\cdot B\\]',
        'Krok 2 (Obliczenie macierzy pośredniej $A^{-1}$): Najpierw liczymy $\\det A = 2 \\cdot 3 - 1 \\cdot 5 = 6 - 5 = 1$. Ze wzoru $2 \\times 2$ zamieniamy główną przekątną i zmieniamy znaki na pobocznej: \\[A^{-1} = \\frac{1}{1} \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix} = \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}\\]',
        'Krok 3 (Mnożenie macierzy $X = A^{-1} \\cdot B$ element po elemencie):\n• $x_{11} = 3 \\cdot 4 + (-1) \\cdot 11 = 12 - 11 = 1$\n• $x_{12} = 3 \\cdot 1 + (-1) \\cdot 2 = 3 - 2 = 1$\n• $x_{21} = (-5) \\cdot 4 + 2 \\cdot 11 = -20 + 22 = 2$\n• $x_{22} = (-5) \\cdot 1 + 2 \\cdot 2 = -5 + 4 = -1$',
        'Krok 4 (Macierz końcowa $X$ i szybki test): \\[X = \\begin{bmatrix} 1 & 1 \\\\ 2 & -1 \\end{bmatrix}\\] Sprawdzamy $A \\cdot X$ w pierwszym wierszu: $2\\cdot 1 + 1\\cdot 2 = 4$ i $2\\cdot 1 + 1\\cdot(-1) = 1$ — zgadza się z $B$!',
      ],
      howToRecognize:
        'Zawsze najpierw „odklej” macierze od $X$ na samych literkach ($A$, $B$, $A^{-1}$), pilnując, czy mnożysz z lewej, czy z prawej strony — dopiero na samym końcu podstawiaj liczby!',
    },
  ],
  'sub-5-6': [
    {
      title: 'Prosty start: wartości własne i jeden wektor własny macierzy 2×2 krok po kroku',
      isEducationalExample: true,
      difficultyLevel: 'podstawowy',
      problem:
        'Wyznacz wartości własne macierzy początkowej: \\[A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}\\]',
      steps: [
        'Krok 1 (Zbudowanie macierzy pośredniej $A - \\lambda I$): Odejmujemy $\\lambda$ **wyłącznie** od liczb na głównej przekątnej ($4$ i $3$), bo $\\lambda I = \\begin{bmatrix} \\lambda & 0 \\\\ 0 & \\lambda \\end{bmatrix}$: \\[A - \\lambda I = \\begin{bmatrix} 4 - \\lambda & 1 \\\\ 2 & 3 - \\lambda \\end{bmatrix}\\]',
        'Krok 2 (Równanie charakterystyczne $\\det(A - \\lambda I) = 0$): Liczymy wyznacznik $2 \\times 2$ „na krzyż”: \\[(4 - \\lambda)(3 - \\lambda) - 1 \\cdot 2 = 0\\]',
        'Krok 3 (Wymnożenie nawiasów i uporządkowanie): Mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego: $4\\cdot 3 - 4\\lambda - 3\\lambda + \\lambda^2 - 2 = 0$, czyli po uporządkowaniu: \\[\\lambda^2 - 7\\lambda + 10 = 0\\]',
        'Krok 4 (Rozwiązanie równania kwadratowego z delty): Liczymy $\\Delta = (-7)^2 - 4 \\cdot 1 \\cdot 10 = 49 - 40 = 9$, więc $\\sqrt{\\Delta} = 3$. Wyznaczamy oba pierwiastki: \\[\\lambda_1 = \\frac{7 - 3}{2} = 2, \\qquad \\lambda_2 = \\frac{7 + 3}{2} = 5\\]',
        'Krok 5 (Szybki protip sprawdzający): Suma wartości własnych musi równać się sumie przekątnej $A$ (śladowi): $2 + 5 = 7$ oraz $4 + 3 = 7$. Iloczyn wartości własnych musi równać się $\\det A$: $2 \\cdot 5 = 10$ oraz $4 \\cdot 3 - 1 \\cdot 2 = 10$. Wszystko się zgadza!',
      ],
      howToRecognize:
        'Gdy pytanie brzmi „wyznacz wartości własne”, ZAWSZE startujesz od odjęcia $\\lambda$ na głównej przekątnej i przyrównania wyznacznika do zera: $\\det(A - \\lambda I) = 0$.',
    },
  ],
};

export function enrichTopics(topics: Topic[]): Topic[] {
  return topics.map((topic) => ({
    ...topic,
    subtopics: topic.subtopics.map((sub) => {
      const enrichedWzory = sub.theory.wzory.map((formula) => {
        const meta = FORMULA_METADATA[formula.label];
        return {
          ...formula,
          whenToUse: formula.whenToUse ?? meta?.whenToUse,
          shortExample: formula.shortExample ?? meta?.shortExample,
        };
      });

      const extraExamples = SUBTOPIC_EXTRA_EXAMPLES[sub.id] ?? [];
      const existingTitles = new Set(sub.theory.przyklady.map((e) => e.title));
      const newExtras = extraExamples.filter((e) => !existingTitles.has(e.title));

      // Put the beginner-friendly starter educational example FIRST, followed by existing material examples and any harder educational example
      const starterExtras = newExtras.filter((e) => e.difficultyLevel === 'podstawowy');
      const harderExtras = newExtras.filter((e) => e.difficultyLevel !== 'podstawowy');

      const mergedExamples: WorkedExample[] = [
        ...starterExtras,
        ...sub.theory.przyklady,
        ...harderExtras,
      ];

      return {
        ...sub,
        theory: {
          ...sub.theory,
          wzory: enrichedWzory,
          przyklady: mergedExamples,
        },
      };
    }),
  }));
}
