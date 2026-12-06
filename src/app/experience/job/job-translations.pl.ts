import {JobInfo} from './job.model';

export type JobTranslation = Partial<Pick<JobInfo, 'position' | 'description' | 'mainResponsibilities' | 'additionalResponsibilities'>>;

/** Polish versions of job texts, keyed by company name. Missing fields fall back to English. */
export const JOB_TRANSLATIONS_PL: Record<string, JobTranslation> = {
  'Smartfrigo': {
    mainResponsibilities: [
      'projektowanie i implementacja funkcjonalności serwisu (backend PHP / frontend JS, HTML, CSS)',
      'testowanie zaimplementowanych funkcjonalności',
      'tworzenie dokumentacji',
    ],
    description:
      'Stworzenie giełdy transportu chłodniczego. Platforma pozwalająca optymalizować koszty transportu poprzez sprzedaż / wynajem przestrzeni ładunkowej na wybranych odcinkach trasy dużych samochodów ciężarowych',
  },
  'Allegro': {
    mainResponsibilities: [
      'projektowanie i rozwój rozwiązań backendowych, frontendowych i Big Data dla krytycznych biznesowo platform',
      'udział w projektowaniu architektury oprogramowania i rozwiązań w dużym rozproszonym ekosystemie składającym się z ponad 1000 mikroserwisów',
      'projektowanie skalowalnych REST API oraz mechanizmów integracji między systemami wewnętrznymi i zewnętrznymi',
      'optymalizacja wydajności aplikacji, zapytań do baz danych i modeli danych pod duże obciążenia',
      'projektowanie i wdrażanie rozwiązań monitoringu i obserwowalności systemów produkcyjnych',
      'tworzenie testów automatycznych na wszystkich poziomach: jednostkowych, integracyjnych i end-to-end',
      'code review oraz promowanie dobrych praktyk inżynierskich, utrzymywalności i jakości oprogramowania',
      'udział w inicjatywach Proof of Concept i ocenie technologii wspierających rozwój platformy',
      'wspieranie interesariuszy biznesowych poprzez przekładanie wymagań funkcjonalnych na skalowalne rozwiązania techniczne',
      'rozwój narzędzi wewnętrznych opartych o technologie Big Data poprawiających efektywność operacyjną',
      'wkład w doskonałość inżynierską poprzez ciągłe usprawnianie procesów wytwórczych, architektury i jakości kodu',
    ],
    additionalResponsibilities: [
      'prowadzenie wewnętrznych warsztatów technicznych i sesji dzielenia się wiedzą',
      'udział w procesach rekrutacyjnych – prowadzenie rozmów technicznych i ocena kandydatów',
      'mentor podczas firmowych hackathonów oraz wsparcie we wdrażaniu nowych inżynierów',
      'udział w dyżurach produkcyjnych 24/7, rozwiązywanie krytycznych incydentów i dbanie o stabilność platformy',
    ],
    description: 'Allegro to jedna z największych platform e-commerce w Europie Środkowo-Wschodniej, obsługująca miliony użytkowników i działająca w oparciu o wysoce rozproszoną architekturę złożoną z ponad 1000 mikroserwisów. Przez blisko siedem lat pracy w firmie brałem udział w wielu strategicznych inicjatywach w obszarach Produktu, Finansów, Dostaw i Big Data, pracując nad systemami odpowiedzialnymi za kluczowe procesy biznesowe i duży ruch.'
      + '<br/> - <i>Obszar Produktu</i>: projektowanie i rozwój platform wspierających sprzedawców, w tym narzędzi upraszczających integrację z usługami Allegro i automatyzujących procesy biznesowe. Udział w rozwoju Allegro Brands Zone i innych rozwiązań poprawiających doświadczenia sprzedawców i rozszerzających możliwości platformy.'
      + '<br/> - <i>Obszar Finansów</i>: rozwój krytycznych biznesowo systemów odpowiedzialnych za zwroty płatności, rozliczanie prowizji i procesy billingowe. Projektowanie mechanizmów raportowania i wspieranie procesów finansowych wymagających niezawodności, spójności i wysokiej jakości danych.'
      + '<br/> - <i>Obszar Dostaw</i>: udział w projektach integrujących zewnętrznych dostawców logistycznych z ekosystemem Allegro, w tym śledzenie przesyłek i wielokanałowe powiadomienia klientów. Wkład w inicjatywę Allegro SMART poprzez rozwój usług wspierających procesy dostaw i komunikację z klientem.'
      + '<br/> - <i>Big Data i badania</i>: udział w inicjatywie R&D dotyczącej predykcji cen w oparciu o popyt z użyciem technologii Big Data i modeli analitycznych. Choć rozwiązanie ostatecznie nie trafiło na produkcję z powodów prawnych, projekt dał cenne doświadczenie w przetwarzaniu danych na dużą skalę i systemach predykcyjnych.',
  },
  'University of Adama Mickiewicz in Poznan': {
    position: 'Wykładowca',
    mainResponsibilities: [
      'prowadzenie wykładów',
      'prowadzenie laboratoriów i ćwiczeń dla studentów',
      'opracowanie wykładów i przygotowanie materiałów pomocniczych',
      'przeprowadzanie końcowej oceny studentów',
    ],
    description: 'Współpraca z uczelnią została nawiązana za pośrednictwem Allegro. Przygotowywałem i prowadziłem wykłady, ćwiczenia, laboratoria i seminaria dla studentów. Odpowiadałem za opracowanie materiałów dydaktycznych, przeprowadzanie egzaminów i ocenę postępów studentów.',
  },
  'B2B Network': {
    mainResponsibilities: [
      'pełnienie roli lidera technicznego przy jednoczesnym aktywnym udziale w programowaniu i projektowaniu rozwiązań',
      'współprojektowanie architektury systemu – skalowalnych usług backendowych, API i komponentów frontendowych',
      'prowadzenie decyzji technicznych, ocena technologii i dobór odpowiednich podejść architektonicznych',
      'koordynacja działań technicznych w zespole i wsparcie bieżącej realizacji projektu',
      'projektowanie i implementacja funkcjonalności backendowych i frontendowych z użyciem nowoczesnych praktyk inżynierskich',
      'projektowanie i rozwój REST API oraz mechanizmów integracji usług wewnętrznych',
      'tworzenie automatycznych testów jednostkowych i integracyjnych zapewniających jakość i niezawodność',
      'code review i wyznaczanie wysokich standardów inżynierskich w projekcie',
      'promowanie zasad Clean Code, utrzymywalnej architektury i długoterminowej stabilności technicznej',
      'priorytetyzacja zadań i współpraca z biznesem przy definiowaniu zakresu projektu i terminów dostarczenia',
      'negocjowanie zakresu funkcjonalnego, priorytetów i terminów bezpośrednio z przedstawicielami biznesu',
      'identyfikacja ryzyk technicznych i udział w planowaniu ewolucji systemu oraz przyszłych usprawnień',
    ],
    additionalResponsibilities: [
      'mentoring członków zespołu i wspieranie ich rozwoju zawodowego poprzez stałe wsparcie techniczne',
      'prowadzenie wewnętrznych warsztatów technicznych i sesji dzielenia się wiedzą dla programistów',
      'projektowanie i prowadzenie testów użyteczności z potencjalnymi użytkownikami w celu weryfikacji założeń biznesowych i poprawy UX',
      'udział w procesach rekrutacyjnych – prowadzenie rozmów technicznych i ocena kandydatów',
      'wsparcie w planowaniu składu zespołu i alokacji zasobów dla efektywnej realizacji projektu',
      'budowanie kultury inżynierskiej opartej na współpracy, jakości, odpowiedzialności i ciągłym doskonaleniu',
    ],
    description: 'Rozwój wewnętrznej platformy korporacyjnej do zarządzania pełnym cyklem testowania oprogramowania – od definiowania i wykonywania przypadków testowych, przez agregację wyników, raportowanie i analitykę, po zarządzanie defektami. Głównym celem projektu była poprawa bezpieczeństwa, audytowalności i efektywności procesu testowania przy zapewnieniu skalowalnego i przyjaznego rozwiązania.',
  },
  'Empik': {
    position: 'Architekt (hands-on)',
    mainResponsibilities: [
      'zdefiniowanie metryk biznesowych i technicznych oraz strategii monitoringu',
      'udział w doborze technologii, R&D i analizie ryzyk',
      'zaprojektowanie rozproszonej architektury obejmującej GraphQL BFF, CMS, SSR i usługi monitoringu',
      'udział w implementacji kluczowych komponentów platformy',
      'tworzenie rozwiązań mierzących realizację celów biznesowych i technicznych',
      'wspieranie decyzji architektonicznych w wielu zespołach',
    ],
    description: 'Projekt skupiony na optymalizacji wydajności strony produktu i skróceniu czasu prezentacji oferty poprzez inżynierię opartą o KPI, GraphQL, SSR i monitoring.'
      + '<br/> - <i>BFF</i>: fasada oparta o GraphQL pozwalająca dynamicznie pobierać dane z wielu usług'
      + '<br/> - <i>CMS</i>: system pozwalający definiować reguły zależne od różnych warunków biznesowych wpływające na wyświetlaną treść'
      + '<br/> - <i>Aplikacja SSR</i>: konsument dwóch poprzednich aplikacji, pre-renderer widoku dla klienta skracający czas odpowiedzi'
      + '<br/> - <i>Aplikacja frontendowa</i>: przepisana aplikacja prezentująca dane produktu'
      + '<br/> - <i>Monitoring</i>: pozwalający na ciągłą weryfikację realizacji celów biznesowych',
  },
  'Apreel / Nationale Nederlanden': {
    mainResponsibilities: [
      'projektowanie i rozwój komponentów backendowych i frontendowych platformy obsługi szkód',
      'udział w dyskusjach o architekturze rozwiązania i projekcie systemu, współkształtowanie kierunku technicznego platformy',
      'projektowanie API i wzorców integracji do komunikacji między usługami rozproszonymi',
      'tworzenie testów automatycznych obejmujących scenariusze jednostkowe, integracyjne i end-to-end',
      'monitorowanie i utrzymanie systemów produkcyjnych, dbanie o niezawodność i stabilność',
      'code review oraz promowanie dobrych praktyk inżynierskich, jakości kodu i utrzymywalności',
      'planowanie i wspieranie redukcji długu technicznego oraz długoterminowej ewolucji platformy',
      'tworzenie Proof of Concept (PoC) i ocena nowych technologii przed ich wdrożeniem',
      'współpraca z biznesem przy przekładaniu wymagań funkcjonalnych na skalowalne rozwiązania techniczne',
      'przygotowywanie dokumentacji technicznej i projektów rozwiązań',
    ],
    additionalResponsibilities: [
      'udział w międzynarodowym, ogólnofirmowym programie mającym na celu zwiększenie liczby zatrudnionych inżynierów i poprawę ich warunków pracy, aby zwiększyć ich retencję',
    ],
    description: 'Body leasing do firmy ubezpieczeniowej (Nationale Nederlanden). Projekt skupiony na budowie nowoczesnej, kompleksowej platformy obsługi szkód odpowiedzialnej za zgłaszanie, automatyzację, przetwarzanie i likwidację szkód ubezpieczeniowych. System zaprojektowano tak, by usprawnić procesy biznesowe, zwiększyć efektywność operacyjną i stworzyć skalowalną podstawę dla przyszłych inicjatyw transformacji cyfrowej.',
  },
  'Nationale Nederlanden': {
    mainResponsibilities: [
      'przywództwo techniczne przy zachowaniu aktywnego udziału w programowaniu',
      'wspieranie wielu zespołów inżynierskich w podejmowaniu decyzji architektonicznych i integracyjnych',
      'udział w dyskusjach o architekturze rozwiązań i projekcie systemu',
      'projektowanie i rozwój komponentów backendowych i frontendowych',
      'code review oraz promowanie dobrych praktyk inżynierskich, jakości kodu i utrzymywalności',
      'monitorowanie i utrzymanie systemów produkcyjnych, dbanie o niezawodność i stabilność',
      'planowanie i wspieranie inicjatyw redukcji długu technicznego',
      'tworzenie Proof of Concept (PoC) i ocena nowych technologii przed ich wdrożeniem',
      'współpraca z biznesem przy przekładaniu wymagań funkcjonalnych na skalowalne rozwiązania techniczne',
      'przygotowywanie dokumentacji technicznej i projektów rozwiązań',
    ],
    additionalResponsibilities: [
      'mentoring członków zespołu, wspieranie ich rozwoju zawodowego i udział w onboardingu',
      'wkład w inicjatywy kultury inżynierskiej podnoszące standardy wytwarzania oprogramowania w NN Polska',
    ],
    description: 'Bezpośrednie przejście do Nationale Nederlanden. Kontynuacja prac nad systemem zgłaszania i obsługi szkód w roli Tech Leadera.',
  },
  'J-laabs - Brown Brothers Harriman (BBH)': {
    mainResponsibilities: [
      'przywództwo techniczne przy zachowaniu aktywnego udziału w programowaniu',
      'projektowanie architektury aplikacji i koordynacja inicjatyw modernizacyjnych',
      'prowadzenie refaktoryzacji nieefektywnych komponentów i usprawnień technicznych',
      'optymalizacja wydajności aplikacji, bazy danych i infrastruktury',
      'koordynacja pracy zespołu i definiowanie wymagań technicznych',
      'mentoring inżynierów i wspieranie ich rozwoju zawodowego',
      'przebudowa pipeline\'ów CI/CD i promowanie standardów inżynierskich',
      'udział w dyskusjach o architekturze i integracjach',
      'planowanie redukcji długu technicznego i prowadzenie rozmów technicznych',
    ],
    description:
      'Rozwój i utrzymanie wewnętrznej platformy przetwarzania dokumentów umożliwiającej ich transformację i analizę.',
  },
  'Fourthwall': {
    mainResponsibilities: [
      'projektowanie architektury systemów i aplikacji dla skalowalnych usług backendowych i mikroserwisów',
      'rozwój rozwiązań backendowych i frontendowych z naciskiem na utrzymywalność i wydajność',
      'projektowanie i implementacja API wspierających rozwój biznesu i ewolucję platformy',
      'optymalizacja aplikacji, baz danych i infrastruktury pod kątem skalowalności i niezawodności',
      'praca z infrastrukturą Google Cloud Platform i środowiskami produkcyjnymi',
      'tworzenie i utrzymanie automatycznych testów jednostkowych, integracyjnych i end-to-end',
      'zarządzanie długiem technicznym i refaktoryzacja komponentów legacy',
      'udział w procesach podejmowania decyzji architektonicznych i technicznych',
      'poprawa obserwowalności, monitoringu i niezawodności operacyjnej',
      'projektowanie i rozwój agentów AI i workflow AI wspierających automatyzację pracy inżynierskiej',
      'wykorzystanie narzędzi AI i podejścia agentic coding do usprawnienia dostarczania oprogramowania',
      'ocena i integracja rozwiązań opartych o AI z istniejącymi praktykami wytwórczymi',
    ],
    additionalResponsibilities: [
      'wspieranie kultury inżynierskiej, onboardingu i dzielenia się wiedzą',
      'udział w inicjatywach R&D i Proof of Concept',
    ],
    description:
      'Rozwój systemów wspierających twórców i funkcjonalności e-commerce w ramach platformy Fourthwall. Wkład w skalowalne usługi, developer experience, wydajność platformy oraz inicjatywy inżynierskie oparte o AI.',
  },
};
