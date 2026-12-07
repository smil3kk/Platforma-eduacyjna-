import type { Topic } from '../../src/types/math.ts';

export const TOPICS_PART_2: Topic[] = [
  {
    id: 'topic-3-zbiory-relacje',
    order: 3,
    title: '3. Zbiory, iloczyn kartezjański i relacje',
    shortDescription:
      'Działania na zbiorach, rysowanie iloczynu kartezjańskiego w układzie współrzędnych, 5 własności relacji oraz relacje równoważności i klasy abstrakcji.',
    subtopics: [
      {
        id: 'sub-3-1',
        code: '3.1',
        title: 'Działania na zbiorach i iloczyn kartezjański',
        sourceRefs: [
          'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 5, 7)',
          'wszystkie_zadania_matematykas.pdf (str. 5, 8, zad. 135–148)',
        ],
        theory: {
          oCoChodzi:
            '**Zbiór** to po prostu worek z rzeczami (liczbami, punktami, osobami), w którym nie ma znaczenia kolejność ani powtórki. **Iloczyn kartezjański** $A \\times B$ to zbiór wszystkich możliwych **par uporządkowanych** $(x, y)$, w których pierwsza współrzędna pochodzi ze zbioru $A$, a druga ze zbioru $B$ — w układzie współrzędnych tworzy to punkty, odcinki albo prostokąty!',
          wyjasnienieOdPodstaw: [
            '**Suma zbiorów** ($A \\cup B$): wrzucasz wszystko z worka $A$ i z worka $B$ do jednego wspólnego worka (element należy do $A$ **lub** do $B$).',
            '**Iloczyn / część wspólna** ($A \\cap B$): bierzesz wyłącznie te elementy, które są jednocześnie w $A$ **i** w $B$.',
            '**Różnica zbiorów** ($A \\setminus B$): bierzesz wszystko z $A$, ale wyrzucasz to, co znajduje się również w $B$. Bardzo ważne na krańcach przedziałów: jeśli $A = [0, 5]$ i $B = (2, 7]$, to liczba $2$ NIE należy do $B$ (nawias okrągły!), więc w $A \\setminus B$ liczba $2$ **zostaje**: $A \\setminus B = [0, 2]$.',
            '**Iloczyn kartezjański** $A \\times B$: tutaj kolejność MA znaczenie! Pierwsza liczba w parze $(x, y)$ idzie na **oś poziomą $OX$** (ze zbioru $A$), a druga liczba idzie na **oś pionową $OY$** (ze zbioru $B$). Dlatego $A \\times B$ i $B \\times A$ to zazwyczaj zupełnie inne rysunki!',
            '**Jak narysować $A \\times B$ krok po kroku?** Najpierw dokładnie wyznaczasz zbiór $A$ (rozwiązując równanie lub nierówność), potem wyznaczasz zbiór $B$. Zbiór $A$ zaznaczasz na osi $OX$, zbiór $B$ na osi $OY$, a następnie bierzesz ich „kratkę” przecięcia: przedział $\\times$ przedział daje prostokąt, pojedyncze liczby $\\times$ przedział dają pionowe odcinki, a pojedyncze liczby $\\times$ pojedyncze liczby dają kropki.',
          ],
          wzory: [
            {
              label: 'Podstawowe działania na zbiorach',
              latex:
                '\\begin{aligned} A \\cup B &= \\{x : x \\in A \\lor x \\in B\\} \\\\ A \\cap B &= \\{x : x \\in A \\land x \\in B\\} \\\\ A \\setminus B &= \\{x : x \\in A \\land x \\notin B\\} \\\\ A \\times B &= \\{(a, b) : a \\in A \\land b \\in B\\} \\end{aligned}',
              symbolsExplanation:
                '$x \\in A$ oznacza „$x$ należy do zbioru $A$”. Zapis $(a, b)$ w nawiasie okrągłym to **para uporządkowana** (punkt o współrzędnych $x = a, y = b$).',
            },
            {
              label: 'Zbiór potęgowy (zbiór wszystkich podzbiorów)',
              latex: '|2^A| = 2^{|A|}',
              symbolsExplanation:
                'Jeśli zbiór $A$ ma $n$ elementów, to wszystkich możliwych podzbiorów (łącznie ze zbiorem pustym $\\emptyset$ i całym zbiorem $A$) jest dokładnie $2^n$.',
            },
          ],
          przyklady: [
            {
              title: 'Interpretacja geometryczna prostego iloczynu kartezjańskiego',
              problem: 'Zinterpretuj geometrycznie $A \\times B$, gdy $A = \\{1, 2\\}$ oraz $B = [1, 3]$.',
              steps: [
                'Na osi $OX$ zaznaczamy dwa punkty: $x = 1$ oraz $x = 2$.',
                'Na osi $OY$ zaznaczamy przedział domknięty od $y = 1$ do $y = 3$.',
                'Każda para $(x, y) \\in A \\times B$ ma $x = 1$ lub $x = 2$, natomiast $y$ przebiega ciągle od $1$ do $3$.',
                'Geometrycznie otrzymujemy **dwa pionowe odcinki** (wraz z końcami): od $(1,1)$ do $(1,3)$ oraz od $(2,1)$ do $(2,3)$.',
              ],
            },
          ],
          kiedyStosujemy: [
            'Gdy zadanie mówi „Zinterpretuj geometrycznie iloczyn kartezjański $A \\times B$” (lub $B \\times A$!) — najpierw wyznacz oba zbiory, pilnując czy $x \\in \\mathbb{Z}$ (całkowite — tylko kropki!), czy $x \\in \\mathbb{R}$ (ciągłe przedziały!).',
            'Gdy rozwiązujesz zadania tekstowe z ankietami/studentami (np. zad. 147–148) — rysujesz diagram Venna (kółka) albo stosujesz zasadę włączeń i wyłączeń.',
          ],
          coZapamietac: [
            'Zawsze sprawdzaj, z jakiego zbioru są elementy: $\\mathbb{Z}$ (tylko liczby całkowite, czyli pojedyncze punkty lub proste) vs $\\mathbb{R}$ (całe przedziały!).',
            'W zapisie $B \\times A$ (jak w zad. 139!) **najpierw** idzie zbiór $B$ na oś $OX$, a **drugi** jest zbiór $A$ na oś $OY$!',
            'Krańce otwarte $($ lub $)$ rysujemy na wykresie linią przerywaną / pustym kółkiem, a domknięte $[$ lub $]$ linią ciągłą / zamalowanym kółkiem.',
          ],
          protipy: [
            'Przed narysowaniem $A \\times B$ zawsze najpierw zapisz obok siebie oba zbiory w najprostszej postaci, np. $A = \\{1, 2, 3\\}$, $B = (-2, 4]$. Wtedy rysunek zajmuje 10 sekund!',
            'Przy różnicy przedziałów $A \\setminus B$ narysuj oba przedziały jeden pod drugim na osi liczbowej — od razu zobaczysz, czy kraniec zostaje (kropka zamalowana), czy odpada (kółko puste).',
          ],
          najczestszeBledy: [
            'Traktowanie zbioru $A = \\{x \\in \\mathbb{Z} : 1 \\le x \\le 3\\}$ jako odcinka $[1, 3]$ zamiast trzech osobnych punktów $\\{1, 2, 3\\}$!',
            'Pomylenie kolejności osi przy $B \\times A$ — pierwszy zbiór w iloczynie ZAWSZE trafia na oś poziomą $OX$.',
          ],
        },
        problems: [
          {
            id: 'prob-3-1-1',
            numberLabel: 'Zadanie 135',
            subtopicId: 'sub-3-1',
            subtopicTitle: 'Działania na zbiorach i iloczyn kartezjański',
            difficulty: 'latwe',
            statement: 'Zinterpretuj geometrycznie iloczyn kartezjański: \\[A \\times B, \\quad \\text{gdy } A = \\{1, 2, 3\\}, \\quad B = \\mathbb{Z}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 17 (PDF str. 8)',
            hint: '$A$ to tylko 3 liczby ($1, 2, 3$), a $B = \\mathbb{Z}$ to wszystkie liczby całkowite ($\\dots, -2, -1, 0, 1, 2, \\dots$). Zastanów się, czy powstaną proste ciągłe, czy pionowe rzędy kropek.',
            solution: {
              krok1CoMowiZadanie:
                'Mamy opisać i wyobrazić sobie na płaszczyźnie (w układzie współrzędnych $OXY$) wszystkie punkty $(x, y)$, które powstają ze skrzyżowania zbioru $A = \\{1, 2, 3\\}$ ze zbiorem wszystkich liczb całkowitych $\\mathbb{Z}$.',
              krok2CoWiemy: [
                'Pierwsza współrzędna $x$ pochodzi ze zbioru $A = \\{1, 2, 3\\}$ — może przyjąć tylko trzy wartości: $1$, $2$ albo $3$.',
                'Druga współrzędna $y$ pochodzi ze zbioru $B = \\mathbb{Z} = \\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$ — to wszystkie liczby całkowite (bez ułamków pomiędzy nimi!).',
              ],
              krok3CoObliczyc:
                'Musimy zapisać postać elementów zbioru $A \\times B$ i dokładnie opisać figurę (zbiór punktów), jaka powstaje w układzie współrzędnych.',
              krok4JakZaczynamy:
                'Wypisujemy definicję iloczynu kartezjańskiego i sprawdzamy, gdzie leżą punkty o $x = 1$, $x = 2$ oraz $x = 3$, gdy $y$ jest dowolną liczbą całkowitą.',
              krok5Rozwiazanie: [
                {
                  stepNumber: 1,
                  title: 'Zapisanie zbioru par uporządkowanych',
                  whatAndWhy:
                    'Z definicji $A \\times B$ to wszystkie pary $(x, y)$, gdzie $x \\in \\{1, 2, 3\\}$ oraz $y \\in \\mathbb{Z}$.',
                  mathLatex: 'A \\times B = \\{(x, y) : x \\in \\{1, 2, 3\\} \\land y \\in \\mathbb{Z}\\}',
                  resultSummary: 'Każdy punkt ma pierwszą współrzędną równą $1, 2$ lub $3$ i całkowitą drugą współrzędną.',
                },
                {
                  stepNumber: 2,
                  title: 'Rozbicie na trzy pionowe serie punktów',
                  whatAndWhy:
                    'Dla $x = 1$ dostajemy punkty $\\dots, (1, -2), (1, -1), (1, 0), (1, 1), (1, 2), \\dots$. Leżą one na pionowej prostej $x = 1$, ale TYLKO na całkowitych wysokościach (co jedną kratkę). Analogicznie dla $x = 2$ i $x = 3$.',
                  mathLatex:
                    '\\begin{aligned} x = 1 &: \\; \\{(1, k) : k \\in \\mathbb{Z}\\} \\\\ x = 2 &: \\; \\{(2, k) : k \\in \\mathbb{Z}\\} \\\\ x = 3 &: \\; \\{(3, k) : k \\in \\mathbb{Z}\\} \\end{aligned}',
                  resultSummary: 'Nie są to linie ciągłe (bo brakuje np. $y = 1{,}5$), tylko trzy nieskończone pionowe kolumny punktów kratowych.',
                },
              ],
              krok6OdpowiedzKoncowa:
                'Interpretacją geometryczną zbioru $A \\times B$ są **trzy nieskończone pionowe ciągi odosobnionych punktów (kropek)** o całkowitych współrzędnych $y$, leżące na prostych pionowych $x = 1$, $x = 2$ oraz $x = 3$.',
              krok7PoChlopsku:
                'Wyobraź sobie kartkę w kratkę. Zaznaczasz kropki na każdym skrzyżowaniu kratek w górę i w dół, ale tylko w trzech pionowych kolumnach: nad $1$, nad $2$ i nad $3$. Nie łączysz ich kreską, bo ułamki nie należą do $\\mathbb{Z}$.',
              krok8Protip:
                'Zawsze patrz na literę zbioru: $\\mathbb{Z}$ i $\\mathbb{N}$ dają **kropki (punkty kratowe)**, dopiero $\\mathbb{R}$ (lub przedział typu $[1, 3]$) daje **ciągłe odcinki, proste lub prostokąty**!',
            },
          },
          {
            id: 'prob-3-1-2',
            numberLabel: 'Zadanie 136',
            subtopicId: 'sub-3-1',
            subtopicTitle: 'Działania na zbiorach i iloczyn kartezjański',
            difficulty: 'latwe',
            statement:
              'Zinterpretuj geometrycznie iloczyn kartezjański: \\[A \\times (B \\cup C), \\quad \\text{gdy } A = \\{2, 3, 4\\}, \\quad B = \\{x : -x(x - 2) = 2x - 4\\}, \\quad C = \\{x : |x - 1| \\le 1\\}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 17 (PDF str. 8)',
            hint: 'Rozwiąż najpierw równanie w zbiorze $B$ (przenieś wszystko na jedną stronę) i nierówność z wartością bezwzględną w $C$, a potem wyznacz ich sumę $B \\cup C$.',
          },
          {
            id: 'prob-3-1-3',
            numberLabel: 'Zadanie 137',
            subtopicId: 'sub-3-1',
            subtopicTitle: 'Działania na zbiorach i iloczyn kartezjański',
            difficulty: 'latwe',
            statement:
              'Zinterpretuj geometrycznie iloczyn kartezjański: \\[A \\times B, \\quad \\text{gdy } A = \\{x : -1 < x \\le 2 \\lor x = 3 \\lor x = 5\\}, \\quad B = \\{x : 1 \\le x < 3 \\lor x = 4 \\lor x = 5\\}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 17 (PDF str. 8)',
            hint: 'Każdy ze zbiorów to suma przedziału i dwóch pojedynczych punktów. Rozbij rysunek na 4 części: prostokąt, pionowe odcinki, poziome odcinki i 4 pojedyncze punkty.',
          },
          {
            id: 'prob-3-1-4',
            numberLabel: 'Zadanie 139',
            subtopicId: 'sub-3-1',
            subtopicTitle: 'Działania na zbiorach i iloczyn kartezjański',
            difficulty: 'latwe',
            statement:
              'Zinterpretuj geometrycznie iloczyn kartezjański (uwaga na kolejność!): \\[B \\times A, \\quad \\text{gdy } A = \\{x : |x - 3| < 1\\}, \\quad B = \\left\\{y : \\frac{1}{2^{-y}} = 16\\right\\}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 17 (PDF str. 8)',
            hint: 'Pamiętaj, że $\\frac{1}{2^{-y}} = 2^y$. Rozwiąż $2^y = 16$, a potem pamiętaj, że w $B \\times A$ zbiór $B$ idzie na oś $OX$, a zbiór $A$ na oś $OY$!',
          },
          {
            id: 'prob-3-1-5',
            numberLabel: 'Zadanie 138',
            subtopicId: 'sub-3-1',
            subtopicTitle: 'Działania na zbiorach i iloczyn kartezjański',
            difficulty: 'srednie',
            statement:
              'Zinterpretuj geometrycznie iloczyn kartezjański: \\[A \\times B, \\quad \\text{gdy } A = \\{x : x^3 + x^2 + x \\ge -1\\}, \\quad B = \\{y : |1 - 2y| < 1\\}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 17 (PDF str. 8)',
            hint: 'W zbiorze $A$ przenieś $-1$ na lewą stronę i pogrupuj: $x^3 + x^2 + x + 1 = x^2(x + 1) + 1(x + 1) = (x^2 + 1)(x + 1) \\ge 0$. Ponieważ $x^2 + 1$ jest zawsze dodatnie, wystarczy $x + 1 \\ge 0$!',
          },
          {
            id: 'prob-3-1-6',
            numberLabel: 'Zadanie 140',
            subtopicId: 'sub-3-1',
            subtopicTitle: 'Działania na zbiorach i iloczyn kartezjański',
            difficulty: 'srednie',
            statement:
              'Zinterpretuj geometrycznie iloczyn kartezjański: \\[A \\times B, \\quad \\text{gdy } A = \\{y \\in \\mathbb{R}_+ : 3 \\le |y + 1| - 1 < 7\\}, \\quad B = \\{x \\in \\mathbb{R} : 3^x - 7 \\ge 20\\}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 17 (PDF str. 8)',
            hint: 'W zbiorze $A$ pamiętaj o warunku $y \\in \\mathbb{R}_+$ (czyli $y > 0$, więc $y + 1 > 0$ i możesz bezpiecznie opuścić wartość bezwzględną!). W $B$ rozwiąż $3^x \\ge 27 = 3^3$.',
          },
          {
            id: 'prob-3-1-7',
            numberLabel: 'Zadanie 142',
            subtopicId: 'sub-3-1',
            subtopicTitle: 'Działania na zbiorach i iloczyn kartezjański',
            difficulty: 'srednie',
            statement:
              'Zinterpretuj geometrycznie iloczyn kartezjański: \\[A \\times B, \\quad \\text{gdy } A = \\{x \\in \\mathbb{Z} : \\log_2(x^2 - 1) < 3\\}, \\quad B = \\left\\{y \\in \\mathbb{R} : \\frac{2y - 1}{y + 1} < 1\\right\\}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 17 (PDF str. 8)',
            hint: 'W $A$ nie zapomnij o dziedzinie logarytmu ($x^2 - 1 > 0$) oraz o tym, że $x \\in \\mathbb{Z}$! W $B$ przenieś $1$ na lewą stronę i sprowadź do wspólnego mianownika (nie mnożąc przez $y + 1$!).',
          },
          {
            id: 'prob-3-1-8',
            numberLabel: 'Zadanie 148',
            subtopicId: 'sub-3-1',
            subtopicTitle: 'Działania na zbiorach i iloczyn kartezjański',
            difficulty: 'srednie',
            statement:
              'Na konferencję naukową przybyło $100$ ekonomistów, z których $85$ włada językiem angielskim, $80$ — francuskim, $70$ — niemieckim, $66$ — rosyjskim. Czy wśród ekonomistów był taki, który władał wszystkimi czterema językami?',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 17 (PDF str. 8)',
            hint: 'Zamiast liczyć znających języki, policz ilu ekonomistów NIE zna każdego z języków ($15, 20, 30, 34$) i zsumuj te braki! Porównaj sumę braków ze $100$.',
          },
          {
            id: 'prob-3-1-9',
            numberLabel: 'Zadanie 145',
            subtopicId: 'sub-3-1',
            subtopicTitle: 'Działania na zbiorach i iloczyn kartezjański',
            difficulty: 'trudne',
            statement:
              'Zinterpretuj geometrycznie iloczyn kartezjański: \\[A \\times B, \\quad \\text{gdy } A = \\left\\{x \\in \\mathbb{R} : \\frac{3 - |x - 1|}{-x^2 - 2x - 1} \\le 0\\right\\}, \\quad B = \\left\\{x \\in \\mathbb{Z} : \\log_{\\frac{1}{2}}(x^2 + 5x + 6) \\ge -1\\right\\}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 17 (PDF str. 8)',
            hint: 'Zauważ, że mianownik w $A$ to $-(x + 1)^2$, więc jest zawsze ujemny (dla $x \\neq -1$). W $B$ podstawa logarytmu to $\\frac{1}{2} < 1$, więc odwróć znak nierówności i pamiętaj o dziedzinie $x^2 + 5x + 6 > 0$!',
          },
          {
            id: 'prob-3-1-10',
            numberLabel: 'Zadanie 147',
            subtopicId: 'sub-3-1',
            subtopicTitle: 'Działania na zbiorach i iloczyn kartezjański',
            difficulty: 'trudne',
            statement:
              'O studiujących biologię, chemię, fizykę i matematykę na pewnym uniwersytecie wiadomo, że:\n- wszyscy studiujący fizykę studiują również chemię,\n- nikt nie studiuje jednocześnie biologii i fizyki,\n- wszyscy, którzy nie studiują matematyki, nie studiują również fizyki,\n- nie ma studentek matematyki,\n- nie ma takich studentów biologii, którzy nie studiują równocześnie chemii.\nCo można powiedzieć o płci i studiowanych przez nich innych fakultetach w wypadku: a) studentów fizyki, b) studentów biologii?',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 17 (PDF str. 8)',
            hint: 'Zapisz każde zdanie jako zawieranie się zbiorów ($F \\subset C$, $B \\cap F = \\emptyset$, $M\' \\subset F\' \\iff F \\subset M$, $M \\cap K = \\emptyset$, $B \\subset C$) i połącz je w łańcuchy.',
          },
        ],
      },
      {
        id: 'sub-3-2',
        code: '3.2',
        title: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
        sourceRefs: [
          'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 5–7)',
          'wszystkie_zadania_matematykas.pdf (str. 5–7, 9, zad. 1–37)',
        ],
        theory: {
          oCoChodzi:
            '**Relacja** to po prostu zasada (warunek), która łączy pewne pary elementów ze zbioru — na przykład „$x$ mieszka w tym samym mieście co $y$”, „$x \\le y$” albo „$3$ dzieli $x - y$”. Zapis $xRy$ czytamy po ludzku: **„$x$ jest w relacji $R$ z $y$”**.',
          wyjasnienieOdPodstaw: [
            '**Zwrotność**: każdy element jest w relacji **sam ze sobą** ($\\forall x: xRx$). Przykład: każdy urodził się w tym samym miesiącu co on sam — zwrotna. Ale „$x < y$” nie jest zwrotna, bo nieprawda, że $2 < 2$.',
            '**Przeciwzwrotność (antyzwrotność)**: żaden element NIE jest w relacji sam ze sobą ($\\forall x: \\neg(xRx)$), np. „$x$ jest młodszy od $y$”.',
            '**Symetria**: jeśli relacja działa w jedną stronę ($xRy$), to **musi** działać też w drugą ($yRx$). Jak „być rodzeństwem” albo „$x + y = 7$”.',
            '**Antysymetria (słaba)**: jeśli jednocześnie $xRy$ ORAZ $yRx$, to musi być $x = y$. Dla dwóch różnych elementów strzałka nie może iść w obie strony! Przykład: $x \\le y$ (bo jeśli $x \\le y$ i $y \\le x$, to na pewno $x = y$).',
            '**Przechodniość**: jeśli $xRy$ oraz $yRz$, to zawsze $xRz$ („znajomy mojego znajomego jest moim znajomym”).',
            '**Relacja równoważności (skrót ZSP)** = **Z**wrotna + **S**ymetryczna + **P**rzechodnia. Taka relacja idealnie dzieli cały zbiór na rozłączne „szufladki” zwane **klasami abstrakcji** $[a] = \\{x \\in X : xRa\\}$. Na przykład relacja „urodzić się w tym samym miesiącu” dzieli wszystkich ludzi na 12 szufladek: Styczeń, Luty, ..., Grudzień!',
            '**Relacja częściowego porządku (skrót ZAP)** = **Z**wrotna + **A**ntysymetryczna + **P**rzechodnia (np. $\\le$ albo podzielność $x \\mid y$ w $\\mathbb{N}_+$).',
          ],
          wzory: [
            {
              label: 'Formalne definicje własności relacji R ⊂ X × X',
              latex:
                '\\begin{aligned} \\text{Zwrotna:} &\\quad \\forall_{x \\in X}\\; xRx \\\\ \\text{Symetryczna:} &\\quad \\forall_{x,y \\in X}\\; (xRy \\Rightarrow yRx) \\\\ \\text{Antysymetryczna:} &\\quad \\forall_{x,y \\in X}\\; \\bigl((xRy \\land yRx) \\Rightarrow x = y\\bigr) \\\\ \\text{Przechodnia:} &\\quad \\forall_{x,y,z \\in X}\\; \\bigl((xRy \\land yRz) \\Rightarrow xRz\\bigr) \\end{aligned}',
              symbolsExplanation:
                'Jeśli warunek jest prawdziwy dla wszystkich elementów z $X$, własność zachodzi. Aby pokazać, że własność **NIE zachodzi**, wystarczy wskazać JEDEN konkretny kontrprzykład na liczbach!',
            },
            {
              label: 'Klasa abstrakcji elementu a (dla relacji równoważności)',
              latex: '[a]_R = \\{x \\in X : xRa\\}',
              symbolsExplanation:
                'To zbiór wszystkich elementów $x$ ze zbioru $X$, które są w relacji $R$ z wybranym reprezentantem $a$.',
            },
          ],
          przyklady: [
            {
              title: 'Relacja podzielności różnicy (pewniak kolokwialny)',
              problem: 'W zbiorze $\\mathbb{Z}$ zbadaj, czy relacja $xRy \\iff 3 \\mid (x - y)$ jest relacją równoważności i wyznacz klasę abstrakcji $[1]$.',
              steps: [
                '**Zwrotność**: dla dowolnego $x \\in \\mathbb{Z}$ mamy $x - x = 0 = 3 \\cdot 0$, więc $3 \\mid (x - x)$. Relacja jest zwrotna.',
                '**Symetria**: zakładamy $xRy$, czyli $x - y = 3k$ ($k \\in \\mathbb{Z}$). Wtedy $y - x = -(x - y) = -3k = 3 \\cdot (-k)$. Ponieważ $-k \\in \\mathbb{Z}$, $3 \\mid (y - x)$. Relacja jest symetryczna.',
                '**Przechodniość**: zakładamy $x - y = 3k$ oraz $y - z = 3m$. Dodajemy stronami: $(x - y) + (y - z) = 3k + 3m \\implies x - z = 3(k + m)$, więc $3 \\mid (x - z)$. Relacja jest przechodnia.',
                '**Klasa abstrakcji $[1]$**: szukamy wszystkich $x \\in \\mathbb{Z}$ takich, że $3 \\mid (x - 1)$, czyli $x - 1 = 3k \\implies x = 3k + 1$. Zatem $[1] = \\{\\dots, -5, -2, 1, 4, 7, \\dots\\}$.',
              ],
            },
          ],
          kiedyStosujemy: [
            'Gdy w zadaniu masz „Zbadaj własności relacji” — sprawdzasz po kolei: zwrotność, przeciwzwrotność, symetrię, antysymetrię, przechodniość (i ewentualnie spójność).',
            'Gdy w zadaniu pytają „Czy relacja jest relacją równoważności? Jeśli tak, wyznacz jej klasy abstrakcji” — sprawdzasz pakiet ZSP (Zwrotna + Symetryczna + Przechodnia).',
          ],
          coZapamietac: [
            'Dowód, że własność ZACHODZI = ogólny rachunek na literkach $x, y, z$.',
            'Dowód, że własność NIE ZACHODZI = **JEDEN konkretny kontrprzykład na liczbach** (np. $x = 1, y = 2$)!',
            '**Antysymetryczna $\\neq$ Niesymetryczna!** Relacja równości $x = y$ jest jednocześnie symetryczna I antysymetryczna, a inne relacje mogą nie być ani symetryczne, ani antysymetryczne.',
          ],
          protipy: [
            'Na grafie relacji: zwrotność = przy każdym wierzchołku jest pętelka; symetria = każda strzałka ma drugą powrotną w przeciwną stronę.',
            'Na wykresie w $\\mathbb{R}^2$: relacja jest zwrotna, jeśli cały wykres zawiera przekątną $y = x$; relacja jest symetryczna, jeśli wykres jest lustrzanie symetryczny względem prostej $y = x$!',
          ],
          najczestszeBledy: [
            'Udowadnianie, że własność ZACHODZI na jednym przykładzie liczbowym — przykład może tylko obalić własność, nigdy jej nie dowodzi!',
            'Zapominanie, że $0$ dzieli się przez każdą niezerową liczbę całkowitą ($d \\mid 0$, bo $0 = d \\cdot 0$).',
          ],
        },
        problems: [
          {
            id: 'prob-3-2-1',
            numberLabel: 'Zadanie 1',
            subtopicId: 'sub-3-2',
            subtopicTitle: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
            difficulty: 'latwe',
            statement:
              'Wyznacz wszystkie elementy relacji $S \\subset A \\times B$, gdzie: \\[A = \\{\\text{Warszawa},\\; \\text{Berlin},\\; \\text{Praga},\\; \\text{Kutno},\\; \\text{Wiedeń}\\}\\] \\[B = \\{\\text{Rosja},\\; \\text{Niemcy},\\; \\text{Polska},\\; \\text{Czechy},\\; \\text{Litwa}\\}\\] oraz $xSy \\iff \\text{„}x \\text{ jest stolicą } y\\text{”}$.',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 43 (PDF str. 6)',
            hint: 'Sprawdź dla każdego miasta ze zbioru $A$, czy jego kraj znajduje się w zbiorze $B$ (uwaga: Austrii nie ma w $B$, a Kutno nie jest stolicą!).',
          },
          {
            id: 'prob-3-2-2',
            numberLabel: 'Zadanie 2',
            subtopicId: 'sub-3-2',
            subtopicTitle: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
            difficulty: 'latwe',
            statement:
              'Wyznacz wszystkie elementy relacji $S \\subset A \\times B$, gdzie: \\[A = \\{0, 1, 2, 3, 4, 5\\}, \\qquad B = \\{123, 27, 0, 5, 18, 7244, 32548, 1111, 252\\}\\] oraz $xSy \\iff \\text{„}y \\text{ ma } x \\text{ cyfr”}$.',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 43 (PDF str. 6)',
            hint: 'Policz liczbę cyfr każdej liczby w zbiorze $B$ (pamiętaj, że $0$ ma $1$ cyfrę!) i utwórz pary $(\\text{liczba cyfr},\\; y)$.',
          },
          {
            id: 'prob-3-2-3',
            numberLabel: 'Zadanie 8',
            subtopicId: 'sub-3-2',
            subtopicTitle: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
            difficulty: 'latwe',
            statement:
              'Narysuj graf i zbadaj własności relacji $S$ określonej na zbiorze $A = \\{-4, -2, 0, 2, 3, 4, 5, 7, 9\\}$ wzorem: \\[xSy \\iff x + y = 7\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 44 (PDF str. 6)',
            hint: 'Wypisz najpierw wszystkie pary $(x, y)$ z $A \\times A$, których suma wynosi $7$ (np. $(-2, 9), (9, -2), (0, 7), (7, 0), (2, 5), (5, 2), (3, 4), (4, 3)$). Sprawdź, czy jakakolwiek liczba ze zbioru daje z samą sobą $7$.',
          },
          {
            id: 'prob-3-2-4',
            numberLabel: 'Zadanie 13',
            subtopicId: 'sub-3-2',
            subtopicTitle: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
            difficulty: 'latwe',
            statement:
              'Zastanów się nad własnościami (zwrotność, symetria, antysymetria, przechodniość) relacji pokrewieństwa $R \\subset L^2$ określonej na zbiorze ludzi $L$: \\[xRy \\iff \\text{„}x \\text{ jest spokrewniony z } y\\text{”}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 45 (PDF str. 7)',
            hint: 'Zastanów się nad przechodniością: dziecko jest spokrewnione z mamą i z tatą — ale czy mama jest spokrewniona z tatą?',
          },
          {
            id: 'prob-3-2-5',
            numberLabel: 'Zadanie 9',
            subtopicId: 'sub-3-2',
            subtopicTitle: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
            difficulty: 'srednie',
            statement:
              'Narysuj graf i zbadaj, jakie własności ma relacja $S \\subset A \\times A$, gdzie: \\[A = \\{-3, -2, -1, 0, 2, 3\\} \\quad \\text{i} \\quad xSy \\iff x + y \\le xy\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 44 (PDF str. 6)',
            hint: 'Sprawdź zwrotność dla $x = 0$ ($0 \\le 0$) i dla każdego innego elementu z $A$ (uwaga: $1$ nie ma w zbiorze $A$!). Zauważ, że $x + y$ i $xy$ są przemienne, więc symetria wychodzi za darmo.',
          },
          {
            id: 'prob-3-2-6',
            numberLabel: 'Zadanie 19',
            subtopicId: 'sub-3-2',
            subtopicTitle: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
            difficulty: 'srednie',
            statement:
              'Zbadaj własności poniższej relacji. Jeśli jest relacją równoważności, wyznacz jej klasy równoważności (przyjmij kolejno $d = 1, 2, 3, 4, 5$): \\[\\rho_d \\subset \\mathbb{Z}^2, \\qquad n\\,\\rho_d\\,m \\iff d \\mid (n - m)\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 45 (PDF str. 7)',
            hint: 'To uogólnienie zadania z Kompendium! Sprawdź zwrotność ($n - n = 0$), symetrię ($m - n = -(n - m)$) i przechodniość (dodawanie stronami). Dla ustalonego $d$ dostaniesz dokładnie $d$ klas równoważności (reszty z dzielenia przez $d$: $[0], [1], \\dots, [d-1]$).',
          },
          {
            id: 'prob-3-2-7',
            numberLabel: 'Zadanie 23',
            subtopicId: 'sub-3-2',
            subtopicTitle: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
            difficulty: 'srednie',
            statement:
              'Zbadaj własności poniższej relacji. Jeśli jest relacją równoważności, wyznacz jej klasy równoważności: \\[S \\subset \\mathbb{R}^2, \\qquad xSy \\iff xy > 0\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 45 (PDF str. 7)',
            hint: 'Uwaga na pułapkę ze zwrotnością! Sprawdź $x = 0$: czy $0 \\cdot 0 > 0$? NIE! Dlatego na całym $\\mathbb{R}$ relacja NIE jest zwrotna (w przeciwieństwie do zadania 26 na $\\mathbb{R} \\setminus \\{0\\}$!).',
          },
          {
            id: 'prob-3-2-8',
            numberLabel: 'Zadanie 30',
            subtopicId: 'sub-3-2',
            subtopicTitle: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
            difficulty: 'srednie',
            statement:
              'Relacja $S$ jest określona na zbiorze liczb rzeczywistych ($S \\subset \\mathbb{R}^2$) wzorem: \\[xSy \\iff x^2 = y^2\\] Zbadaj jej własności, sprawdź czy jest relacją równoważności i narysuj jej wykres.',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 46 (PDF str. 9)',
            hint: 'Równanie $x^2 = y^2$ znaczy $y = x$ lub $y = -x$ (dwie przekątne tworzące krzyż X w układzie współrzędnych). Klasa abstrakcji dowolnej liczby $a \\neq 0$ to dwuelementowy zbiór $\\{-a, a\\}$, a klasa zera to $\\{0\\}$.',
          },
          {
            id: 'prob-3-2-9',
            numberLabel: 'Zadanie 27',
            subtopicId: 'sub-3-2',
            subtopicTitle: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
            difficulty: 'trudne',
            statement:
              'Wykaż, że relacja symetryczna, przechodnia i antyzwrotna (przeciwzwrotna) jest relacją pustą (tzn. nie istnieje żadna para elementów należących do tej relacji).',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 45 (PDF str. 7)',
            hint: 'Użyj dowodu nie wprost: załóż, że istnieje choć jedna para $(a, b)$ spełniająca $aRb$. Z symetrii masz $bRa$. Z przechodniości połącz $aRb$ i $bRa$ — co otrzymasz i z czym to jest sprzeczne?',
          },
          {
            id: 'prob-3-2-10',
            numberLabel: 'Zadanie 33',
            subtopicId: 'sub-3-2',
            subtopicTitle: 'Relacje, ich własności, relacje równoważności i klasy abstrakcji',
            difficulty: 'trudne',
            statement:
              'Czy relacja $S$ jest relacją równoważności? Jeśli tak, wyznacz jej klasy równoważności: \\[S \\subset \\mathbb{Z}^2, \\qquad xSy \\iff 4 \\mid (x^2 - y^2)\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 46 (PDF str. 9)',
            hint: 'Sprawdź ZSP tak jak przy dzieleniu różnicy. Aby wyznaczyć klasy abstrakcji, sprawdź jaką resztę z dzielenia przez $4$ daje $x^2$ dla liczb parzystych ($2k \\implies 4k^2$, reszta $0$) i dla liczb nieparzystych ($2k+1 \\implies 4k^2+4k+1$, reszta $1$). Ile więc będzie klas abstrakcji?',
          },
        ],
      },
    ],
  },
  {
    id: 'topic-4-wektory',
    order: 4,
    title: '4. Przestrzenie liniowe i niezależność wektorów',
    shortDescription:
      'Kombinacje liniowe wektorów oraz badanie liniowej niezależności/zależności metodą układu równań, wyznacznika i rzędu macierzy.',
    subtopics: [
      {
        id: 'sub-4-1',
        code: '4.1',
        title: 'Kombinacja liniowa i liniowa niezależność wektorów',
        sourceRefs: [
          'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 7–8)',
          'wszystkie_zadania_matematykas.pdf (str. 9–10, zad. 3–15)',
        ],
        theory: {
          oCoChodzi:
            '**Wektor** to po prostu uporządkowana paczka liczb, np. $\\begin{bmatrix} 1 \\\\ 2 \\\\ -3 \\end{bmatrix}$ (jak przepis na koktajl: $1$ miarka pierwszego składnika, $2$ drugiego, $-3$ trzeciego). Pytanie **„czy wektor $v$ jest kombinacją liniową wektorów $v_1, v_2$?”** znaczy: *„czy da się ulepić $v$, mnożąc $v_1$ i $v_2$ przez jakieś liczby i dodając je do siebie?”*. A pytanie **„czy wektory są liniowo niezależne?”** znaczy: *„czy każdy wektor wnosi coś naprawdę nowego, czy może któryś jest zbędnym dublem ulepionym z pozostałych?”*.',
          wyjasnienieOdPodstaw: [
            '**Kombinacja liniowa**: mówimy, że wektor $v$ jest kombinacją liniową wektorów $v_1, v_2, \\dots, v_k$, jeśli istnieją takie liczby (wagi) $\\alpha_1, \\alpha_2, \\dots, \\alpha_k \\in \\mathbb{R}$, że $\\alpha_1 v_1 + \\alpha_2 v_2 + \\dots + \\alpha_k v_k = v$. Zamienia się to zawsze w zwykły układ równań liniowych — jeśli układ ma rozwiązanie, to TAK; jeśli jest sprzeczny, to NIE.',
            '**Liniowa niezależność (LNZ) z definicji**: ustawiamy równanie $\\alpha_1 v_1 + \\alpha_2 v_2 + \\dots + \\alpha_k v_k = \\mathbf{0}$ (wektor samych zer). Jeśli **jedynym** wyjściem jest wyzerowanie wszystkich wag ($\\alpha_1 = \\alpha_2 = \\dots = \\alpha_k = 0$), to wektory są **liniowo niezależne (LNZ)**.',
            '**Liniowa zależność (LZ)**: jeśli da się uzyskać wektor zerowy, biorąc chociaż jedną wagę różną od zera (np. $2v_1 + v_2 - v_3 = \\mathbf{0}$), to wektory są **liniowo zależne (LZ)** — jeden z nich jest kombinacją pozostałych.',
            '**Szybki test macierzowy (NAJLEPSZY NA KOLOKWIUM!)**: wpisujesz podane wektory jako kolumny (albo wiersze) jednej macierzy $A$:\n- **Przypadek 1 (macierz kwadratowa — tyle samo wektorów co współrzędnych, np. 3 wektory w $\\mathbb{R}^3$):** liczysz wyznacznik $\\det A$. Jeśli $\\det A \\neq 0 \\implies$ wektory są **liniowo niezależne (LNZ)**. Jeśli $\\det A = 0 \\implies$ są **liniowo zależne (LZ)**!\n- **Przypadek 2 (macierz prostokątna, np. 3 wektory w $\\mathbb{R}^4$):** liczysz rząd macierzy $\\operatorname{rz}(A)$ metodą schodkową Gaussa. Jeśli $\\operatorname{rz}(A) = \\text{liczba wektorów} \\implies$ **LNZ**; jeśli $\\operatorname{rz}(A) < \\text{liczba wektorów} \\implies$ **LZ**.',
          ],
          wzory: [
            {
              label: 'Definicja kombinacji liniowej i liniowej niezależności',
              latex:
                '\\begin{aligned} \\text{Kombinacja liniowa:} &\\quad \\alpha_1 v_1 + \\alpha_2 v_2 + \\dots + \\alpha_k v_k = v \\\\ \\text{Liniowa niezależność:} &\\quad \\alpha_1 v_1 + \\dots + \\alpha_k v_k = \\mathbf{0} \\implies \\alpha_1 = \\alpha_2 = \\dots = \\alpha_k = 0 \\end{aligned}',
              symbolsExplanation:
                '$v_1, \\dots, v_k$ to dane wektory, $\\alpha_1, \\dots, \\alpha_k \\in \\mathbb{R}$ to szukane liczby rzeczywiste (skalary/wagi), a $\\mathbf{0}$ to wektor złożony z samych zer.',
            },
            {
              label: 'Szybki test wyznacznikowy (dla n wektorów w ℝⁿ)',
              latex:
                '\\begin{aligned} \\det A \\neq 0 &\\iff \\text{wektory są liniowo niezależne (LNZ)} \\\\ \\det A = 0 &\\iff \\text{wektory są liniowo zależne (LZ)} \\end{aligned}',
              symbolsExplanation:
                '$A$ to macierz kwadratowa $n \\times n$ utworzona przez wpisanie wektorów obok siebie jako kolumn (lub jeden pod drugim jako wierszy).',
            },
          ],
          przyklady: [
            {
              title: 'Badanie niezależności 3 wektorów w ℝ³ za pomocą wyznacznika',
              problem: 'Zbadaj liniową niezależność wektorów $v_1 = \\begin{bmatrix} 1 \\\\ 2 \\\\ 1 \\end{bmatrix}$, $v_2 = \\begin{bmatrix} 0 \\\\ 1 \\\\ 3 \\end{bmatrix}$, $v_3 = \\begin{bmatrix} 2 \\\\ 5 \\\\ 5 \\end{bmatrix}$ w $\\mathbb{R}^3$.',
              steps: [
                'Mamy $3$ wektory w przestrzeni $\\mathbb{R}^3$ — tworzą macierz kwadratową $3 \\times 3$, więc liczymy wyznacznik: \\[\\det A = \\begin{vmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 3 \\\\ 2 & 5 & 5 \\end{vmatrix}\\]',
                'Regułą Sarrusa liczymy plusy: $1\\cdot 1\\cdot 5 + 2\\cdot 3\\cdot 2 + 1\\cdot 0\\cdot 5 = 5 + 12 + 0 = 17$.',
                'Liczymy minusy: $1\\cdot 1\\cdot 2 + 1\\cdot 3\\cdot 5 + 2\\cdot 0\\cdot 5 = 2 + 15 + 0 = 17$.',
                'Odejmujemy: $\\det A = 17 - 17 = 0$. Skoro wyznacznik wynosi $0$, wektory są **liniowo zależne** (faktycznie $2v_1 + v_2 = v_3$).',
              ],
            },
          ],
          kiedyStosujemy: [
            'Gdy masz $k > n$ wektorów w $\\mathbb{R}^n$ (np. 3 wektory w $\\mathbb{R}^2$ albo 4 wektory w $\\mathbb{R}^3$) — NIE musisz nic liczyć! Zawsze są **liniowo zależne**.',
            'Gdy masz dokładnie $n$ wektorów w $\\mathbb{R}^n$ — najszybszy jest wyznacznik $\\det A$.',
            'Gdy masz mniej wektorów niż współrzędnych (np. 3 wektory w $\\mathbb{R}^4$) — wyznacznik NIE istnieje! Wtedy rozwiązuj układ z $\\alpha_1, \\alpha_2, \\alpha_3$ albo policz rząd macierzy metodą schodkową.',
          ],
          coZapamietac: [
            'Wektor zerowy wśród wektorów = od razu **liniowo zależne** (bez obliczeń!).',
            'Więcej wektorów niż wymiar przestrzeni (np. $4$ wektory w $\\mathbb{R}^3$) = zawsze **liniowo zależne** (bez obliczeń!).',
            'Dla macierzy kwadratowej: $\\det A \\neq 0 \\iff$ LNZ, $\\det A = 0 \\iff$ LZ.',
          ],
          protipy: [
            'Jeśli masz tylko **dwa wektory**, sprawdź od razu w pamięci, czy jeden powstaje z drugiego przez pomnożenie przez jakąś liczbę (czy są proporcjonalne). Jeśli tak — są LZ; jeśli nie — są LNZ!',
            'Zanim zaczniesz liczyć wyznacznik, rzuć okiem czy któryś wektor nie jest w oczywisty sposób sumą dwóch pozostałych (np. $v_1 + v_2 = v_3$ — w zadaniu 9 i 11 widać to w 2 sekundy!).',
          ],
          najczestszeBledy: [
            'Próba liczenia wyznacznika z macierzy prostokątnej (np. $3$ wektory w $\\mathbb{R}^4$ dają macierz $4 \\times 3$ — dla niej wyznacznik NIE istnieje!).',
            'Mylenie wyniku $\\det A = 0$ z niezależnością — zapamiętaj: **ZERO = Zależne** (obie zaczynają się na literę **Z**!).',
          ],
        },
        problems: [
          {
            id: 'prob-4-1-1',
            numberLabel: 'Zadanie 3',
            subtopicId: 'sub-4-1',
            subtopicTitle: 'Kombinacja liniowa i liniowa niezależność wektorów',
            difficulty: 'latwe',
            statement:
              'Sprawdź, czy wektor $v$ jest kombinacją liniową układu wektorów $S = (v_1, v_2)$ w $V = \\mathbb{R}^4$: \\[v_1 = \\begin{bmatrix} -1 \\\\ 1 \\\\ 1 \\\\ 3 \\end{bmatrix}, \\qquad v_2 = \\begin{bmatrix} 2 \\\\ 1 \\\\ -1 \\\\ 2 \\end{bmatrix}, \\qquad v = \\begin{bmatrix} 1 \\\\ -1 \\\\ 1 \\\\ 1 \\end{bmatrix}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 24 (PDF str. 10)',
            hint: 'Zapisz równanie $\\alpha_1 v_1 + \\alpha_2 v_2 = v$, rozpisz je na 4 proste równania ze współrzędnych i sprawdź, czy liczby $\\alpha_1, \\alpha_2$ wyliczone z dwóch równań pasują też do pozostałych!',
            solution: {
              krok1CoMowiZadanie:
                'Mamy sprawdzić, czy istnieją dwie liczby rzeczywiste $\\alpha_1$ i $\\alpha_2$, dzięki którym po pomnożeniu wektora $v_1$ przez $\\alpha_1$, wektora $v_2$ przez $\\alpha_2$ i dodaniu ich do siebie otrzymamy dokładnie wektor $v$.',
              krok2CoWiemy: [
                'Mamy dane wektory kolumnowe w przestrzeni $\\mathbb{R}^4$: $v_1 = \\begin{bmatrix} -1 \\\\ 1 \\\\ 1 \\\\ 3 \\end{bmatrix}$, $v_2 = \\begin{bmatrix} 2 \\\\ 1 \\\\ -1 \\\\ 2 \\end{bmatrix}$ oraz wektor docelowy $v = \\begin{bmatrix} 1 \\\\ -1 \\\\ 1 \\\\ 1 \\end{bmatrix}$.',
                'Dwa wektory są równe wtedy i tylko wtedy, gdy zgadzają się wszystkie cztery ich współrzędne (pierwsza z pierwszą, druga z drugą itd.).',
              ],
              krok3CoObliczyc:
                'Szukamy liczb $\\alpha_1, \\alpha_2 \\in \\mathbb{R}$ spełniających równanie $\\alpha_1 v_1 + \\alpha_2 v_2 = v$, albo pokazujemy, że takie liczby nie istnieją.',
              krok4JakZaczynamy:
                'Zapisujemy równanie wektorowe z niewiadomymi $\\alpha_1, \\alpha_2$ i rozpisujemy je wiersz po wierszu na układ 4 równań liniowych.',
              krok5Rozwiazanie: [
                {
                  stepNumber: 1,
                  title: 'Zapisanie równania wektorowego',
                  whatAndWhy:
                    'Podstawiamy konkretne wektory do definicji kombinacji liniowej $\\alpha_1 v_1 + \\alpha_2 v_2 = v$.',
                  mathLatex:
                    '\\alpha_1 \\begin{bmatrix} -1 \\\\ 1 \\\\ 1 \\\\ 3 \\end{bmatrix} + \\alpha_2 \\begin{bmatrix} 2 \\\\ 1 \\\\ -1 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ -1 \\\\ 1 \\\\ 1 \\end{bmatrix}',
                  resultSummary: 'Każdy z czterech wierszy daje osobne równanie dla $\\alpha_1$ i $\\alpha_2$.',
                },
                {
                  stepNumber: 2,
                  title: 'Ułożenie układu 4 równań',
                  whatAndWhy:
                    'Mnożymy każdą współrzędną wektora $v_1$ przez $\\alpha_1$, każdą współrzędną $v_2$ przez $\\alpha_2$, dodajemy i przyrównujemy do odpowiadającej współrzędnej wektora $v$.',
                  mathLatex:
                    '\\begin{cases} -\\alpha_1 + 2\\alpha_2 = 1 & (1) \\\\ \\alpha_1 + \\alpha_2 = -1 & (2) \\\\ \\alpha_1 - \\alpha_2 = 1 & (3) \\\\ 3\\alpha_1 + 2\\alpha_2 = 1 & (4) \\end{cases}',
                  resultSummary: 'Mamy prosty układ 4 równań z tylko 2 niewiadomymi.',
                },
                {
                  stepNumber: 3,
                  title: 'Wyznaczenie α₁ i α₂ z równań (2) i (3)',
                  whatAndWhy:
                    'Równania (2) i (3) są najprostsze — dodajemy je stronami, dzięki czemu $+\\alpha_2$ i $-\\alpha_2$ od razu się skracają!',
                  mathLatex:
                    '\\begin{aligned} (\\alpha_1 + \\alpha_2) + (\\alpha_1 - \\alpha_2) &= -1 + 1 \\\\ 2\\alpha_1 &= 0 \\implies \\alpha_1 = 0 \\end{aligned}',
                  resultSummary: 'Otrzymaliśmy $\\alpha_1 = 0$.',
                },
                {
                  stepNumber: 4,
                  title: 'Obliczenie α₂ z równania (2)',
                  whatAndWhy:
                    'Wstawiamy $\\alpha_1 = 0$ do równania (2): $0 + \\alpha_2 = -1$.',
                  mathLatex: '\\alpha_2 = -1',
                  resultSummary: 'Jedyna możliwa para kandydatów to $\\alpha_1 = 0$ i $\\alpha_2 = -1$.',
                },
                {
                  stepNumber: 5,
                  title: 'Sprawdzenie w równaniu (1)',
                  whatAndWhy:
                    'Aby układ miał rozwiązanie, para $(\\alpha_1, \\alpha_2) = (0, -1)$ MUSI spełniać wszystkie 4 równania. Sprawdzamy równanie (1): $-\\alpha_1 + 2\\alpha_2 = 1$.',
                  mathLatex: '-0 + 2 \\cdot (-1) = -2 \\neq 1 \\quad (\\text{SPRZECZNOŚĆ!})',
                  resultSummary: 'Lewa strona daje $-2$, a prawa wynosi $1$ — układ jest sprzeczny!',
                },
              ],
              krok6OdpowiedzKoncowa:
                'Układ równań jest sprzeczny, więc wektor $v$ **NIE jest kombinacją liniową** układu wektorów $S = (v_1, v_2)$.',
              krok7PoChlopsku:
                'Żeby dopasować drugą i trzecią współrzędną wektora $v$, musielibyśmy wziąć $0$ razy pierwszy wektor i $-1$ razy drugi wektor. Ale wtedy na pierwszej współrzędnej wychodzi nam $-2$ zamiast $1$. Nie da się więc ulepić $v$ z $v_1$ i $v_2$.',
              krok8Protip:
                'Gdy masz więcej równań niż niewiadomych, wyznacz niewiadome z dwóch najprostszych równań i **zawsze** podstaw je do wszystkich pozostałych równań! Wystarczy jedna sprzeczność, żeby zakończyć zadanie odpowiedzią NIE.',
            },
          },
          {
            id: 'prob-4-1-2',
            numberLabel: 'Zadanie 6',
            subtopicId: 'sub-4-1',
            subtopicTitle: 'Kombinacja liniowa i liniowa niezależność wektorów',
            difficulty: 'latwe',
            statement:
              'Zbadaj, czy w przestrzeni $V = \\mathbb{R}^2$ podane wektory są liniowo niezależne: \\[v_1 = \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix}, \\qquad v_2 = \\begin{bmatrix} 1 \\\\ 4 \\end{bmatrix}, \\qquad v_3 = \\begin{bmatrix} 3 \\\\ 2 \\end{bmatrix}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 24 (PDF str. 10)',
            hint: 'Policz ile jest wektorów ($3$), a jaki jest wymiar przestrzeni $\\mathbb{R}^2$ ($2$). Czy w $\\mathbb{R}^2$ mogą istnieć 3 wektory liniowo niezależne?',
          },
          {
            id: 'prob-4-1-3',
            numberLabel: 'Zadanie 8',
            subtopicId: 'sub-4-1',
            subtopicTitle: 'Kombinacja liniowa i liniowa niezależność wektorów',
            difficulty: 'latwe',
            statement:
              'Zbadaj, czy w przestrzeni $V = \\mathbb{R}^3$ podane wektory są liniowo niezależne: \\[v_1 = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad v_2 = \\begin{bmatrix} 1 \\\\ 3 \\\\ 0 \\end{bmatrix}, \\qquad v_3 = \\begin{bmatrix} 1 \\\\ 3 \\\\ 5 \\end{bmatrix}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 24 (PDF str. 10)',
            hint: 'Wpisz wektory jako kolumny macierzy $3 \\times 3$. Zauważ, że pod główną przekątną stoją same zera (macierz trójkątna!) — jej wyznacznik to iloczyn liczb na przekątnej!',
            solution: {
              krok1CoMowiZadanie:
                'Mamy sprawdzić, czy trzy podane wektory z przestrzeni $\\mathbb{R}^3$ są liniowo niezależne (czy żaden nie jest zbędną kombinacją pozostałych).',
              krok2CoWiemy: [
                'Mamy $3$ wektory, z których każdy ma $3$ współrzędne: $v_1 = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\end{bmatrix}$, $v_2 = \\begin{bmatrix} 1 \\\\ 3 \\\\ 0 \\end{bmatrix}$, $v_3 = \\begin{bmatrix} 1 \\\\ 3 \\\\ 5 \\end{bmatrix}$.',
                'Ponieważ liczba wektorów ($3$) równa się liczbie współrzędnych ($3$), możemy ułożyć z nich macierz kwadratową $3 \\times 3$ i policzyć jej wyznacznik.',
              ],
              krok3CoObliczyc:
                'Musimy obliczyć $\\det A$ i na podstawie tego, czy jest różny od zera, rozstrzygnąć o liniowej niezależności wektorów.',
              krok4JakZaczynamy:
                'Wpisujemy wektory $v_1, v_2, v_3$ jako kolejne kolumny macierzy $A$ i sprawdzamy kształt tej macierzy.',
              krok5Rozwiazanie: [
                {
                  stepNumber: 1,
                  title: 'Zbudowanie macierzy z wektorów',
                  whatAndWhy:
                    'Ustawiamy wektory $v_1, v_2, v_3$ obok siebie jako kolumny macierzy kwadratowej $A$ wymiaru $3 \\times 3$.',
                  mathLatex: 'A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 0 & 3 & 3 \\\\ 0 & 0 & 5 \\end{bmatrix}',
                  resultSummary: 'Otrzymaliśmy macierz górnotrójkątną (pod główną przekątną są same zera).',
                },
                {
                  stepNumber: 2,
                  title: 'Obliczenie wyznacznika macierzy trójkątnej',
                  whatAndWhy:
                    'Dla każdej macierzy trójkątnej wyznacznik jest równy po prostu iloczynowi elementów na głównej przekątnej ($1$, $3$ i $5$).',
                  mathLatex: '\\det A = \\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & 3 & 3 \\\\ 0 & 0 & 5 \\end{vmatrix} = 1 \\cdot 3 \\cdot 5 = 15',
                  resultSummary: 'Wyznacznik wynosi $15$, czyli $\\det A \\neq 0$.',
                },
                {
                  stepNumber: 3,
                  title: 'Wyciągnięcie wniosku z kryterium wyznacznikowego',
                  whatAndWhy:
                    'Ponieważ $\\det A = 15 \\neq 0$, równanie $\\alpha_1 v_1 + \\alpha_2 v_2 + \\alpha_3 v_3 = \\mathbf{0}$ ma wyłącznie zerowe rozwiązanie $\\alpha_1 = \\alpha_2 = \\alpha_3 = 0$.',
                  mathLatex: '\\det A = 15 \\neq 0 \\implies \\text{wektory } v_1, v_2, v_3 \\text{ są liniowo niezależne}',
                  resultSummary: 'Wektory są liniowo niezależne.',
                },
              ],
              krok6OdpowiedzKoncowa:
                'Podane wektory $v_1, v_2, v_3$ są **liniowo niezależne** (ponieważ $\\det A = 15 \\neq 0$).',
              krok7PoChlopsku:
                'Trzeci wektor jako jedyny ma niezerową trzecią współrzędną ($5$), więc nie da się go zrobić z dwóch pierwszych. Drugi jako jedyny spośród pierwszych dwóch ma drugą współrzędną ($3$), więc nie zrobisz go z pierwszego. Każdy wnosi nowy kierunek!',
              krok8Protip:
                'Gdy widzisz dużo zer na dole wektorów, ustaw je w macierz — jeśli dostaniesz macierz trójkątną bez zer na przekątnej, wyznacznik policzysz w głowie w 2 sekundy!',
            },
          },
          {
            id: 'prob-4-1-4',
            numberLabel: 'Zadanie 9',
            subtopicId: 'sub-4-1',
            subtopicTitle: 'Kombinacja liniowa i liniowa niezależność wektorów',
            difficulty: 'latwe',
            statement:
              'Zbadaj, czy w przestrzeni $V = \\mathbb{R}^3$ podane wektory są liniowo niezależne: \\[v_1 = \\begin{bmatrix} 1 \\\\ 4 \\\\ 3 \\end{bmatrix}, \\qquad v_2 = \\begin{bmatrix} -1 \\\\ 2 \\\\ -1 \\end{bmatrix}, \\qquad v_3 = \\begin{bmatrix} 0 \\\\ 6 \\\\ 4 \\end{bmatrix}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 24 (PDF str. 10)',
            hint: 'Wpisz wektory w macierz $3 \\times 3$ i policz wyznacznik metodą Sarrusa (uważaj na trzecią współrzędną: $3 + (-1) = 2$, a w $v_3$ jest $4$, więc nie zgaduj na oko — policz dokładnie!).',
          },
          {
            id: 'prob-4-1-5',
            numberLabel: 'Zadanie 4',
            subtopicId: 'sub-4-1',
            subtopicTitle: 'Kombinacja liniowa i liniowa niezależność wektorów',
            difficulty: 'srednie',
            statement:
              'Sprawdź, czy wektor $v$ jest kombinacją liniową układu wektorów $S = (v_1, v_2, v_3)$ w $V = \\mathbb{R}^3$: \\[v_1 = \\begin{bmatrix} 2 \\\\ 3 \\\\ 5 \\end{bmatrix}, \\qquad v_2 = \\begin{bmatrix} 3 \\\\ 7 \\\\ 8 \\end{bmatrix}, \\qquad v_3 = \\begin{bmatrix} 1 \\\\ -6 \\\\ 1 \\end{bmatrix}, \\qquad v = \\begin{bmatrix} 7 \\\\ -2 \\\\ 15 \\end{bmatrix}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 24 (PDF str. 10)',
            hint: 'Zapisz układ 3 równań z niewiadomymi $\\alpha_1, \\alpha_2, \\alpha_3$ (albo zbuduj macierz rozszerzoną $[v_1\\; v_2\\; v_3 \\mid v]$ i zrób eliminację Gaussa).',
          },
          {
            id: 'prob-4-1-6',
            numberLabel: 'Zadanie 7',
            subtopicId: 'sub-4-1',
            subtopicTitle: 'Kombinacja liniowa i liniowa niezależność wektorów',
            difficulty: 'srednie',
            statement:
              'Zbadaj, czy w przestrzeni $V = \\mathbb{R}^3$ podane wektory są liniowo niezależne: \\[v_1 = \\begin{bmatrix} 1 \\\\ 0 \\\\ 1 \\end{bmatrix}, \\qquad v_2 = \\begin{bmatrix} 2 \\\\ 1 \\\\ -1 \\end{bmatrix}, \\qquad v_3 = \\begin{bmatrix} 2 \\\\ 3 \\\\ 1 \\end{bmatrix}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 24 (PDF str. 10)',
            hint: 'Zbuduj macierz kwadratową $3 \\times 3$ i policz jej wyznacznik metodą Sarrusa. Jeśli wyjdzie różny od $0$, wektory są liniowo niezależne.',
          },
          {
            id: 'prob-4-1-7',
            numberLabel: 'Zadanie 10',
            subtopicId: 'sub-4-1',
            subtopicTitle: 'Kombinacja liniowa i liniowa niezależność wektorów',
            difficulty: 'srednie',
            statement:
              'Zbadaj, czy w przestrzeni $V = \\mathbb{R}^3$ podane wektory są liniowo niezależne: \\[v_1 = \\begin{bmatrix} 2 \\\\ -7 \\\\ 2 \\end{bmatrix}, \\qquad v_2 = \\begin{bmatrix} 0 \\\\ 2 \\\\ 4 \\end{bmatrix}, \\qquad v_3 = \\begin{bmatrix} 2 \\\\ -1 \\\\ 5 \\end{bmatrix}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 24 (PDF str. 10)',
            hint: 'Zbuduj macierz $3 \\times 3$ z wektorów i policz $\\det A$ regułą Sarrusa (albo najpierw odejmij kolumnę $1$ od kolumny $3$, żeby dostać dwa zera w pierwszym wierszu!).',
          },
          {
            id: 'prob-4-1-8',
            numberLabel: 'Zadanie 12',
            subtopicId: 'sub-4-1',
            subtopicTitle: 'Kombinacja liniowa i liniowa niezależność wektorów',
            difficulty: 'srednie',
            statement:
              'Zbadaj, czy w przestrzeni $V = \\mathbb{R}^3$ podane wektory są liniowo niezależne: \\[v_1 = \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\end{bmatrix}, \\qquad v_2 = \\begin{bmatrix} 1 \\\\ 2 \\\\ 1 \\end{bmatrix}, \\qquad v_3 = \\begin{bmatrix} 2 \\\\ 1 \\\\ 0 \\end{bmatrix}, \\qquad v_4 = \\begin{bmatrix} 0 \\\\ 1 \\\\ 2 \\end{bmatrix}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 24 (PDF str. 10)',
            hint: 'Ile wektorów masz w zadaniu, a ile współrzędnych ma każdy z nich w $\\mathbb{R}^3$? Zastosuj twierdzenie o wymiarze przestrzeni!',
          },
          {
            id: 'prob-4-1-9',
            numberLabel: 'Zadanie 5',
            subtopicId: 'sub-4-1',
            subtopicTitle: 'Kombinacja liniowa i liniowa niezależność wektorów',
            difficulty: 'trudne',
            statement:
              'Sprawdź, czy wektor $v$ jest kombinacją liniową układu wektorów $S = (v_1, v_2, v_3)$ w $V = \\mathbb{R}^4$: \\[v_1 = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\\\ 4 \\end{bmatrix}, \\qquad v_2 = \\begin{bmatrix} 0 \\\\ 1 \\\\ -2 \\\\ 1 \\end{bmatrix}, \\qquad v_3 = \\begin{bmatrix} 3 \\\\ 1 \\\\ 0 \\\\ 5 \\end{bmatrix}, \\qquad v = \\begin{bmatrix} 4 \\\\ -1 \\\\ -8 \\\\ 1 \\end{bmatrix}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 24 (PDF str. 10)',
            hint: 'Ułóż macierz rozszerzoną $4 \\times 4$ i wyzeruj pierwszą kolumnę pod jedynką z pierwszego wiersza, żeby sprowadzić układ 4 równań z 3 niewiadomymi do postaci schodkowej.',
          },
          {
            id: 'prob-4-1-10',
            numberLabel: 'Zadanie 14',
            subtopicId: 'sub-4-1',
            subtopicTitle: 'Kombinacja liniowa i liniowa niezależność wektorów',
            difficulty: 'trudne',
            statement:
              'Zbadaj, czy w przestrzeni $V = \\mathbb{R}^4$ podane wektory są liniowo niezależne: \\[v_1 = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\\\ 1 \\end{bmatrix}, \\qquad v_2 = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\\\ 2 \\end{bmatrix}, \\qquad v_3 = \\begin{bmatrix} 1 \\\\ 1 \\\\ 2 \\\\ 2 \\end{bmatrix}, \\qquad v_4 = \\begin{bmatrix} 1 \\\\ 2 \\\\ 2 \\\\ 2 \\end{bmatrix}\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 24 (PDF str. 10)',
            hint: 'Wpisz wektory w macierz $4 \\times 4$ i odejmij od kolejnych wierszy wiersz poprzedni (albo od kolumn poprzednią kolumnę) — macierz w jednym kroku zamieni się w macierz trójkątną z jedynkami na przekątnej!',
          },
        ],
      },
    ],
  },
];
