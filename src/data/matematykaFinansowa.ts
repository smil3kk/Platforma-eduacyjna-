import type { SubjectModuleData } from '../types/subjectContent.ts';

export const matematykaFinansowaData: SubjectModuleData = {
  subjectId: 'matematyka-finansowa',
  title: 'Matematyka Finansowa',
  subtitle:
    'Procenty, lokaty, kredyty i opłacalność inwestycji wytłumaczone prostym językiem — ze wzorami i funkcjami polskiego Excela.',
  accent: 'emerald',
  cheatSheetSections: [
    {
      id: 'mf-sec-procenty',
      title: '1. Procent prosty i procent złożony',
      subtitle: 'Jak rosną pieniądze na lokacie i dlaczego czas działa na Twoją korzyść.',
      cards: [
        {
          id: 'mf-card-procent-prosty',
          title: 'Procent prosty',
          whatIsIt:
            'Odsetki liczy się zawsze tylko od kwoty, którą wpłaciłeś na samym początku. Same odsetki nie zarabiają kolejnych odsetek.',
          lifeAnalogy:
            'Jak wynajem mieszkania za stały czynsz: co miesiąc dostajesz tę samą kwotę, ale sama kwota bazowa nie rośnie.',
          simpleExample:
            'Wpłacasz 1000 zł na 5% rocznie na 3 lata. Co roku dostajesz 50 zł, więc po 3 latach masz 1000 + 3 × 50 = 1150 zł.',
          formulaLabel: 'Wzór matematyczny i Excel',
          formulaOrSyntax: 'Kn = K0 * (1 + r * n)   |   =B2*(1+C2*D2)',
          keywords: ['procent prosty', 'odsetki', 'lokata', 'Kn', 'K0'],
        },
        {
          id: 'mf-card-procent-zlozony',
          title: 'Procent złożony (kapitalizacja)',
          whatIsIt:
            'Po każdym okresie bank dopisuje odsetki do Twoich pieniędzy. W kolejnym roku procent liczy się już od większej kwoty.',
          lifeAnalogy:
            'Jak kula śnieżna tocząca się z górki: im dalej się toczy, tym więcej śniegu do siebie przykleja i rośnie coraz szybciej.',
          simpleExample:
            'Wpłacasz 1000 zł na 10% rocznie na 2 lata. Po 1. roku masz 1100 zł. W 2. roku 10% liczy się od 1100 zł, czyli dostajesz 110 zł i masz 1210 zł.',
          formulaLabel: 'Wzór matematyczny i Excel',
          formulaOrSyntax: 'Kn = K0 * (1 + r)^n   |   =B2*(1+C2)^D2',
          keywords: ['procent złożony', 'kapitalizacja', 'kula śnieżna', 'odsetki'],
        },
        {
          id: 'mf-card-podokresy',
          title: 'Kapitalizacja miesięczna i kwartalna',
          whatIsIt:
            'Gdy bank dopisuje odsetki częściej niż raz w roku (np. 12 razy w roku co miesiąc), dzielisz roczną stopę przez liczbę okresów w roku (m), a liczbę lat mnożysz przez m.',
          lifeAnalogy:
            'Zamiast zjeść cały tort raz w roku, kroisz go na 12 kawałków i dostajesz po kawałku co miesiąc — a każdy kawałek od razu zaczyna pracować.',
          simpleExample:
            'Lokata 1000 zł na 6% rocznie na 2 lata z kapitalizacją miesięczną (m = 12): miesięczna stopa to 6%/12 = 0,5%, a okresów jest 2 × 12 = 24.',
          formulaLabel: 'Wzór matematyczny i Excel',
          formulaOrSyntax: 'Kn = K0 * (1 + r/m)^(n*m)   |   =B2*(1+C2/12)^(D2*12)',
          keywords: ['kapitalizacja miesięczna', 'kwartalna', 'podokresy', 'm'],
        },
      ],
    },
    {
      id: 'mf-sec-czas',
      title: '2. Wartość pieniądza w czasie',
      subtitle: 'Dlaczego 1000 zł dzisiaj jest warte więcej niż 1000 zł za rok.',
      cards: [
        {
          id: 'mf-card-w-przyszla',
          title: 'Wartość przyszła — funkcja W.PRZYSZŁA',
          whatIsIt:
            'Pokazuje, ile pieniędzy uzbierasz w przyszłości, jeśli wpłacisz kwotę teraz albo będziesz odkładać regularnie co miesiąc.',
          lifeAnalogy:
            'Jak wrzucanie co miesiąc 200 zł do skarbonki, która dodatkowo co miesiąc dopisuje Ci mały bonus od banku.',
          simpleExample:
            'Odkładasz po 300 zł miesięcznie przez 24 miesiące przy oprocentowaniu 6% rocznie (0,5% miesięcznie). Wpłaty wpisujesz z minusem, bo pieniądze wychodzą z kieszeni.',
          formulaLabel: 'Wzór w polskim Excelu',
          formulaOrSyntax: '=W.PRZYSZŁA(6%/12; 24; -300; 0)',
          keywords: ['W.PRZYSZŁA', 'wartość przyszła', 'oszczędzanie', 'excel'],
        },
        {
          id: 'mf-card-w-biezaca',
          title: 'Wartość bieżąca (dyskontowanie) — W.BIEŻĄCA',
          whatIsIt:
            'Działa odwrotnie niż lokata. Sprawdza, ile pieniędzy musisz mieć DZIŚ, żeby za kilka lat urosły do wybranej kwoty.',
          lifeAnalogy:
            'Chcesz za 3 lata kupić rower za 3000 zł. Pytasz: „ile muszę wrzucić na lokatę dzisiaj, żeby samo urosło do 3000 zł?”.',
          simpleExample:
            'Chcesz mieć 5000 zł za 2 lata przy stopie 5% rocznie. Wpisujesz 5000 jako wartość przyszłą i Excel pokazuje, ile musisz wpłacić dziś.',
          formulaLabel: 'Wzór w polskim Excelu',
          formulaOrSyntax: '=W.BIEŻĄCA(5%; 2; 0; -5000)',
          keywords: ['W.BIEŻĄCA', 'dyskontowanie', 'wartość bieżąca', 'excel'],
        },
        {
          id: 'mf-card-stopa-efektywna',
          title: 'Stopa nominalna a efektywna',
          whatIsIt:
            'Stopa nominalna to liczba z reklamy banku. Stopa efektywna pokazuje realny zysk w ciągu roku, gdy uwzględnisz częstą kapitalizację.',
          lifeAnalogy:
            'Cena na metce bez promocji to stopa nominalna. Realna kwota, którą widzisz na paragonie po wszystkim, to stopa efektywna.',
          simpleExample:
            'Lokata 12% rocznie z kapitalizacją miesięczną daje w rzeczywistości około 12,68% w skali roku, a nie równe 12%.',
          formulaLabel: 'Wzór matematyczny i Excel',
          formulaOrSyntax: 'r_ef = (1 + r/m)^m - 1   |   =(1+C2/12)^12-1',
          keywords: ['stopa efektywna', 'nominalna', 'porównanie lokat'],
        },
      ],
    },
    {
      id: 'mf-sec-kredyty-inwestycje',
      title: '3. Kredyty, raty i opłacalność inwestycji',
      subtitle: 'Jak policzyć miesięczną ratę kredytu i sprawdzić, czy biznes się opłaca.',
      cards: [
        {
          id: 'mf-card-rata',
          title: 'Stała rata kredytu — funkcja RATA',
          whatIsIt:
            'Liczy dokładną miesięczną (lub roczną) ratę kredytu, gdy płacisz co miesiąc tyle samo.',
          lifeAnalogy:
            'Jak kupno laptopa na raty 0% albo z procentem: sklep dzieli kwotę i odsetki na równe miesięczne przelewy.',
          simpleExample:
            'Bierzesz 12 000 zł kredytu na 12 miesięcy przy oprocentowaniu 9% rocznie. Stopę dzielisz na 12 miesięcy, a kwotę kredytu wpisujesz z minusem, żeby wynik wyszedł dodatni.',
          formulaLabel: 'Wzór w polskim Excelu',
          formulaOrSyntax: '=RATA(9%/12; 12; -12000)',
          keywords: ['RATA', 'kredyt', 'raty równe', 'annuitetowa', 'excel'],
        },
        {
          id: 'mf-card-raty-rowne-malejace',
          title: 'Raty równe a raty malejące',
          whatIsIt:
            'W ratach równych co miesiąc przelewasz bankowi tę samą kwotę. W ratach malejących na początku płacisz więcej, ale szybciej spłacasz dług i w sumie oddajesz mniej odsetek.',
          lifeAnalogy:
            'Raty równe to bieg stałym tempem przez cały maraton. Raty malejące to mocny start pod górkę, dzięki któremu potem jest coraz lżej i taniej.',
          simpleExample:
            'Kredyt 10 000 zł na 10 miesięcy: przy ratach malejących część kapitałowa to zawsze 1000 zł miesięcznie, a odsetki maleją z każdym miesiącem.',
          formulaLabel: 'Część kapitałowa w racie malejącej',
          formulaOrSyntax: 'Rata_kapitałowa = Kwota_kredytu / Liczba_rat   |   =B2/C2',
          keywords: ['raty równe', 'raty malejące', 'odsetki', 'kredyt'],
        },
        {
          id: 'mf-card-npv-irr',
          title: 'Czy inwestycja się opłaca? (NPV i IRR)',
          whatIsIt:
            'NPV liczy, ile pieniędzy „na czysto” zarobi projekt w dzisiejszych złotówkach. Jeśli NPV jest większe od zera, projekt się opłaca. IRR to procentowy zwrot z projektu.',
          lifeAnalogy:
            'Kupujesz food trucka za 50 000 zł. NPV mówi, czy pieniądze, które zarobisz przez 3 lata, wystarczą na zwrot tych 50 000 zł i jeszcze dadzą ekstra zysk ponad zwykłą lokatę.',
          simpleExample:
            'Wydajesz dziś -10 000 zł (komórka B2), a przez 3 lata wpływa po 4 500 zł (B3:B5). Przy stopie 8% liczysz NPV z przyszłych wpływów i dodajesz ujemny wydatek z dnia zero.',
          formulaLabel: 'Wzór w polskim Excelu (uwaga na B2 poza NPV!)',
          formulaOrSyntax: '=NPV(8%; B3:B5) + B2',
          keywords: ['NPV', 'IRR', 'inwestycja', 'opłacalność', 'przepływy'],
        },
      ],
    },
  ],
  quizQuestions: [
    {
      id: 'mf-q1',
      topicTag: 'Procent prosty',
      question:
        'Wpłacasz 2000 zł na 5% rocznie na 2 lata przy procencie prostym. Ile pieniędzy wypłacisz na koniec?',
      options: ['2200 zł', '2205 zł', '2100 zł', '2400 zł'],
      correctIndex: 0,
      explanation:
        'Przy procencie prostym co roku dostajesz 5% z 2000 zł, czyli 100 zł. Po 2 latach to 200 zł odsetek, więc razem 2200 zł.',
    },
    {
      id: 'mf-q2',
      topicTag: 'Procent złożony',
      question:
        'Wpłacasz 1000 zł na 10% rocznie na 2 lata z kapitalizacją roczną. Ile będziesz mieć po 2 latach?',
      options: ['1210 zł', '1200 zł', '1100 zł', '1220 zł'],
      correctIndex: 0,
      explanation:
        'Po 1. roku masz 1100 zł. W 2. roku 10% liczy się już od 1100 zł (czyli +110 zł). Razem: 1100 + 110 = 1210 zł.',
    },
    {
      id: 'mf-q3',
      topicTag: 'W.PRZYSZŁA',
      question:
        'Która polska funkcja Excela policzy, ile uzbierasz na lokacie po kilku latach oszczędzania?',
      options: ['W.PRZYSZŁA', 'W.BIEŻĄCA', 'RATA', 'LICZ.JEŻELI'],
      correctIndex: 0,
      explanation:
        'W.PRZYSZŁA oznacza wartość przyszłą — czyli ile pieniędzy będziesz mieć na końcu oszczędzania.',
    },
    {
      id: 'mf-q4',
      topicTag: 'RATA',
      question:
        'Bierzesz kredyt na 36 miesięcy przy oprocentowaniu 12% w skali roku. Co wpiszesz jako pierwszy argument funkcji RATA?',
      options: ['12%/12 (czyli 1% na miesiąc)', '12% (całą stopę roczną)', '36', '12%*36'],
      correctIndex: 0,
      explanation:
        'Stopa procentowa musi pasować do długości jednego okresu. Skoro raty są miesięczne (36 miesięcy), roczne 12% trzeba podzielić przez 12.',
    },
    {
      id: 'mf-q5',
      topicTag: 'NPV',
      question:
        'Kiedy inwestycja jest opłacalna według kryterium NPV?',
      options: [
        'Gdy NPV jest większe od 0.',
        'Gdy NPV jest mniejsze od 0.',
        'Gdy NPV jest równe początkowemu wydatkowi.',
        'Zawsze, gdy przepływy w ostatnim roku są dodatnie.',
      ],
      correctIndex: 0,
      explanation:
        'Dodatnie NPV oznacza, że projekt zarabia więcej, niż wymaga minimalna stopa zwrotu — czyli zostawia realny zysk ponad koszt pieniądza.',
    },
    {
      id: 'mf-q6',
      topicTag: 'NPV w Excelu',
      question:
        'W B2 masz dzisiejszy wydatek -5000 zł, a w B3:B5 wpływy za lata 1–3. Jak poprawnie policzyć NPV w Excelu przy stopie 10%?',
      options: [
        '=NPV(10%; B3:B5) + B2',
        '=NPV(10%; B2:B5)',
        '=SUMA(B2:B5) * 10%',
        '=W.PRZYSZŁA(10%; 3; B2)',
      ],
      correctIndex: 0,
      explanation:
        'Funkcja NPV w Excelu dyskontuje wszystko, co jest w jej nawiasie, jakby działo się dopiero za rok. Dzisiejszy wydatek (rok 0, czyli B2) trzeba dodać POZA funkcją NPV.',
    },
    {
      id: 'mf-q7',
      topicTag: 'Raty kredytu',
      question:
        'Który rodzaj rat oznacza niższy łączny koszt odsetek dla całego kredytu?',
      options: [
        'Raty malejące.',
        'Raty równe.',
        'Oba dają dokładnie taką samą sumę odsetek.',
        'Zależy wyłącznie od dnia miesiąca, w którym płacisz ratę.',
      ],
      correctIndex: 0,
      explanation:
        'Przy ratach malejących od samego początku spłacasz większą część kapitału, więc szybciej maleje dług, od którego bank nalicza odsetki.',
    },
    {
      id: 'mf-q8',
      topicTag: 'Kapitalizacja',
      question:
        'Dwa banki oferują 6% w skali roku. Bank A kapitalizuje odsetki raz w roku, a Bank B co miesiąc. Gdzie zarobisz więcej?',
      options: [
        'W Banku B (kapitalizacja miesięczna).',
        'W Banku A (kapitalizacja roczna).',
        'W obu bankach dokładnie tyle samo.',
        'Nie da się tego sprawdzić bez znajomości kwoty.',
      ],
      correctIndex: 0,
      explanation:
        'Im częściej bank dopisuje odsetki, tym szybciej zaczynają one zarabiać kolejne odsetki — dlatego stopa efektywna w Banku B jest wyższa.',
    },
    {
      id: 'mf-q9',
      topicTag: 'W.BIEŻĄCA',
      question:
        'Co robi dyskontowanie (funkcja W.BIEŻĄCA)?',
      options: [
        'Przelicza przyszłą kwotę pieniędzy na jej dzisiejszą wartość.',
        'Dodaje podatek VAT do ceny towaru.',
        'Liczy średnią cenę akcji z ostatniego tygodnia.',
        'Zamienia procent prosty na ratę kredytu.',
      ],
      correctIndex: 0,
      explanation:
        'Dyskontowanie to „cofanie pieniędzy w czasie” — sprawdza, ile warta jest dziś obietnica otrzymania gotówki w przyszłości.',
    },
    {
      id: 'mf-q10',
      topicTag: 'Wartość pieniądza',
      question:
        'Dlaczego 1000 zł otrzymane dziś jest warte więcej niż 1000 zł otrzymane za rok?',
      options: [
        'Bo dzisiejsze 1000 zł można od razu wpłacić na lokatę lub zainwestować i przez rok zarobi odsetki.',
        'Bo banknoty za rok będą mniej warte tylko przez ich zniszczenie.',
        'To nieprawda — 1000 zł zawsze ma taką samą wartość.',
        'Bo banki pobierają opłatę za czekanie.',
      ],
      correctIndex: 0,
      explanation:
        'Pieniądz dostępny dzisiaj może od razu pracować na procent (a dodatkowo z czasem inflacja obniża siłę nabywczą gotówki).',
    },
  ],
  practiceExercises: [
    {
      id: 'mf-ex-1',
      numberLabel: 'Zadanie 1',
      title: 'Ile uzbierasz na lokacie? (W.PRZYSZŁA)',
      difficulty: 'podstawowe',
      task: 'W komórce B5 napisz formułę w polskim Excelu, która obliczy, ile pieniędzy będziesz mieć po 3 latach, jeśli wpłacasz dziś 4000 zł (B2) na lokatę 6% rocznie (B3) z kapitalizacją miesięczną.',
      table: {
        caption: 'Parametry lokaty bankowej (komórki A1:B5)',
        columns: ['Wiersz', 'A (Opis)', 'B (Wartość)'],
        rows: [
          ['2', 'Kwota startowa (wpłata)', '4000'],
          ['3', 'Stopa roczna', '6%'],
          ['4', 'Liczba lat', '3'],
          ['5', 'Kwota po 3 latach', '?'],
        ],
      },
      hint: 'Użyj funkcji W.PRZYSZŁA. Pamiętaj: kapitalizacja miesięczna oznacza stopę B3/12 oraz liczbę okresów B4*12. Regularna dopłata wynosi 0.',
      stepByStep: [
        'Wpisz w komórce B5: =W.PRZYSZŁA(.',
        'Pierwszy argument to stopa miesięczna: B3/12.',
        'Drugi argument to liczba wszystkich miesięcy: B4*12 (czyli 36).',
        'Trzeci argument to comiesięczna dopłata — tutaj nic nie dopłacasz, więc wpisz 0.',
        'Czwarty argument to wpłata początkowa z minusem (pieniądze wychodzą z kieszeni): -B2.',
        'Wynik to około 4786,72 zł.',
      ],
      solutionFormula: '=W.PRZYSZŁA(B3/12; B4*12; 0; -B2)',
      solutionExplanation:
        'Przez 36 miesięcy po 0,5% miesięcznie kapitał 4000 zł rośnie z kapitalizacją odsetek do około 4786,72 zł.',
      keywords: ['W.PRZYSZŁA', 'lokata', 'kapitalizacja miesięczna', 'excel'],
    },
    {
      id: 'mf-ex-2',
      numberLabel: 'Zadanie 2',
      title: 'Miesięczna rata kredytu na samochód (RATA)',
      difficulty: 'podstawowe',
      task: 'W komórce B5 policz wysokość stałej miesięcznej raty kredytu na kwotę 24 000 zł na 24 miesiące przy oprocentowaniu 10% w skali roku.',
      table: {
        caption: 'Warunki kredytu gotówkowego (komórki A1:B5)',
        columns: ['Wiersz', 'A (Parametr)', 'B (Wartość)'],
        rows: [
          ['2', 'Kwota kredytu', '24000'],
          ['3', 'Oprocentowanie roczne', '10%'],
          ['4', 'Liczba miesięcy', '24'],
          ['5', 'Miesięczna rata', '?'],
        ],
      },
      hint: 'Użyj funkcji RATA. Podziel stopę roczną przez 12, a kwotę kredytu wpisz z minusem (-B2), żeby wynik wyszedł jako liczba dodatnia.',
      stepByStep: [
        'W komórce B5 zacznij od =RATA(.',
        'Podaj stopę na jeden miesiąc: B3/12.',
        'Podaj liczbę rat miesięcznych: B4 (czyli 24).',
        'Podaj kwotę kredytu ze znakiem minus: -B2.',
        'Zamknij nawias — otrzymasz około 1107,48 zł miesięcznie.',
      ],
      solutionFormula: '=RATA(B3/12; B4; -B2)',
      solutionExplanation:
        'Przy kredycie 24 000 zł na 24 miesiące i 10% rocznie stała miesięczna rata wynosi około 1107,48 zł.',
      keywords: ['RATA', 'kredyt', 'samochód', 'miesięczna'],
    },
    {
      id: 'mf-ex-3',
      numberLabel: 'Zadanie 3',
      title: 'Ile odłożyć dziś na cel za 4 lata? (W.BIEŻĄCA)',
      difficulty: 'srednie',
      task: 'Chcesz mieć za 4 lata dokładnie 15 000 zł na wakacje marzeń. Bank daje 5% rocznie (kapitalizacja roczna). Napisz w B5 formułę, która policzy, ile musisz wpłacić dzisiaj.',
      table: {
        caption: 'Plan oszczędzania na cel (komórki A1:B5)',
        columns: ['Wiersz', 'A (Opis)', 'B (Wartość)'],
        rows: [
          ['2', 'Cel do uzbierania', '15000'],
          ['3', 'Stopa roczna', '5%'],
          ['4', 'Liczba lat', '4'],
          ['5', 'Wpłata dzisiaj', '?'],
        ],
      },
      hint: 'Szukasz dzisiejszej kwoty z przyszłego celu, więc użyj funkcji W.BIEŻĄCA. Regularna rata to 0, a cel wpisz jako czwarty argument (-B2).',
      stepByStep: [
        'Wpisz w B5: =W.BIEŻĄCA(.',
        'Pierwszy argument to stopa roczna: B3.',
        'Drugi argument to liczba lat: B4.',
        'Trzeci argument to stałe dopłaty roczne: 0.',
        'Czwarty argument to przyszły cel z minusem: -B2.',
        'Wynik to około 12 340,54 zł — tyle wystarczy wpłacić dzisiaj.',
      ],
      solutionFormula: '=W.BIEŻĄCA(B3; B4; 0; -B2)',
      solutionExplanation:
        'Jeśli wpłacisz dziś 12 340,54 zł na 5% rocznie, to po 4 latach odsetki dopiszą brakujące 2659,46 zł i otrzymasz dokładnie 15 000 zł.',
      keywords: ['W.BIEŻĄCA', 'dyskontowanie', 'cel', 'oszczędzanie'],
    },
    {
      id: 'mf-ex-4',
      numberLabel: 'Zadanie 4',
      title: 'Ocena opłacalności zakupu maszyny (NPV + JEŻELI)',
      difficulty: 'egzaminacyjne',
      task: 'W komórce B7 policz NPV inwestycji dla stopy dyskontowej 8% (komórka B1). Następnie w B8 napisz formułę JEŻELI, która wyświetli „Opłaca się” gdy NPV > 0, albo „Nie opłaca się”.',
      table: {
        caption: 'Przepływy pieniężne projektu (komórki A1:B8)',
        columns: ['Wiersz', 'A (Okres)', 'B (Kwota zł / parametr)'],
        rows: [
          ['1', 'Stopa dyskontowa', '8%'],
          ['2', 'Rok 0 (zakup maszyny)', '-20000'],
          ['3', 'Rok 1 (wpływ)', '8000'],
          ['4', 'Rok 2 (wpływ)', '9000'],
          ['5', 'Rok 3 (wpływ)', '8500'],
          ['7', 'Wartość NPV', '?'],
          ['8', 'Decyzja', '?'],
        ],
      },
      hint: 'Pamiętaj o złotej zasadzie Excela: B2 (Rok 0) dodajesz POZA funkcją NPV! Do NPV trafiają tylko lata 1–3 (B3:B5).',
      stepByStep: [
        'W komórce B7 wpisz =NPV(B1; B3:B5) + B2.',
        'Excel zdyskontuje wpływy z lat 1–3 (około 21 866 zł) i odejmie wydatek 20 000 zł.',
        'NPV wyniesie około +1866,77 zł (jest większe od zera!).',
        'W komórce B8 wpisz =JEŻELI(B7>0; "Opłaca się"; "Nie opłaca się").',
      ],
      solutionFormula:
        '=NPV(B1; B3:B5)+B2   |   =JEŻELI(B7>0; "Opłaca się"; "Nie opłaca się")',
      solutionExplanation:
        'Ponieważ NPV wynosi około +1866,77 zł (> 0), zakup maszyny przynosi czysty zysk ponad wymaganą stopę 8%, więc decyzja to „Opłaca się”.',
      keywords: ['NPV', 'JEŻELI', 'inwestycja', 'przepływy', 'decyzja'],
    },
  ],
};
