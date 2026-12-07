import type { Topic } from '../../src/types/math.ts';

export const TOPICS_PART_1: Topic[] = [
  {
    id: 'topic-0-narzedziowka',
    order: 0,
    title: '0. Powtórka narzędziowa (Potęgi, logarytmy, wykresy, trygonometria)',
    shortDescription:
      'Absolutne podstawy rachunkowe, które pojawiają się w dziedzinach funkcji, cyklometrii, logice i przekształceniach algebraicznych.',
    subtopics: [
      {
        id: 'sub-0-1',
        code: '0.1',
        title: 'Potęgi, pierwiastki, logarytmy, wykresy i trygonometria w pigułce',
        note: 'Zgodnie z wytycznymi do Kolokwium 1 (str. 24 pliku z zadaniami): nie ma osobnych zadań z tego działu, ale te zasady są niezbędne przy innych zadaniach.',
        sourceRefs: [
          'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 1–2)',
          'wszystkie_zadania_matematykas.pdf (str. 24)',
        ],
        theory: {
          oCoChodzi:
            'To Twój „zestaw śrubokrętów” do dalszych działów. Nawet jeśli na kolokwium nie dostaniesz osobnego zadania z potęg czy logarytmów, wyskoczą one w środku zadań z cyklometrii, zbiorów (np. iloczyn kartezjański z logarytmem) albo wyznaczników z funkcjami trygonometrycznymi.',
          wyjasnienieOdPodstaw: [
            '**Potęga** $a^n$ oznacza po prostu mnożenie tej samej liczby $a$ przez siebie $n$ razy. Gdy wykładnik jest **ujemny** ($a^{-n}$), nie robi on z liczby minusa, tylko **odwraca ułamek do góry nogami**: $a^{-n} = \\frac{1}{a^n}$.',
            '**Wykładnik ułamkowy** to ukryty pierwiastek: mianownik ułamka zawsze wskakuje na „daszek” pierwiastka, czyli $x^{\\frac{m}{n}} = \\sqrt[n]{x^m}$. Przykładowo $x^{\\frac{1}{2}} = \\sqrt{x}$.',
            '**Logarytm** $\\log_a b = c$ to proste pytanie: *„Do jakiej potęgi muszę podnieść małą liczbę na dole ($a$), żeby otrzymać dużą liczbę w środku ($b$)?”*. Na przykład $\\log_2 8 = 3$, bo $2^3 = 8$.',
            '**Dziedzina logarytmu** (czyli co w ogóle wolno wpisać): podstawa na dole musi być dodatnia i różna od jedynki ($a > 0, a \\neq 1$), a liczba w środku musi być **ściśle dodatnia** ($b > 0$ — zero i minusy są zakazane!).',
            '**Funkcja wykładnicza** $a^x$ dla dodatniej podstawy zawsze daje wynik dodatni ($a^x > 0$). Gdy rozwiązujesz nierówność z potęgami lub logarytmami: jeśli podstawa $a > 1$, znak nierówności zostaje bez zmian; jeśli podstawa jest ułamkiem między $0$ a $1$ (np. $\\frac{1}{2}$), **zawsze odwracasz znak nierówności**!',
            '**Przekształcenia wykresów**: zapis $f(x - a)$ przesuwa wykres w **prawo** o $a$ (na odwrót niż podpowiada znak!), $f(x) + b$ przesuwa w górę o $b$, $-f(x)$ odbija wykres względem osi $OX$, a $|f(x)|$ odbija wszystko spod osi $OX$ nad oś $OX$.',
          ],
          wzory: [
            {
              label: 'Działania na potęgach i pierwiastkach',
              latex:
                'a^{-n} = \\frac{1}{a^n}, \\qquad x^{\\frac{m}{n}} = \\sqrt[n]{x^m}, \\qquad a^m \\cdot a^n = a^{m+n}, \\qquad \\frac{a^m}{a^n} = a^{m-n}',
              symbolsExplanation:
                '$a$ — podstawa potęgi ($a \\neq 0$ przy ujemnym wykładniku), $m, n$ — wykładniki. Przy mnożeniu tych samych podstaw wykładniki dodajemy, przy dzieleniu odejmujemy.',
            },
            {
              label: 'Definicja i główne wzory logarytmiczne',
              latex:
                '\\log_a b = c \\iff a^c = b \\qquad (a > 0,\\; a \\neq 1,\\; b > 0)',
              symbolsExplanation:
                '$a$ — podstawa logarytmu (dół), $b$ — liczba logarytmowana (środek), $c$ — szukany wykładnik potęgi.',
            },
            {
              label: 'Działania na logarytmach o tej samej podstawie',
              latex:
                '\\log_a b + \\log_a c = \\log_a(b \\cdot c), \\qquad \\log_a b - \\log_a c = \\log_a\\!\\left(\\frac{b}{c}\\right), \\qquad \\log_a(b^k) = k \\cdot \\log_a b',
              symbolsExplanation:
                'Suma logarytmów zamienia się w mnożenie środków, różnica w dzielenie, a potęgę ze środka ($k$) można wyciągnąć przed logarytm.',
            },
            {
              label: 'Jedynka trygonometryczna i wzory kątów podwojonych',
              latex:
                '\\begin{aligned} \\sin^2\\alpha + \\cos^2\\alpha &= 1 \\\\ \\sin 2\\alpha &= 2\\sin\\alpha\\cos\\alpha \\\\ \\cos 2\\alpha &= \\cos^2\\alpha - \\sin^2\\alpha = 1 - 2\\sin^2\\alpha = 2\\cos^2\\alpha - 1 \\\\ \\sin(\\alpha \\pm \\beta) &= \\sin\\alpha\\cos\\beta \\pm \\cos\\alpha\\sin\\beta \\\\ \\cos(\\alpha \\pm \\beta) &= \\cos\\alpha\\cos\\beta \\mp \\sin\\alpha\\sin\\beta \\end{aligned}',
              symbolsExplanation:
                '$\\alpha, \\beta$ — dowolne kąty (w stopniach lub radianach). Zwróć uwagę, że we wzorze na $\\cos(\\alpha + \\beta)$ w środku stoi minus, a w $\\cos(\\alpha - \\beta)$ stoi plus!',
            },
            {
              label: 'Wartości dla podstawowych kątów (0°, 30°, 45°, 60°, 90°, 180°)',
              latex:
                '\\begin{array}{c|cccccc} \\alpha & 0\\;(0^\\circ) & \\frac{\\pi}{6}\\;(30^\\circ) & \\frac{\\pi}{4}\\;(45^\\circ) & \\frac{\\pi}{3}\\;(60^\\circ) & \\frac{\\pi}{2}\\;(90^\\circ) & \\pi\\;(180^\\circ) \\\\ \\hline \\sin\\alpha & 0 & \\frac{1}{2} & \\frac{\\sqrt{2}}{2} & \\frac{\\sqrt{3}}{2} & 1 & 0 \\\\ \\cos\\alpha & 1 & \\frac{\\sqrt{3}}{2} & \\frac{\\sqrt{2}}{2} & \\frac{1}{2} & 0 & -1 \\\\ \\operatorname{tg}\\alpha & 0 & \\frac{\\sqrt{3}}{3} & 1 & \\sqrt{3} & \\text{brak} & 0 \\\\ \\operatorname{ctg}\\alpha & \\text{brak} & \\sqrt{3} & 1 & \\frac{\\sqrt{3}}{3} & 0 & \\text{brak} \\end{array}',
              symbolsExplanation:
                'W radianach $\\pi$ odpowiada $180^\\circ$, więc $\\frac{\\pi}{2} = 90^\\circ$, $\\frac{\\pi}{3} = 60^\\circ$, $\\frac{\\pi}{4} = 45^\\circ$, $\\frac{\\pi}{6} = 30^\\circ$.',
            },
          ],
          przyklady: [
            {
              title: 'Obliczenie logarytmu i nierówność z podstawą ułamkową',
              problem: 'Rozwiąż nierówność $\\log_{\\frac{1}{2}}(x - 1) \\ge -2$.',
              steps: [
                'Krok 1 (Dziedzina): środek logarytmu musi być dodatni, więc $x - 1 > 0 \\implies x > 1$.',
                'Krok 2 (Zamiana prawej strony na logarytm): liczba $-2$ przy podstawie $\\frac{1}{2}$ to $\\log_{\\frac{1}{2}}\\left(\\frac{1}{2}\\right)^{-2} = \\log_{\\frac{1}{2}}(2^2) = \\log_{\\frac{1}{2}} 4$.',
                'Krok 3 (Opuszczenie logarytmów): ponieważ podstawa $\\frac{1}{2}$ leży między $0$ a $1$, **odwracamy znak nierówności**: $x - 1 \\le 4 \\implies x \\le 5$.',
                'Krok 4 (Część wspólna z dziedziną): łączymy $x > 1$ oraz $x \\le 5$, dostając $x \\in (1, 5]$.',
              ],
            },
          ],
          kiedyStosujemy: [
            'Gdy wyznaczasz dziedzinę w cyklometrii albo iloczynie kartezjańskim i w środku pojawia się ułamek (mianownik $\\neq 0$), pierwiastek parzysty (wnętrze $\\ge 0$) lub logarytm (wnętrze $> 0$).',
            'Gdy w zadaniach z wyznaczników lub cyklometrii trzeba uprościć $\\sin^2 x + \\cos^2 x = 1$ lub obliczyć $\\cos(2\\alpha)$ znając tylko $\\sin\\alpha$.',
          ],
          coZapamietac: [
            'Ujemny wykładnik odwraca liczbę ($2^{-3} = \\frac{1}{8}$), nigdy nie stawia minusa przed liczbą!',
            'W nierówności wykładniczej lub logarytmicznej z podstawą $0 < a < 1$ **zawsze odwracasz znak nierówności**.',
            'Logarytm istnieje wyłącznie dla liczby logarytmowanej ściśle większej od zera ($b > 0$).',
          ],
          protipy: [
            'Zapamiętaj wierszyk na znaki funkcji trygonometrycznych w ćwiartkach: *„W pierwszej wszystkie są dodatnie, w drugiej tylko sinus, w trzeciej tangens i cotangens, a w czwartej cosinus.”*',
            'Aby szybko zapamiętać sinusy kątów $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$, wpisuj pod pierwiastek kolejne liczby $0, 1, 2, 3, 4$ i dziel przez $2$: $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$. Cosinus to ten sam rząd czytany od końca!',
          ],
          najczestszeBledy: [
            'Zapominanie o wyznaczeniu dziedziny logarytmu przed rozwiązaniem nierówności.',
            'Nieodwrócenie znaku nierówności, gdy podstawa logarytmu lub potęgi to ułamek (np. $\\frac{1}{2}$ lub $\\frac{1}{5}$).',
            'Mylenie $f(x - 2)$ z przesunięciem w lewo — minus przy $x$ przesuwa wykres w **prawo**.',
          ],
        },
        problems: [],
      },
    ],
  },
  {
    id: 'topic-1-cyklometria',
    order: 1,
    title: '1. Cyklometria (arcsin, arccos, arctg, arcctg)',
    shortDescription:
      'Funkcje odwrotne do trygonometrycznych: jak wyznaczać kąty z wartości, pilnować przedziałów i liczyć złożenia.',
    subtopics: [
      {
        id: 'sub-1-1',
        code: '1.1',
        title: 'Funkcje odwrotne do trygonometrycznych — dziedziny, zbiory wartości i obliczenia',
        note: 'W załączonych plikach znajdują się 3 konkretne zadania przykładowe z Kompendium (str. 3–4). Nie dodano żadnych wymyślonych zadań.',
        sourceRefs: ['Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 2–4)'],
        theory: {
          oCoChodzi:
            'Zwykła trygonometria działa jak maszyna: wrzucasz do niej **kąt** (np. $\\frac{\\pi}{6}$, czyli $30^\\circ$), a ona wypluwa **liczbę** ($\\frac{1}{2}$). **Cyklometria** to dokładnie ta sama maszyna puszczona na wstecznym biegu: wrzucasz **liczbę** ($\\frac{1}{2}$), a maszyna odpowiada, **dla jakiego kąta** sinus daje tę liczbę (czyli $\\frac{\\pi}{6}$).',
          wyjasnienieOdPodstaw: [
            'Dlaczego w cyklometrii są jakieś dziwne przedziały kątów? Bo zwykły sinus daje $\\frac{1}{2}$ dla nieskończenie wielu kątów ($30^\\circ, 150^\\circ, 390^\\circ, \\dots$). Gdyby maszyna miała kilka odpowiedzi naraz, nie byłaby funkcją.',
            'Dlatego matematycy **obcięli** każdą funkcję trygonometryczną do jednego krótkiego kawałka, na którym każda wartość występuje tylko raz. Ten wybrany kawałek kątów to właśnie **zbiór wartości $Y$** funkcji cyklometrycznej.',
            'Wyobraź sobie tarczę zegara: dla $\\arcsin$ i $\\operatorname{arctg}$ patrzymy wyłącznie na **prawą połówkę** (od $-\\frac{\\pi}{2}$ do $\\frac{\\pi}{2}$, czyli od $-90^\\circ$ do $+90^\\circ$), a dla $\\arccos$ i $\\operatorname{arcctg}$ wyłącznie na **górną połówkę** (od $0$ do $\\pi$, czyli od $0^\\circ$ do $180^\\circ$).',
            'Znoszenie się funkcji: $\\sin(\\arcsin x) = x$ działa zawsze dla $x \\in [-1, 1]$. Ale uwaga w drugą stronę! Zapis $\\arcsin(\\sin y) = y$ jest prawdziwy **TYLKO wtedy**, gdy kąt $y$ mieści się w dozwolonym przedziale $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$!',
          ],
          wzory: [
            {
              label: 'Dziedziny, zbiory wartości i wzory na minusy w środku',
              latex:
                '\\begin{array}{l|c|c|l} \\text{Funkcja} & \\text{Dziedzina } D & \\text{Zbiór wartości } Y & \\text{Minus w środku} \\\\ \\hline y = \\arcsin x & [-1, 1] & \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] & \\arcsin(-x) = -\\arcsin x \\\\ y = \\arccos x & [-1, 1] & [0, \\pi] & \\arccos(-x) = \\pi - \\arccos x \\\\ y = \\operatorname{arctg} x & \\mathbb{R} & \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right) & \\operatorname{arctg}(-x) = -\\operatorname{arctg} x \\\\ y = \\operatorname{arcctg} x & \\mathbb{R} & (0, \\pi) & \\operatorname{arcctg}(-x) = \\pi - \\operatorname{arcctg} x \\end{array}',
              symbolsExplanation:
                '$D$ oznacza zbiór liczb $x$, które wolno podstawić do środka funkcji. $Y$ oznacza zbiór kątów (w radianach), jakie funkcja może zwrócić jako wynik.',
            },
            {
              label: 'Znoszenie się funkcji odwrotnych',
              latex:
                '\\sin(\\arcsin x) = x \\quad (x \\in [-1,1]), \\qquad \\arcsin(\\sin y) = y \\quad \\text{tylko gdy } y \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]',
              symbolsExplanation:
                'Analogiczna zasada obowiązuje dla $\\arccos$, $\\operatorname{arctg}$ i $\\operatorname{arcctg}$ — zawsze sprawdzaj, czy kąt $y$ leży w zbiorze wartości $Y$ z tabelki powyżej.',
            },
          ],
          przyklady: [
            {
              title: 'Obliczenie wartości z minusem w środku',
              problem: 'Oblicz $\\arccos\\!\\left(-\\frac{1}{2}\\right)$ oraz $\\arcsin\\!\\left(-\\frac{\\sqrt{2}}{2}\\right)$.',
              steps: [
                'Dla $\\arccos\\!\\left(-\\frac{1}{2}\\right)$: funkcja ma „co” w nazwie, więc minus zamieniamy na odejmowanie od $\\pi$: $\\arccos\\!\\left(-\\frac{1}{2}\\right) = \\pi - \\arccos\\!\\left(\\frac{1}{2}\\right)$.',
                'Z tabelki kątów wiemy, że $\\cos\\!\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$, więc $\\arccos\\!\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{3}$.',
                'Odejmujemy: $\\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$. Kąt $\\frac{2\\pi}{3} = 120^\\circ$ leży w $[0, \\pi]$, czyli wszystko się zgadza.',
                'Dla $\\arcsin\\!\\left(-\\frac{\\sqrt{2}}{2}\\right)$: funkcja jest „bez co”, więc po prostu wyrzucamy minus przed znak: $-\\arcsin\\!\\left(\\frac{\\sqrt{2}}{2}\\right) = -\\frac{\\pi}{4}$.',
              ],
            },
          ],
          kiedyStosujemy: [
            'Gdy musisz obliczyć złożenie typu $\\operatorname{arctg}(\\operatorname{tg}(\\text{duży kąt}))$ — najpierw sprowadź kąt do dozwolonego przedziału $Y$ korzystając z okresowości lub wzorów redukcyjnych.',
            'Gdy masz funkcję trygonometryczną na zewnątrz, a cyklometryczną w środku (np. $\\cos(2\\arcsin\\frac{5}{13})$) — oznacz cały $\\arcsin$ jedną literką $\\alpha$ i użyj zwykłej trygonometrii.',
            'Gdy wyznaczasz dziedzinę funkcji z $\\arcsin(\\text{wyrażenie})$ lub $\\arccos(\\text{wyrażenie})$ — zawsze zapisujesz podwójną nierówność $-1 \\le \\text{wyrażenie} \\le 1$.',
          ],
          coZapamietac: [
            'Funkcje „bez co” ($\\arcsin$, $\\operatorname{arctg}$) żyją symetrycznie wokół zera: od $-\\frac{\\pi}{2}$ do $\\frac{\\pi}{2}$ i wyrzucają minus przed siebie.',
            'Funkcje „z co” ($\\arccos$, $\\operatorname{arcctg}$) żyją na plusie: od $0$ do $\\pi$ i przy minusie robisz $\\pi - \\dots$.',
            'Nigdy nie skracaj bezmyślnie $\\arcsin$ z $\\sin$ ani $\\operatorname{arctg}$ z $\\operatorname{tg}$ bez sprawdzenia przedziału $Y$!',
          ],
          protipy: [
            'W zadaniach typu $\\sin\\!\\left(\\arccos\\frac{5}{13} + \\arcsin\\frac{3}{5}\\right)$ nazwij pierwszy arcus $\\alpha$, drugi $\\beta$, z jedynki trygonometrycznej policz brakujące sinusy/cosinusy (pamiętając o znaku z ćwiartki!) i użyj wzoru na $\\sin(\\alpha + \\beta)$.',
            'Dziedzina $\\operatorname{arctg} x$ i $\\operatorname{arcctg} x$ to całe $\\mathbb{R}$, więc one same nie nakładają warunku $[-1, 1]$ — uważaj tylko na wnętrze, jeśli siedzi tam ułamek lub logarytm.',
          ],
          najczestszeBledy: [
            'Pisanie $\\arcsin\\!\\left(\\sin\\frac{3\\pi}{4}\\right) = \\frac{3\\pi}{4}$ — to natychmiastowe 0 punktów, bo $\\frac{3\\pi}{4} = 135^\\circ$ nie należy do $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$!',
            'Zapominanie o drugim warunku dziedziny, gdy w środku $\\arcsin$ siedzi jeszcze logarytm albo ułamek.',
          ],
        },
        problems: [
          {
            id: 'prob-1-1-1',
            numberLabel: 'Zadanie 1 (Kolokwialne)',
            subtopicId: 'sub-1-1',
            subtopicTitle: 'Funkcje odwrotne do trygonometrycznych — dziedziny, zbiory wartości i obliczenia',
            difficulty: 'latwe',
            statement: 'Oblicz wartość wyrażenia: \\[\\arcsin\\!\\left(\\sin\\frac{3\\pi}{4}\\right)\\]',
            sourceFile: 'Kompendium_na_Kolokwium_z_Matematyki.pdf',
            sourcePage: 'str. 4',
            hint: 'Sprawdź, czy kąt $\\frac{3\\pi}{4}$ mieści się w przedziale $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$. Jeśli nie, znajdź inny kąt z tego przedziału, który ma taki sam sinus.',
            solution: {
              krok1CoMowiZadanie:
                'Mamy obliczyć, jaki kąt wypluje funkcja $\\arcsin$, jeżeli najpierw policzymy sinus kąta $\\frac{3\\pi}{4}$, a potem wynik wrzucimy do funkcji odwrotnej $\\arcsin$.',
              krok2CoWiemy: [
                'Mamy dany kąt $\\frac{3\\pi}{4}$, czyli w stopniach $\\frac{3 \\cdot 180^\\circ}{4} = 135^\\circ$.',
                'Zbiór wartości (dozwolony zakres wyników) funkcji $\\arcsin$ to przedział $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, czyli od $-90^\\circ$ do $+90^\\circ$.',
              ],
              krok3CoObliczyc:
                'Musimy znaleźć konkretny kąt z przedziału $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, dla którego sinus wynosi dokładnie tyle samo, co $\\sin\\frac{3\\pi}{4}$.',
              krok4JakZaczynamy:
                'Nie możemy skreślić $\\arcsin$ z $\\sin$, ponieważ $135^\\circ > 90^\\circ$ (kąt wystaje poza dozwolony przedział). Zamiast tego najpierw policzymy wartość $\\sin\\frac{3\\pi}{4}$ albo skorzystamy ze wzoru redukcyjnego $\\sin(\\pi - x) = \\sin x$.',
              krok5Rozwiazanie: [
                {
                  stepNumber: 1,
                  title: 'Sprawdzenie, czy kąt mieści się w zbiorze wartości',
                  whatAndWhy:
                    'Porównujemy kąt $\\frac{3\\pi}{4}$ z górną granicą przedziału $\\frac{\\pi}{2} = \\frac{2\\pi}{4}$. Ponieważ $\\frac{3\\pi}{4} > \\frac{2\\pi}{4}$, kąt NIE leży w $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$. Nie wolno więc od razu napisać wyniku $\\frac{3\\pi}{4}$.',
                  mathLatex: '\\frac{3\\pi}{4} \\notin \\left[-\\frac{\\pi}{2},\\; \\frac{\\pi}{2}\\right]',
                  resultSummary: 'Wiemy, że musimy zamienić $\\sin\\frac{3\\pi}{4}$ na równoważną wartość lub kąt z właściwego przedziału.',
                },
                {
                  stepNumber: 2,
                  title: 'Zastosowanie wzoru redukcyjnego dla sinusa',
                  whatAndWhy:
                    'Zapisujemy $\\frac{3\\pi}{4}$ jako $\\pi - \\frac{\\pi}{4}$ (bo $1 - \\frac{1}{4} = \\frac{3}{4}$). Ze wzoru redukcyjnego w drugiej ćwiartce sinus jest dodatni i zachodzi $\\sin(\\pi - \\alpha) = \\sin\\alpha$.',
                  mathLatex: '\\sin\\!\\left(\\frac{3\\pi}{4}\\right) = \\sin\\!\\left(\\pi - \\frac{\\pi}{4}\\right) = \\sin\\!\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}',
                  resultSummary: 'Otrzymaliśmy kąt $\\frac{\\pi}{4}$ (czyli $45^\\circ$), który ma dokładnie taki sam sinus równy $\\frac{\\sqrt{2}}{2}$.',
                },
                {
                  stepNumber: 3,
                  title: 'Bezpieczne zniesienie funkcji arcsin i sin',
                  whatAndWhy:
                    'Teraz sprawdzamy nowy kąt: $\\frac{\\pi}{4}$ leży między $-\\frac{\\pi}{2}$ a $\\frac{\\pi}{2}$, więc $\\arcsin$ i $\\sin$ mogą się już legalnie znieść.',
                  mathLatex: '\\arcsin\\!\\left(\\sin\\frac{3\\pi}{4}\\right) = \\arcsin\\!\\left(\\sin\\frac{\\pi}{4}\\right) = \\arcsin\\!\\left(\\frac{\\sqrt{2}}{2}\\right) = \\frac{\\pi}{4}',
                  resultSummary: 'Otrzymujemy ostateczny wynik $\\frac{\\pi}{4}$.',
                },
              ],
              krok6OdpowiedzKoncowa: '$\\arcsin\\!\\left(\\sin\\frac{3\\pi}{4}\\right) = \\frac{\\pi}{4}$.',
              krok7PoChlopsku:
                'Funkcja $\\arcsin$ akceptuje tylko kąty od $-90^\\circ$ do $+90^\\circ$. Kąt $135^\\circ$ był za duży, ale w matematyce $135^\\circ$ i $45^\\circ$ mają dokładnie tę samą wysokość (ten sam sinus równy $\\frac{\\sqrt{2}}{2}$), więc maszyna $\\arcsin$ oddała nam $45^\\circ$, czyli $\\frac{\\pi}{4}$.',
              krok8Protip:
                'Za każdym razem, gdy widzisz $\\arcsin(\\sin(\\dots))$ lub $\\arccos(\\cos(\\dots))$, pierwsze pytanie w Twojej głowie musi brzmieć: „Czy kąt ze środka mieści się w przedziale z tabelki?”. Jeśli nie — najpierw go popraw!',
            },
          },
          {
            id: 'prob-1-1-2',
            numberLabel: 'Zadanie 2 (Kolokwialne 1)',
            subtopicId: 'sub-1-1',
            subtopicTitle: 'Funkcje odwrotne do trygonometrycznych — dziedziny, zbiory wartości i obliczenia',
            difficulty: 'srednie',
            statement: 'Oblicz wartość wyrażenia: \\[\\operatorname{arctg}\\!\\left(\\operatorname{tg}\\!\\left(\\frac{5\\pi}{6}\\right)\\right)\\]',
            sourceFile: 'Kompendium_na_Kolokwium_z_Matematyki.pdf',
            sourcePage: 'str. 3',
            hint: 'Sprawdź, czy $\\frac{5\\pi}{6}$ leży w $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$. Wykorzystaj okresowość tangensa: $\\operatorname{tg}(x - \\pi) = \\operatorname{tg} x$.',
            solution: {
              krok1CoMowiZadanie:
                'Mamy obliczyć dokładną wartość złożenia funkcji $\\operatorname{arctg}$ i $\\operatorname{tg}$ dla kąta $\\frac{5\\pi}{6}$.',
              krok2CoWiemy: [
                'Kąt w środku to $\\frac{5\\pi}{6} = 150^\\circ$.',
                'Dozwolony zbiór wartości funkcji $\\operatorname{arctg}$ to przedział otwarty $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$, czyli od $-90^\\circ$ do $90^\\circ$.',
                'Funkcja tangens jest okresowa co $\\pi$, czyli $\\operatorname{tg}(x - \\pi) = \\operatorname{tg}(x)$.',
              ],
              krok3CoObliczyc:
                'Szukamy kąta z przedziału $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$, który ma dokładnie taki sam tangens jak $\\frac{5\\pi}{6}$.',
              krok4JakZaczynamy:
                'Sprawdzamy zakres — kąt $150^\\circ$ wypada poza $(-90^\\circ, 90^\\circ)$, więc nie możemy od razu skreślić funkcji. Odejmujemy od kąta jeden okres tangensa, czyli $\\pi$, żeby sprowadzić go do właściwego przedziału.',
              krok5Rozwiazanie: [
                {
                  stepNumber: 1,
                  title: 'Test zakresu kąta',
                  whatAndWhy:
                    'Sprawdzamy, czy $\\frac{5\\pi}{6}$ należy do $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$. Ponieważ $\\frac{\\pi}{2} = \\frac{3\\pi}{6}$, a $\\frac{5\\pi}{6} > \\frac{3\\pi}{6}$, kąt jest za duży.',
                  mathLatex: '\\frac{5\\pi}{6} \\notin \\left(-\\frac{\\pi}{2},\\; \\frac{\\pi}{2}\\right)',
                  resultSummary: 'Musimy przesunąć kąt o okres $\\pi$.',
                },
                {
                  stepNumber: 2,
                  title: 'Skorzystanie z okresowości tangensa',
                  whatAndWhy:
                    'Tangens powtarza swoje wartości co $\\pi$, więc odjęcie $\\pi$ od kąta nie zmienia wartości tangensa. Sprowadzamy $\\pi$ do wspólnego mianownika $6$: $\\pi = \\frac{6\\pi}{6}$.',
                  mathLatex:
                    '\\operatorname{tg}\\!\\left(\\frac{5\\pi}{6}\\right) = \\operatorname{tg}\\!\\left(\\frac{5\\pi}{6} - \\pi\\right) = \\operatorname{tg}\\!\\left(\\frac{5\\pi}{6} - \\frac{6\\pi}{6}\\right) = \\operatorname{tg}\\!\\left(-\\frac{\\pi}{6}\\right)',
                  resultSummary: 'Zamieniliśmy $\\operatorname{tg}\\!\\left(\\frac{5\\pi}{6}\\right)$ na $\\operatorname{tg}\\!\\left(-\\frac{\\pi}{6}\\right)$.',
                },
                {
                  stepNumber: 3,
                  title: 'Sprawdzenie nowego kąta i zniesienie funkcji',
                  whatAndWhy:
                    'Kąt $-\\frac{\\pi}{6}$ (czyli $-30^\\circ$) mieści się idealnie w przedziale $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$, bo $-\\frac{3\\pi}{6} < -\\frac{\\pi}{6} < \\frac{3\\pi}{6}$. Teraz funkcje znoszą się bezpośrednio.',
                  mathLatex:
                    '\\operatorname{arctg}\\!\\left(\\operatorname{tg}\\!\\left(\\frac{5\\pi}{6}\\right)\\right) = \\operatorname{arctg}\\!\\left(\\operatorname{tg}\\!\\left(-\\frac{\\pi}{6}\\right)\\right) = -\\frac{\\pi}{6}',
                  resultSummary: 'Otrzymujemy końcowy wynik $-\\frac{\\pi}{6}$.',
                },
              ],
              krok6OdpowiedzKoncowa: '$\\operatorname{arctg}\\!\\left(\\operatorname{tg}\\!\\left(\\frac{5\\pi}{6}\\right)\\right) = -\\frac{\\pi}{6}$.',
              krok7PoChlopsku:
                'Tangens nie odróżnia kątów oddalonych o $180^\\circ$ ($\\pi$). Skoro $150^\\circ$ było poza zasięgiem $\\operatorname{arctg}$, cofnęliśmy się o $180^\\circ$ i wylądowaliśmy na $-30^\\circ$ ($-\\frac{\\pi}{6}$), które już leży w dozwolonym przedziale.',
              krok8Protip:
                'Przy $\\operatorname{arctg}(\\operatorname{tg}(\\dots))$ i $\\operatorname{arcctg}(\\operatorname{ctg}(\\dots))$ dodawaj lub odejmuj wielokrotności $\\pi$ dotąd, aż kąt wskoczy do przedziału z tabelki. To najszybsza i niezawodna metoda!',
            },
          },
          {
            id: 'prob-1-1-3',
            numberLabel: 'Zadanie 3 (Kolokwialne 2)',
            subtopicId: 'sub-1-1',
            subtopicTitle: 'Funkcje odwrotne do trygonometrycznych — dziedziny, zbiory wartości i obliczenia',
            difficulty: 'trudne',
            statement: 'Oblicz dokładną wartość wyrażenia: \\[\\cos\\!\\left(2\\arcsin\\!\\left(\\frac{5}{13}\\right)\\right)\\]',
            sourceFile: 'Kompendium_na_Kolokwium_z_Matematyki.pdf',
            sourcePage: 'str. 3',
            hint: 'Nie szukaj kąta na kalkulatorze! Podstaw $\\alpha = \\arcsin\\!\\left(\\frac{5}{13}\\right)$, zapisz z tego $\\sin\\alpha = \\frac{5}{13}$ i użyj wzoru na $\\cos(2\\alpha)$ z samym sinusem.',
            solution: {
              krok1CoMowiZadanie:
                'Mamy obliczyć dokładną wartość ułamkową wyrażenia $\\cos\\!\\left(2\\arcsin\\!\\left(\\frac{5}{13}\\right)\\right)$ bez przybliżania kątów na kalkulatorze.',
              krok2CoWiemy: [
                'W środku siedzi $\\arcsin\\!\\left(\\frac{5}{13}\\right)$, a liczba $\\frac{5}{13}$ należy do dziedziny $[-1, 1]$.',
                'Znamy wzór na cosinus kąta podwojonego: $\\cos(2\\alpha) = 1 - 2\\sin^2\\alpha$.',
              ],
              krok3CoObliczyc:
                'Szukamy dokładnej liczby (ułamka) równej $\\cos\\!\\left(2\\arcsin\\!\\left(\\frac{5}{13}\\right)\\right)$.',
              krok4JakZaczynamy:
                'Stosujemy sztuczkę z podstawieniem kąta: cały „brzydki” kawałek $\\arcsin\\!\\left(\\frac{5}{13}\\right)$ nazywamy jedną literką $\\alpha$. Dzięki temu wyrażenie zamienia się w proste $\\cos(2\\alpha)$.',
              krok5Rozwiazanie: [
                {
                  stepNumber: 1,
                  title: 'Podstawienie pomocniczego kąta α',
                  whatAndWhy:
                    'Oznaczamy $\\alpha = \\arcsin\\!\\left(\\frac{5}{13}\\right)$. Z samej definicji funkcji odwrotnej oznacza to, że sinus tego kąta wynosi dokładnie $\\frac{5}{13}$ (nie musimy w ogóle wiedzieć, ile stopni ma $\\alpha$!).',
                  mathLatex: '\\alpha = \\arcsin\\!\\left(\\frac{5}{13}\\right) \\implies \\sin\\alpha = \\frac{5}{13}',
                  resultSummary: 'Wiemy, że $\\sin\\alpha = \\frac{5}{13}$, a całe wyrażenie do policzenia to teraz $\\cos(2\\alpha)$.',
                },
                {
                  stepNumber: 2,
                  title: 'Dobór najwygodniejszego wzoru na cos(2α)',
                  whatAndWhy:
                    'Mamy trzy wzory na $\\cos(2\\alpha)$, ale skoro znamy tylko $\\sin\\alpha$, wybieramy ten, w którym występuje wyłącznie sinus: $\\cos(2\\alpha) = 1 - 2\\sin^2\\alpha$. Oszczędzamy dzięki temu liczenie $\\cos\\alpha$.',
                  mathLatex: '\\cos(2\\alpha) = 1 - 2\\sin^2\\alpha',
                  resultSummary: 'Wystarczy podstawić znaną wartość $\\sin\\alpha = \\frac{5}{13}$.',
                },
                {
                  stepNumber: 3,
                  title: 'Podstawienie liczby i podniesienie ułamka do kwadratu',
                  whatAndWhy:
                    'Podstawiamy $\\frac{5}{13}$ w miejsce $\\sin\\alpha$. Podnosimy osobno licznik i mianownik do kwadratu: $5^2 = 25$ oraz $13^2 = 169$.',
                  mathLatex:
                    '\\cos(2\\alpha) = 1 - 2 \\cdot \\left(\\frac{5}{13}\\right)^2 = 1 - 2 \\cdot \\frac{25}{169}',
                  resultSummary: 'Otrzymujemy $1 - 2 \\cdot \\frac{25}{169}$.',
                },
                {
                  stepNumber: 4,
                  title: 'Mnożenie i sprowadzenie do wspólnego mianownika',
                  whatAndWhy:
                    'Mnożymy $2 \\cdot 25 = 50$, co daje $\\frac{50}{169}$. Następnie jedynkę zapisujemy jako $\\frac{169}{169}$ i odejmujemy liczniki: $169 - 50 = 119$.',
                  mathLatex:
                    '1 - \\frac{50}{169} = \\frac{169}{169} - \\frac{50}{169} = \\frac{119}{169}',
                  resultSummary: 'Ułamek $\\frac{119}{169}$ jest już nieskracalny ($169 = 13^2$, a $119$ nie dzieli się przez $13$).',
                },
              ],
              krok6OdpowiedzKoncowa: '$\\cos\\!\\left(2\\arcsin\\!\\left(\\frac{5}{13}\\right)\\right) = \\frac{119}{169}$.',
              krok7PoChlopsku:
                'Zamiast panikować na widok $\\arcsin\\frac{5}{13}$, nazwaliśmy go sobie po prostu literką $\\alpha$. Skoro wiemy, ile wynosi $\\sin\\alpha$, wzór na $\\cos(2\\alpha) = 1 - 2\\sin^2\\alpha$ od razu załatwia całe zadanie zwykłymi ułamkami.',
              krok8Protip:
                'Zawsze gdy widzisz „zwykłą trygonometrię na zewnątrz i arcus w środku” z nietypowym ułamkiem (jak $\\frac{5}{13}$ albo $\\frac{3}{5}$), to pewny sygnał: oznacz arcus jako $\\alpha$ i użyj wzorów trygonometrycznych!',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'topic-2-logika',
    order: 2,
    title: '2. Logika matematyczna',
    shortDescription:
      'Spójniki logiczne, budowa schematów zdań, tautologie, metoda nie wprost, wnioskowanie dedukcyjne i kwantyfikatory.',
    subtopics: [
      {
        id: 'sub-2-1',
        code: '2.1',
        title: 'Spójniki logiczne, budowa schematów zdań i tautologie',
        sourceRefs: [
          'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 4–5)',
          'wszystkie_zadania_matematykas.pdf (str. 1–2, zad. 1–43)',
        ],
        theory: {
          oCoChodzi:
            'Logika matematyczna nie ocenia, czy zdania są mądre albo prawdziwe w życiu codziennym — działa jak prosty obwód elektryczny z dwoma stanami: **prawda ($1$)** i **fałsz ($0$)**. Liczy się tylko to, jak zdania są ze sobą połączone spójnikami: „nie”, „i”, „lub”, „jeśli... to...”, „wtedy i tylko wtedy”.',
          wyjasnienieOdPodstaw: [
            '**Zdanie logiczne** to stwierdzenie, o którym można jednoznacznie powiedzieć, że jest prawdziwe ($1$) lub fałszywe ($0$). Oznaczamy je małymi literkami $p, q, r$.',
            '**Negacja** ($\\sim p$ lub $\\neg p$, czytamy „nieprawda, że $p$”) po prostu zamienia $1$ na $0$, a $0$ na $1$.',
            '**Koniunkcja** ($p \\land q$, czyli „$p$ **i** $q$”) jest prawdziwa ($1$) **wyłącznie wtedy**, gdy OBA zdania są prawdziwe. Wystarczy jeden fałsz i całość pada ($0$).',
            '**Alternatywa** ($p \\lor q$, czyli „$p$ **lub** $q$”) jest fałszywa ($0$) **wyłącznie wtedy**, gdy OBA zdania są fałszywe. Wystarczy choć jedna prawda, żeby całość była prawdziwa ($1$).',
            '**Implikacja** ($p \\Rightarrow q$, czyli „**jeśli** $p$, **to** $q$”) działa jak obietnica: *„Jeśli zdasz kolokwium ($p$), postawię Ci pizzę ($q$)”*. Kiedy obietnica zostaje złamana ($0$)? **WYŁĄCZNIE wtedy**, gdy zdałeś ($p=1$), a pizzy nie ma ($q=0$)! W pozostałych trzech przypadkach implikacja ma wartość $1$.',
            '**Równoważność** ($p \\iff q$, czyli „wtedy i tylko wtedy”) jest prawdziwa ($1$), gdy oba zdania mają **taką samą** wartość logiczną ($1$ i $1$, albo $0$ i $0$).',
            '**Tautologia** to schemat zdaniowy, który jest **zawsze prawdziwy ($1$)**, niezależnie od tego, jakie zera i jedynki wstawisz za $p, q, r$. Możesz ją sprawdzać tabelką prawdy albo błyskawiczną **metodą nie wprost** (zakładasz, że całość daje $0$, i szukasz sprzeczności).',
          ],
          wzory: [
            {
              label: 'Tabelka wartości logicznych wszystkich 5 spójników',
              latex:
                '\\begin{array}{cc|ccccc} p & q & \\neg p & p \\land q & p \\lor q & p \\Rightarrow q & p \\iff q \\\\ \\hline 1 & 1 & 0 & 1 & 1 & 1 & 1 \\\\ 1 & 0 & 0 & 0 & 1 & \\mathbf{0} & 0 \\\\ 0 & 1 & 1 & 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & \\mathbf{0} & 1 & 1 \\end{array}',
              symbolsExplanation:
                '$1$ oznacza prawdę, $0$ oznacza fałsz. Pogrubione zera to jedyne sytuacje, w których implikacja ($1 \\Rightarrow 0$) oraz alternatywa ($0 \\lor 0$) są fałszywe.',
            },
            {
              label: 'Prawa De Morgana i negacja implikacji (najważniejsze na kolokwium!)',
              latex:
                '\\begin{aligned} \\neg(p \\land q) &\\iff (\\neg p \\lor \\neg q) \\\\ \\neg(p \\lor q) &\\iff (\\neg p \\land \\neg q) \\\\ \\neg(p \\Rightarrow q) &\\iff (p \\land \\neg q) \\end{aligned}',
              symbolsExplanation:
                'Gdy negacja wchodzi do nawiasu z $\\land$ lub $\\lor$, neguje oba zdania i **odwraca daszek**. Zaprzeczeniem obietnicy $p \\Rightarrow q$ jest to, że warunek $p$ zaszedł ORAZ $q$ nie zaszło ($p \\land \\neg q$).',
            },
          ],
          przyklady: [
            {
              title: 'Sprawdzanie tautologii metodą nie wprost (Modus Tollens)',
              problem: 'Sprawdź, czy $[(p \\Rightarrow q) \\land \\neg q] \\Rightarrow \\neg p$ jest tautologią.',
              steps: [
                'Krok 1: Zakładamy na przekór, że całe zdanie jest fałszywe ($0$).',
                'Krok 2: Głównym spójnikiem jest implikacja $\\Rightarrow$. Jest ona równa $0$ wyłącznie dla $1 \\Rightarrow 0$. Zatem lewa strona $[(p \\Rightarrow q) \\land \\neg q] = 1$, a prawa strona $\\neg p = 0$.',
                'Krok 3: Skoro $\\neg p = 0$, to od razu $p = 1$.',
                'Krok 4: Koniunkcja po lewej daje $1$ tylko wtedy, gdy oba kawałki dają $1$: więc $\\neg q = 1$ (czyli $q = 0$) ORAZ $(p \\Rightarrow q) = 1$.',
                'Krok 5: Wstawiamy $p = 1$ i $q = 0$ do $p \\Rightarrow q$: dostajemy $1 \\Rightarrow 0 = 0$. Mamy **SPRZECZNOŚĆ** (miało być $1$)! Skoro nie da się uzyskać fałszu, schemat **JEST TAUTOLOGIĄ**.',
              ],
            },
          ],
          kiedyStosujemy: [
            'Gdy w zadaniu masz „Udowodnij, że schemat jest tautologią” albo „Sprawdź, czy schemat jest tautologią” — dla 2 zmiennych wystarczy szybka tabelka (4 wiersze), dla 3 i więcej zmiennych użyj metody nie wprost.',
            'Gdy w zadaniu masz zapisać zdanie z języka polskiego na symbole — najpierw wypisz proste zdania składowe $p, q, r$, a potem połącz je odpowiednimi spójnikami.',
          ],
          coZapamietac: [
            'Jedyny wyjątek dla każdego spójnika: $\\land$ to $1$ tylko dla $(1,1)$; $\\lor$ to $0$ tylko dla $(0,0)$; $\\Rightarrow$ to $0$ tylko dla $(1,0)$; $\\iff$ to $1$, gdy wartości są identyczne.',
            'Negacja implikacji to **zawsze koniunkcja**: $\\neg(p \\Rightarrow q) \\iff (p \\land \\neg q)$!',
          ],
          protipy: [
            'Gdy zdanie ma 3 zmienne ($p, q, r$) i główny spójnik to $\\Rightarrow$ albo $\\lor$, **nie rysuj tabelki na 8 wierszy**! Metoda nie wprost zajmuje 30 sekund i od razu wyłapuje ewentualny kontrprzykład.',
            'W zadaniach z „nieprawda, że ...” zawsze sprawdzaj przecinek! „Nieprawda, że $p$ i $q$” to $\\neg(p \\land q)$, a „Nieprawda, że $p$, i $q$” to $(\\neg p) \\land q$.',
          ],
          najczestszeBledy: [
            'Pisanie, że negacją $p \\Rightarrow q$ jest $p \\Rightarrow \\neg q$. To błąd! Negacja implikacji to $p \\land \\neg q$.',
            'Mylenie kierunku implikacji przy słowach „$q$, o ile $p$” lub „$q$, jeśli $p$” — to znaczy $p \\Rightarrow q$ (warunek po „jeśli” zawsze stoi przed strzałką!).',
          ],
        },
        problems: [
          {
            id: 'prob-2-1-1',
            numberLabel: 'Zadanie 1',
            subtopicId: 'sub-2-1',
            subtopicTitle: 'Spójniki logiczne, budowa schematów zdań i tautologie',
            difficulty: 'latwe',
            statement: 'Zbuduj schemat podanego zdania: *„Jeżeli umiesz matematykę, to łatwo nauczysz się mikroekonomii i statystyki.”*',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 9 (PDF str. 1)',
            hint: 'Wyodrębnij trzy zdania proste $p, q, r$ i sprawdź, co jest po słowie „jeżeli”, a co po słowie „to”.',
            solution: {
              krok1CoMowiZadanie:
                'Mamy przetłumaczyć polskie zdanie na symboliczny zapis logiczny, używając liter $p, q, r$ oraz spójników $\\Rightarrow$ i $\\land$.',
              krok2CoWiemy: [
                'W zdaniu występują trzy proste stwierdzenia: „umiesz matematykę”, „łatwo nauczysz się mikroekonomii”, „łatwo nauczysz się statystyki”.',
                'Łączą je słowa „Jeżeli ..., to ...” (implikacja $\\Rightarrow$) oraz „i” (koniunkcja $\\land$).',
              ],
              krok3CoObliczyc:
                'Musimy zdefiniować zmienne zdaniowe $p, q, r$ i zapisać dokładny wzór logiczny z właściwymi nawiasami.',
              krok4JakZaczynamy:
                'Najpierw podpisujemy każdą prostą myśl osobną literą, a potem składamy całość w kolejności wynikającej z budowy zdania.',
              krok5Rozwiazanie: [
                {
                  stepNumber: 1,
                  title: 'Wypisanie zdań prostych',
                  whatAndWhy: 'Każdemu pojedynczemu stwierdzeniu przypisujemy literkę:',
                  mathLatex:
                    '\\begin{aligned} p &: \\text{„Umiesz matematykę”} \\\\ q &: \\text{„Łatwo nauczysz się mikroekonomii”} \\\\ r &: \\text{„Łatwo nauczysz się statystyki”} \\end{aligned}',
                  resultSummary: 'Mamy 3 podstawowe klocki: $p, q, r$.',
                },
                {
                  stepNumber: 2,
                  title: 'Połączenie części po słowie „to”',
                  whatAndWhy:
                    'Po słowie „to” stoi skutek złożony z dwóch rzeczy połączonych słowem „i”: nauczysz się mikroekonomii ORAZ statystyki. Zapisujemy to w nawiasie jako koniunkcję $(q \\land r)$.',
                  mathLatex: 'q \\land r',
                  resultSummary: 'Mamy gotowy następnik implikacji: $(q \\land r)$.',
                },
                {
                  stepNumber: 3,
                  title: 'Złożenie całej implikacji',
                  whatAndWhy:
                    'Warunek po słowie „Jeżeli” ($p$) stawiamy przed strzałką $\\Rightarrow$, a cały skutek $(q \\land r)$ po strzałce.',
                  mathLatex: 'p \\Rightarrow (q \\land r)',
                  resultSummary: 'Otrzymujemy jednoznaczny schemat logiczny zdania.',
                },
              ],
              krok6OdpowiedzKoncowa: 'Schemat zdania to $p \\Rightarrow (q \\land r)$.',
              krok7PoChlopsku:
                'Zdanie mówi: „Warunek $p$ daje w efekcie obie rzeczy naraz: $q$ i $r$”. Dlatego $p$ stoi po lewej stronie strzałki, a $(q \\land r)$ po prawej.',
              krok8Protip:
                'Gdy w zdaniu polskim masz „i” wewnątrz skutku po słowie „to”, zawsze weź ten skutek w nawias, żeby nikt nie pomylił $p \\Rightarrow (q \\land r)$ z $(p \\Rightarrow q) \\land r$.',
            },
          },
          {
            id: 'prob-2-1-2',
            numberLabel: 'Zadanie 9',
            subtopicId: 'sub-2-1',
            subtopicTitle: 'Spójniki logiczne, budowa schematów zdań i tautologie',
            difficulty: 'latwe',
            statement:
              'Sformułuj w sposób stylistycznie poprawny (i jednoznaczny) zdanie powstałe ze schematu \\[p \\Rightarrow (q \\lor r)\\] gdzie: $p$ — „Ekonomia należy do nauk ścisłych”, $q$ — „Prawa ekonomii można opisać za pomocą wzorów matematycznych”, $r$ — „Prawa ekonomii można zweryfikować metodami statystyki”.',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 9 (PDF str. 1)',
            hint: 'Spójnik $\\Rightarrow$ to „Jeżeli ..., to ...”, a $\\lor$ to „lub”. Nawias obejmuje całą część po słowie „to”.',
          },
          {
            id: 'prob-2-1-3',
            numberLabel: 'Zadanie 15',
            subtopicId: 'sub-2-1',
            subtopicTitle: 'Spójniki logiczne, budowa schematów zdań i tautologie',
            difficulty: 'latwe',
            statement: 'Udowodnij, że poniższy schemat jest tautologią (prawo podwójnego przeczenia): \\[\\sim(\\sim p) \\iff p\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 10 (PDF str. 2)',
            hint: 'Jest tylko jedna zmienna $p$, więc zrób krótką tabelkę z dwoma wierszami: $p = 1$ oraz $p = 0$.',
          },
          {
            id: 'prob-2-1-4',
            numberLabel: 'Zadanie 21',
            subtopicId: 'sub-2-1',
            subtopicTitle: 'Spójniki logiczne, budowa schematów zdań i tautologie',
            difficulty: 'latwe',
            statement: 'Udowodnij, że poniższy schemat jest tautologią (I prawo De Morgana): \\[\\sim(p \\land q) \\iff (\\sim p \\lor \\sim q)\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 10 (PDF str. 2)',
            hint: 'Zbuduj tabelkę prawdy o 4 wierszach dla wszystkich par $(p, q)$ i pokaż, że lewa oraz prawa strona mają zawsze identyczne wartości.',
            solution: {
              krok1CoMowiZadanie:
                'Mamy pokazać krok po kroku, że zdanie $\\sim(p \\land q) \\iff (\\sim p \\lor \\sim q)$ daje zawsze prawdę ($1$), niezależnie od tego, jakie wartości $0$ lub $1$ wstawimy za $p$ i $q$.',
              krok2CoWiemy: [
                'Występują dwie zmienne logiczne: $p$ oraz $q$. Istnieją dokładnie $2^2 = 4$ możliwe kombinacje ich wartości: $(1,1), (1,0), (0,1), (0,0)$.',
                'Równoważność $\\iff$ daje $1$ wtedy i tylko wtedy, gdy jej lewa i prawa strona mają tę samą wartość.',
              ],
              krok3CoObliczyc:
                'Musimy obliczyć kolumnę dla lewej strony $\\sim(p \\land q)$, kolumnę dla prawej strony $(\\sim p \\lor \\sim q)$, a na końcu kolumnę całej równoważności i sprawdzić, czy stoją w niej same jedynki.',
              krok4JakZaczynamy:
                'Dla dwóch zmiennych najczytelniejsza i najbardziej niezawodna jest pełna tabelka prawdy z 4 wierszami.',
              krok5Rozwiazanie: [
                {
                  stepNumber: 1,
                  title: 'Obliczenie lewej strony: p ∧ q oraz ~(p ∧ q)',
                  whatAndWhy:
                    'Najpierw liczymy koniunkcję $p \\land q$ (daje $1$ tylko w pierwszym wierszu, gdzie oba są $1$). Potem nakładamy negację $\\sim$, czyli odwracamy każde $1$ na $0$ i każde $0$ na $1$.',
                  mathLatex:
                    '\\begin{array}{cc|cc} p & q & p \\land q & \\sim(p \\land q) \\\\ \\hline 1 & 1 & 1 & 0 \\\\ 1 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 0 & 0 & 1 \\end{array}',
                  resultSummary: 'Lewa strona przyjmuje kolejno wartości: $0, 1, 1, 1$.',
                },
                {
                  stepNumber: 2,
                  title: 'Obliczenie prawej strony: ~p, ~q oraz (~p ∨ ~q)',
                  whatAndWhy:
                    'Negujemy osobno $p$ i $q$, a następnie łączymy je alternatywą $\\lor$ (daje $0$ tylko wtedy, gdy oba składniki są równe $0$ — czyli w pierwszym wierszu).',
                  mathLatex:
                    '\\begin{array}{cc|ccc} p & q & \\sim p & \\sim q & \\sim p \\lor \\sim q \\\\ \\hline 1 & 1 & 0 & 0 & 0 \\\\ 1 & 0 & 0 & 1 & 1 \\\\ 0 & 1 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 1 & 1 \\end{array}',
                  resultSummary: 'Prawa strona przyjmuje kolejno wartości: $0, 1, 1, 1$.',
                },
                {
                  stepNumber: 3,
                  title: 'Porównanie obu stron znakiem równoważności ⇔',
                  whatAndWhy:
                    'W każdym z 4 wierszy lewa i prawa strona są identyczne ($0$ z $0$, oraz $1$ z $1$), więc równoważność wszędzie przyjmuje wartość $1$.',
                  mathLatex:
                    '\\begin{array}{cc|ccc} p & q & \\sim(p \\land q) & \\sim p \\lor \\sim q & \\sim(p \\land q) \\iff (\\sim p \\lor \\sim q) \\\\ \\hline 1 & 1 & 0 & 0 & \\mathbf{1} \\\\ 1 & 0 & 1 & 1 & \\mathbf{1} \\\\ 0 & 1 & 1 & 1 & \\mathbf{1} \\\\ 0 & 0 & 1 & 1 & \\mathbf{1} \\end{array}',
                  resultSummary: 'W ostatniej kolumnie wyszły same jedynki — dowód zakończony.',
                },
              ],
              krok6OdpowiedzKoncowa:
                'Ponieważ w ostatniej kolumnie tabeli prawdy dla wszystkich przypadków otrzymaliśmy wartość $1$, schemat $\\sim(p \\land q) \\iff (\\sim p \\lor \\sim q)$ **jest tautologią**.',
              krok7PoChlopsku:
                'Powiedzenie „Nieprawda, że kupiłem chleb i mleko” znaczy dokładnie tyle samo co „Nie kupiłem chleba lub nie kupiłem mleka”. Sprawdziliśmy wszystkie 4 możliwe scenariusze i w każdym z nich oba zdania mają identyczną wartość.',
              krok8Protip:
                'To prawo De Morgana przyda Ci się non stop przy negowaniu wyrażeń: kiedy minus wchodzi do nawiasu, odwraca $\\land$ na $\\lor$ i odwrotnie!',
            },
          },
          {
            id: 'prob-2-1-5',
            numberLabel: 'Zadanie 14',
            subtopicId: 'sub-2-1',
            subtopicTitle: 'Spójniki logiczne, budowa schematów zdań i tautologie',
            difficulty: 'srednie',
            statement:
              'Prawdziwe jest zdanie: *„Nieprawda, że jeśli Platon założył Akademię, to jeśli Arystoteles był uczniem Platona, to Arystoteles nie uczęszczał do Akademii.”* Czy informacja ta wystarcza, by udzielić odpowiedzi na pytania: a) Czy Platon był założycielem Akademii? b) Czy Arystoteles był uczniem Platona? c) Czy Arystoteles uczęszczał do Akademii?',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 9 (PDF str. 1)',
            hint: 'Zapisz zdanie jako $\\sim[p \\Rightarrow (q \\Rightarrow \\sim r)] = 1$. Skoro negacja całości jest prawdziwa, to środek w nawiasie kwadratowym musi być fałszywy ($0$). Cofnij się po implikacjach!',
          },
          {
            id: 'prob-2-1-6',
            numberLabel: 'Zadanie 24',
            subtopicId: 'sub-2-1',
            subtopicTitle: 'Spójniki logiczne, budowa schematów zdań i tautologie',
            difficulty: 'srednie',
            statement: 'Udowodnij, że poniższy schemat jest tautologią: \\[\\bigl[(p \\Rightarrow q) \\land \\sim q\\bigr] \\Rightarrow \\sim p\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 10 (PDF str. 2)',
            hint: 'Użyj metody nie wprost: załóż, że główna implikacja daje $0$, czyli lewa strona to $1$, a $\\sim p = 0$.',
          },
          {
            id: 'prob-2-1-7',
            numberLabel: 'Zadanie 30',
            subtopicId: 'sub-2-1',
            subtopicTitle: 'Spójniki logiczne, budowa schematów zdań i tautologie',
            difficulty: 'srednie',
            statement: 'Sprawdź, czy poniższy schemat jest tautologią: \\[(p \\Rightarrow q) \\Rightarrow (q \\Rightarrow p)\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 10 (PDF str. 2)',
            hint: 'Spróbuj zrobić z głównej implikacji fałsz ($0$): potrzebujesz $(p \\Rightarrow q) = 1$ oraz $(q \\Rightarrow p) = 0$. Czy istnieje taka para $(p, q)$?',
          },
          {
            id: 'prob-2-1-8',
            numberLabel: 'Zadanie 34',
            subtopicId: 'sub-2-1',
            subtopicTitle: 'Spójniki logiczne, budowa schematów zdań i tautologie',
            difficulty: 'srednie',
            statement: 'Sprawdź, czy poniższy schemat jest tautologią: \\[\\bigl[p \\Rightarrow (p \\lor q)\\bigr] \\land \\bigl[(p \\lor q) \\Rightarrow p\\bigr]\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 10 (PDF str. 2)',
            hint: 'Żeby koniunkcja dwóch członów była fałszywa, wystarczy zepsuć drugi nawias $(p \\lor q) \\Rightarrow p$. Spróbuj $p = 0, q = 1$.',
          },
          {
            id: 'prob-2-1-9',
            numberLabel: 'Zadanie 37',
            subtopicId: 'sub-2-1',
            subtopicTitle: 'Spójniki logiczne, budowa schematów zdań i tautologie',
            difficulty: 'trudne',
            statement:
              'Sprawdź, czy poniższy schemat jest tautologią: \\[\\bigl[(p \\land q) \\Rightarrow r\\bigr] \\iff \\Bigl[\\bigl\\{(\\sim p \\lor \\sim q \\lor s) \\land \\sim(p \\land q \\land s)\\bigr\\} \\lor r\\Bigr]\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 10 (PDF str. 2)',
            hint: 'Są 4 zmienne ($p, q, r, s$ — tabelka miałaby 16 wierszy!). Rozbij na dwa przypadki: gdy $r = 1$ (obie strony są od razu równe $1$) oraz gdy $r = 0$, i sprawdź przypadek $p = 1, q = 1, r = 0, s = 0$.',
          },
          {
            id: 'prob-2-1-10',
            numberLabel: 'Zadanie 42',
            subtopicId: 'sub-2-1',
            subtopicTitle: 'Spójniki logiczne, budowa schematów zdań i tautologie',
            difficulty: 'trudne',
            statement:
              'Sprawdź, czy poniższy schemat jest tautologią: \\[\\bigl[(p \\Rightarrow q) \\land (r \\Rightarrow s)\\bigr] \\Rightarrow \\bigl[(p \\land r) \\Rightarrow (q \\land s)\\bigr]\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 10 (PDF str. 2)',
            hint: 'Metoda nie wprost działa tu w 4 linijkach! Załóż, że główna implikacja to $0$, więc $(p \\land r) \\Rightarrow (q \\land s) = 0$, co natychmiast wymusza $p = 1$ i $r = 1$.',
          },
        ],
      },
      {
        id: 'sub-2-2',
        code: '2.2',
        title: 'Wnioskowanie dedukcyjne i kwantyfikatory',
        sourceRefs: [
          'Kompendium_na_Kolokwium_z_Matematyki.pdf (str. 4–5)',
          'wszystkie_zadania_matematykas.pdf (str. 3–4, zad. 44–76)',
        ],
        theory: {
          oCoChodzi:
            'Wnioskowanie dedukcyjne polega na sprawdzeniu, czy z podanych przesłanek (faktów) **naprawdę logicznie wynika** wniosek (czyli czy schemat $\\text{Przesłanka}_1 \\land \\text{Przesłanka}_2 \\Rightarrow \\text{Wniosek}$ jest tautologią). Kwantyfikatory to z kolei skróty dla słów **„dla każdego”** ($\\forall$ / $\\bigwedge$) oraz **„istnieje taki”** ($\\exists$ / $\\bigvee$).',
          wyjasnienieOdPodstaw: [
            '**Wnioskowanie dedukcyjne**: dostajesz historyjkę (np. „Jeżeli Bogumił kocha Barbarę, to przynosi jej kwiaty. Bogumił kocha Barbarę. A więc Bogumił przynosi Barbarze kwiaty”). Zamieniasz ją na symbole: przesłanki łączysz spójnikiem „i” ($\\land$), a przed wnioskiem („a więc”, „zatem”) stawiasz strzałkę $\\Rightarrow$. Jeśli otrzymany wzór jest **tautologią**, wnioskowanie jest poprawne (dedukcyjne)!',
            '**Kwantyfikator ogólny (duży)**: w podręcznikach spotkasz dwa identyczne symbole: $\\forall_x$ (odwrócone A jak *All*) albo $\\bigwedge_x$ (jak w Twoim zbiorze zadań!). Oba czytamy dokładnie tak samo: **„Dla każdego $x$ zachodzi...”**.',
            '**Kwantyfikator szczegółowy (mały)**: zapisujemy go jako $\\exists_x$ (odwrócone E jak *Exists*) albo $\\bigvee_x$ (tak jest w Twoim zbiorze zadań!). Oba czytamy: **„Istnieje taki $x$, że...”**.',
            '**Jak oceniać wartość logiczną zdania z kwantyfikatorem?** Zdanie „Dla każdego $x$ ...” jest prawdziwe, jeśli **nie istnieje żaden kontrprzykład**. Wystarczy znaleźć JEDEN zły $x$, żeby było fałszywe! Z kolei „Istnieje $x$ ...” jest prawdziwe, jeśli uda Ci się wskazać **chociaż jeden** pasujący $x$.',
            '**Kolejność kwantyfikatorów MA OGROMNE ZNACZENIE!** Zapis $\\forall_x \\exists_y$ oznacza: najpierw ktoś wybiera $x$, a Ty możesz do niego **dopasować** swój $y$. Zapis $\\exists_y \\forall_x$ oznacza: istnieje **jeden uniwersalny** $y$, który musi zadziałać dla wszystkich $x$ naraz!',
          ],
          wzory: [
            {
              label: 'Oznaczenia kwantyfikatorów (w wykładach i w Twoim zbiorze zadań)',
              latex:
                '\\forall_x \\equiv \\bigwedge_x \\quad (\\text{„dla każdego } x\\text{”}), \\qquad \\exists_x \\equiv \\bigvee_x \\quad (\\text{„istnieje taki } x\\text{”})',
              symbolsExplanation:
                'W pliku `wszystkie_zadania_matematykas.pdf` używane są symbole $\\bigwedge$ (dla każdego) oraz $\\bigvee$ (istnieje). W `Kompendium` używane są $\\forall$ i $\\exists$. Znaczą dokładnie to samo!',
            },
            {
              label: 'Prawa negacji kwantyfikatorów',
              latex:
                '\\begin{aligned} \\neg\\!\\left(\\bigwedge_{x \\in A} \\varphi(x)\\right) &\\iff \\bigvee_{x \\in A} \\neg\\varphi(x) \\\\ \\neg\\!\\left(\\bigvee_{x \\in A} \\varphi(x)\\right) &\\iff \\bigwedge_{x \\in A} \\neg\\varphi(x) \\end{aligned}',
              symbolsExplanation:
                'Przy negowaniu odwracasz kwantyfikator ($\\bigwedge \\leftrightarrow \\bigvee$) i negujesz warunek $\\varphi(x)$ w środku. **Uwaga:** zbiór, z którego bierzemy $x$ (czyli $x \\in A$), ZAWSZE zostaje taki sam!',
            },
          ],
          przyklady: [
            {
              title: 'Dlaczego kolejność kwantyfikatorów zmienia prawdę w fałsz?',
              problem: 'Porównaj zdania $\\bigwedge_{x \\in \\mathbb{R}} \\bigvee_{y \\in \\mathbb{R}} (x + y = 0)$ oraz $\\bigvee_{y \\in \\mathbb{R}} \\bigwedge_{x \\in \\mathbb{R}} (x + y = 0)$.',
              steps: [
                'Pierwsze zdanie mówi: „Dla każdej liczby $x$ da się dobrać taką liczbę $y$, że $x + y = 0$”. To **PRAWDA ($1$)**, bo dla każdego $x$ wystarczy wybrać $y = -x$.',
                'Drugie zdanie mówi: „Istnieje jedna magiczna liczba $y$, która dodana do KAŻDEGO $x$ daje $0$”. To **FAŁSZ ($0$)**, bo żadna pojedyncza liczba nie wyzeruje jednocześnie $x = 1$ i $x = 2$.',
              ],
            },
          ],
          kiedyStosujemy: [
            'Gdy zadanie mówi „Sprawdź, czy poniższe wnioskowanie jest dedukcyjne” — zawsze zamień tekst na schemat $(\\text{przesłanki}) \\Rightarrow \\text{wniosek}$ i sprawdź metodą nie wprost, czy to tautologia.',
            'Gdy zadanie każe napisać negację zdania z kwantyfikatorami — odwracaj kolejne kwantyfikatory i na końcu zaneguj wnętrze (pamiętając o negacji implikacji $\\neg(A \\Rightarrow B) \\iff A \\land \\neg B$!).',
          ],
          coZapamietac: [
            'W zbiorze zadań $\\bigwedge$ to „dla każdego” ($\\forall$), a $\\bigvee$ to „istnieje” ($\\exists$).',
            'Nigdy nie neguj zbioru pod kwantyfikatorem (nie pisz $x \\notin \\mathbb{R}$!) — zmienia się tylko kwantyfikator i warunek za nim.',
            'Negacją nierówności $x < y$ jest $x \\ge y$ (nie zapomnij o równości!).',
          ],
          protipy: [
            'Żeby szybko obalić zdanie z $\\bigwedge$ („dla każdego”), po prostu podaj **jeden konkretny przykład liczbowy**, dla którego warunek nie działa (np. $x = 0$ albo $x = 1$).',
            'Żeby udowodnić zdanie z $\\bigvee$ („istnieje”), wystarczy wskazać **jedną pasującą liczbę** i sprawdzić, że warunek działa.',
          ],
          najczestszeBledy: [
            'Mylenie $\\bigwedge$ (duże „i”, czyli „dla każdego”) z $\\bigvee$ (duże „lub”, czyli „istnieje”). Skojarzenie: daszek $\\bigwedge$ wygląda jak litera **A** bez kreski (*All* = dla każdego).',
            'Błędne negowanie implikacji stojącej za kwantyfikatorem: negacja $\\bigwedge_x (A(x) \\Rightarrow B(x))$ to $\\bigvee_x (A(x) \\land \\neg B(x))$, a NIE $\\bigvee_x (A(x) \\Rightarrow \\neg B(x))$.',
          ],
        },
        problems: [
          {
            id: 'prob-2-2-1',
            numberLabel: 'Zadanie 44',
            subtopicId: 'sub-2-2',
            subtopicTitle: 'Wnioskowanie dedukcyjne i kwantyfikatory',
            difficulty: 'latwe',
            statement:
              'Sprawdź, czy poniższe wnioskowanie jest dedukcyjne: *„Jeżeli Bogumił kocha Barbarę, to przynosi jej kwiaty. Bogumił kocha Barbarę. A więc Bogumił przynosi Barbarze kwiaty.”*',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 11 (PDF str. 3)',
            hint: 'Oznacz $p$: Bogumił kocha Barbarę, $q$: Bogumił przynosi jej kwiaty. Zapisz schemat $[(p \\Rightarrow q) \\land p] \\Rightarrow q$ i sprawdź, czy to tautologia.',
          },
          {
            id: 'prob-2-2-2',
            numberLabel: 'Zadanie 45',
            subtopicId: 'sub-2-2',
            subtopicTitle: 'Wnioskowanie dedukcyjne i kwantyfikatory',
            difficulty: 'latwe',
            statement:
              'Sprawdź, czy poniższe wnioskowanie jest dedukcyjne: *„Jeżeli Bogumił kocha Barbarę, to przynosi jej kwiaty. Bogumił przynosi Barbarze kwiaty. A więc Bogumił kocha Barbarę.”*',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 11 (PDF str. 3)',
            hint: 'To schemat $[(p \\Rightarrow q) \\land q] \\Rightarrow p$. Spróbuj wstawić $p = 0$ (nie kocha) i $q = 1$ (przynosi kwiaty z uprzejmości).',
          },
          {
            id: 'prob-2-2-3',
            numberLabel: 'Zadanie 54',
            subtopicId: 'sub-2-2',
            subtopicTitle: 'Wnioskowanie dedukcyjne i kwantyfikatory',
            difficulty: 'latwe',
            statement: 'Zapisz zdanie, używając symboli kwantyfikatorów: *„Kwadrat każdej liczby rzeczywistej jest nieujemny.”*',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 11 (PDF str. 3)',
            hint: '„Każdej liczby rzeczywistej” to $\\bigwedge_{x \\in \\mathbb{R}}$, a „nieujemny” znaczy $\\ge 0$.',
          },
          {
            id: 'prob-2-2-4',
            numberLabel: 'Zadanie 55',
            subtopicId: 'sub-2-2',
            subtopicTitle: 'Wnioskowanie dedukcyjne i kwantyfikatory',
            difficulty: 'latwe',
            statement: 'Zapisz zdanie, używając symboli kwantyfikatorów: *„Funkcja $f(x) = e^x$ przyjmuje wartości dodatnie w całym zbiorze liczb rzeczywistych.”*',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 11 (PDF str. 3)',
            hint: '„W całym zbiorze liczb rzeczywistych” to $\\bigwedge_{x \\in \\mathbb{R}}$, a „wartości dodatnie” to $e^x > 0$.',
          },
          {
            id: 'prob-2-2-5',
            numberLabel: 'Zadanie 46',
            subtopicId: 'sub-2-2',
            subtopicTitle: 'Wnioskowanie dedukcyjne i kwantyfikatory',
            difficulty: 'srednie',
            statement:
              'Sprawdź, czy poniższe wnioskowanie jest dedukcyjne: *„Jan pracuje w firmie X. Jeżeli Jan jest lojalny wobec firmy, w której pracuje, to może spać spokojnie. Jan nie jest lojalny wobec firmy X. Zatem Jan nie może spać spokojnie.”*',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 11 (PDF str. 3)',
            hint: 'Zapisz schemat z przesłankami $p \\Rightarrow q$ oraz $\\sim p$ i wnioskiem $\\sim q$. Sprawdź, co się dzieje, gdy $p = 0$ i $q = 1$.',
          },
          {
            id: 'prob-2-2-6',
            numberLabel: 'Zadanie 58',
            subtopicId: 'sub-2-2',
            subtopicTitle: 'Wnioskowanie dedukcyjne i kwantyfikatory',
            difficulty: 'srednie',
            statement:
              'Zapisz zdania, używając symboli kwantyfikatorów, i oceń ich wartość logiczną:\nA) Istnieje liczba rzeczywista mniejsza od każdej liczby dodatniej.\nB) Dla każdej liczby dodatniej istnieje liczba od niej mniejsza.\nC) Dla każdej liczby naturalnej istnieje liczba rzeczywista większa od niej.\nD) Istnieje liczba rzeczywista większa od każdej liczby naturalnej.\nOceń wartość logiczną implikacji: a) $A \\Rightarrow B$, b) $C \\Rightarrow D$.',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 12 (PDF str. 4)',
            hint: 'W zdaniu A sprawdź liczbę $x = 0$ (lub $x = -1$) — czy jest mniejsza od każdej liczby dodatniej? W zdaniu D zastanów się, czy istnieje największa liczba naturalna.',
          },
          {
            id: 'prob-2-2-7',
            numberLabel: 'Zadanie 59',
            subtopicId: 'sub-2-2',
            subtopicTitle: 'Wnioskowanie dedukcyjne i kwantyfikatory',
            difficulty: 'srednie',
            statement: 'Sprawdź, czy prawdziwe jest zdanie: \\[\\bigvee_{x \\in \\mathbb{R}} \\bigvee_{y \\in \\mathbb{R}} \\bigl(x^2 + y^2 = (x + y)^2\\bigr)\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 12 (PDF str. 4)',
            hint: 'Rozpisz $(x + y)^2 = x^2 + 2xy + y^2$, skróć $x^2 + y^2$ po obu stronach i sprawdź, czy istnieje choć jedna para $(x, y)$ dająca $2xy = 0$.',
          },
          {
            id: 'prob-2-2-8',
            numberLabel: 'Zadanie 63',
            subtopicId: 'sub-2-2',
            subtopicTitle: 'Wnioskowanie dedukcyjne i kwantyfikatory',
            difficulty: 'srednie',
            statement: 'Oceń wartość logiczną zdania i napisz jego negację: \\[\\bigwedge_{x \\in \\mathbb{R}} \\bigvee_{y \\in \\mathbb{R}} \\bigl(x^2 - xy > 0\\bigr)\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 12 (PDF str. 4)',
            hint: 'Sprawdź podstępny przypadek $x = 0$! Czy wtedy dla jakiegokolwiek $y$ nierówność $0^2 - 0 \\cdot y > 0$ może być prawdziwa?',
          },
          {
            id: 'prob-2-2-9',
            numberLabel: 'Zadanie 50',
            subtopicId: 'sub-2-2',
            subtopicTitle: 'Wnioskowanie dedukcyjne i kwantyfikatory',
            difficulty: 'trudne',
            statement:
              'Sprawdź, czy poniższe wnioskowanie jest dedukcyjne: *„Jeżeli pan M. popełnił czyn przestępczy, to o ile czyn ten został ujawniony, to pan M. był karany sądownie; lecz pan M. nie był karany sądownie; a zatem pan M. nie popełnił czynu przestępczego lub czyn ten nie został ujawniony.”*',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 11 (PDF str. 3)',
            hint: 'Zapisz zdania $p$ (popełnił czyn), $q$ (został ujawniony), $r$ (był karany). Schemat to $\\{[p \\Rightarrow (q \\Rightarrow r)] \\land \\sim r\\} \\Rightarrow (\\sim p \\lor \\sim q)$. Użyj metody nie wprost!',
          },
          {
            id: 'prob-2-2-10',
            numberLabel: 'Zadanie 71',
            subtopicId: 'sub-2-2',
            subtopicTitle: 'Wnioskowanie dedukcyjne i kwantyfikatory',
            difficulty: 'trudne',
            statement:
              'Sprawdź, czy prawdziwe jest podane zdanie i zapisz jego negację: \\[\\bigvee_{x \\in \\mathbb{Z} \\setminus \\{-4, -1\\}} \\left[ \\left( \\frac{1}{x + 1} > \\frac{1}{x + 4} \\right) \\land \\left( \\frac{2x - 1}{3x + 2} \\ge -2 \\right) \\right] \\Rightarrow x^2 + 5 = 6\\]',
            sourceFile: 'wszystkie_zadania_matematykas.pdf',
            sourcePage: 'str. 12 (PDF str. 4)',
            hint: 'Zauważ, że na początku stoi kwantyfikator „istnieje $x$” ($\\bigvee$). Żeby cała implikacja była prawdziwa dla pewnego $x \\in \\mathbb{Z} \\setminus \\{-4, -1\\}$, wystarczy znaleźć choć jeden taki $x$, dla którego albo następnik $x^2 + 5 = 6$ jest prawdziwy ($x = 1$), albo poprzednik jest fałszywy!',
          },
        ],
      },
    ],
  },
];
