export type Language = 'en' | 'pl';

const en = {
  header: {
    roles: ['Senior fullstack developer', 'Leader', 'Architect'],
    accentRole: 'AI enthusiast',
  },
  menu: {
    home: 'home',
    experience: 'experience',
    tools: 'tools',
    education: 'education',
    projects: 'projects',
    downloadCv: 'download cv',
    downloadCvMobile: 'Download CV from google docs',
    toggleMenu: 'Toggle navigation menu',
    chooseLanguage: 'Choose language',
  },
  welcome: {
    tagline: 'Senior fullstack developer / Leader / Architect / AI enthusiast',
    introBefore: 'With over ',
    introAfter: '+ years of experience in software engineering, architecture, and technical leadership, '
      + 'I specialize in designing scalable, high-performance systems and leading teams to deliver business-driven solutions. '
      + 'I combine hands-on engineering expertise with a strategic mindset — ensuring technology decisions align with product '
      + 'goals, long-term maintainability, and measurable business impact.',
    pillars: [
      {
        title: 'Engineering Philosophy',
        text: 'Rooted in proven craftsmanship principles — DDD, TDD, SOLID, DRY — I build maintainable, extensible, and '
          + 'well-tested systems. I favor pragmatic solutions over unnecessary complexity, enabling teams to move fast '
          + 'without sacrificing quality or long-term sustainability.',
      },
      {
        title: 'AI & Innovation',
        text: 'As an AI enthusiast, I explore how modern AI technologies improve developer productivity, automate workflows, '
          + 'and create innovative product capabilities — bridging the gap between emerging technologies and real-world '
          + 'engineering challenges.',
      },
      {
        title: 'Leadership & Culture',
        text: 'Knowledge sharing, mentoring, and building strong engineering cultures are central to my work. I aim to shape '
          + 'technical strategy, empower teams, and drive the development of impactful products at scale.',
      },
    ],
    openMenu: 'Open navigation menu',
    languages: 'Languages',
    polish: 'Polish',
    english: 'English',
    native: 'native',
    hobby: 'Hobby',
    hobbies: {moto: 'motorization', it: 'IT', music: 'music', sport: 'sport'},
  },
  education: {
    title: 'Education',
    university: 'University Education',
    bachelor: 'Bachelor\'s Degree',
    master: 'Master\'s Degree',
    universityName: 'University of Adam Mickiewicz in Poznań',
    field: 'Computer Science',
    thesis: '"Extending the SQL language with imprecise queries and implementation of the work topic for MSSQL using T-SQL"',
    courses: 'Courses & Trainings',
    certificates: 'Certificates',
    trainings: {
      dna: 'DNA – way of modern architect',
      performance: 'Java Performance Tuning – Kirk Pepperdine',
      springAdvanced: 'Java Spring advance',
      itDepartment: 'IT department. Project and IT process management',
      selfPresentation: 'Self-presentation',
    },
    dnaNote: 'certificate issued in 2026 – completion certificates were only introduced then',
  },
  projects: {
    title: 'Projects',
    subtitle: 'A collection of open-source projects demonstrating my coding style, architectural decisions, and engineering practices.',
    viewSource: 'View source on GitHub',
    openProject: 'Open project',
    descriptions: {
      'sbff': 'A lightweight, production-ready Spring Boot starter library for feature flag management. Allows controlling features globally or per user, managing flags at runtime via REST API, and tracking usage with Micrometer metrics. Supports multiple storage backends: in-memory, JPA, Redis, MongoDB, or custom. Published to Maven Central.',
      'logback-obfuscator': 'Dedicated to Logback Classic. A lightweight library for masking PII and sensitive data in application logs. Works as a Logback layout extension, supporting JSON, key-value, and custom log formats. Offers full mask and shortcut mask strategies with built-in ReDoS protection. Published to Maven Central.',
      'logstash-obfuscator': 'Dedicated to logback-logstash. A lightweight library for masking PII and sensitive data in application logs during JSON serialization. Supports JSON, key-value, and custom log formats with full mask and shortcut mask strategies. Includes built-in ReDoS protection with configurable regex timeout. Published to Maven Central.',
      'gustaw': 'A website about cats. Contains a food requirement calculator, articles in Polish, and information about charity organizations.',
      'digital-tech-garden': 'A comprehensive reference hub covering AI, JVM, Backend, Frontend, Infrastructure, and Architecture topics. Organizes curated resources into browsable, filterable categories — from models and frameworks to microservices, DDD, and cloud platforms.',
      'multi-stats': 'A command-line tool that calculates contribution statistics across multiple Git repositories using JGit and generates comprehensive reports. Includes per-contributor breakdowns of commits, lines added/removed, files changed, production vs. test code, and project distribution. Supported formats: HTML, CSV, PDF.',
      'swe-biz': 'My software consulting website. Presents services in custom software development, system architecture, legacy code audits and modernization, and AI adoption in development teams, along with a portfolio of commercial projects.',
    } as Partial<Record<string, string>>,
  },
  tools: {
    title: 'Tools',
    searchLabel: 'Search tools and technologies',
    searchPlaceholder: 'Search tools...',
    noResults: 'No matching tools found.',
    groups: {} as Partial<Record<string, string>>,
  },
  experience: {
    title: 'Experience',
    searchLabel: 'Search experience by company, position, technology or responsibility',
    searchPlaceholder: 'Search by company, position, technology, responsibility...',
    found: 'found',
    noResults: 'No matching experience found.',
    present: 'present',
  },
  job: {
    methodologies: 'Methodologies:',
    systemArchitecture: 'System architecture:',
    applicationArchitectures: 'Application architectures:',
    responsibilities: 'Responsibilities:',
    main: 'main',
    additional: 'additional',
    technologies: 'Used technologies:',
    current: 'current',
  },
  notFound: {
    title: '404 – Page Not Found',
    text: 'Nothing is here. Go away!',
  },
};

export type Translation = typeof en;

const pl: Translation = {
  header: {
    roles: ['Senior fullstack developer', 'Lider', 'Architekt'],
    accentRole: 'Entuzjasta AI',
  },
  menu: {
    home: 'start',
    experience: 'doświadczenie',
    tools: 'narzędzia',
    education: 'edukacja',
    projects: 'projekty',
    downloadCv: 'pobierz cv',
    downloadCvMobile: 'Pobierz CV z google docs',
    toggleMenu: 'Pokaż/ukryj menu nawigacji',
    chooseLanguage: 'Wybierz język',
  },
  welcome: {
    tagline: 'Senior fullstack developer / Lider / Architekt / Entuzjasta AI',
    introBefore: 'Mam ponad ',
    introAfter: ' lat doświadczenia w inżynierii oprogramowania, architekturze i przywództwie technicznym. '
      + 'Specjalizuję się w projektowaniu skalowalnych, wydajnych systemów oraz prowadzeniu zespołów dostarczających rozwiązania odpowiadające na potrzeby biznesu. '
      + 'Łączę praktyczne umiejętności inżynierskie ze strategicznym myśleniem — dbając o to, by decyzje technologiczne były spójne z celami produktu, '
      + 'długoterminową utrzymywalnością i mierzalnym wpływem na biznes.',
    pillars: [
      {
        title: 'Filozofia inżynierska',
        text: 'Opierając się na sprawdzonych zasadach rzemiosła — DDD, TDD, SOLID, DRY — tworzę systemy łatwe w utrzymaniu, rozszerzalne '
          + 'i dobrze przetestowane. Przedkładam pragmatyczne rozwiązania nad zbędną złożoność, dzięki czemu zespoły mogą działać szybko '
          + 'bez poświęcania jakości i długoterminowej stabilności.',
      },
      {
        title: 'AI i innowacje',
        text: 'Jako entuzjasta AI sprawdzam, jak nowoczesne technologie AI zwiększają produktywność programistów, automatyzują procesy '
          + 'i tworzą innowacyjne możliwości produktowe — łącząc nowe technologie z rzeczywistymi wyzwaniami inżynierskimi.',
      },
      {
        title: 'Przywództwo i kultura',
        text: 'Dzielenie się wiedzą, mentoring i budowanie silnej kultury inżynierskiej są w centrum mojej pracy. Chcę kształtować '
          + 'strategię techniczną, wspierać zespoły i rozwijać produkty, które mają realny wpływ na dużą skalę.',
      },
    ],
    openMenu: 'Otwórz menu nawigacji',
    languages: 'Języki',
    polish: 'Polski',
    english: 'Angielski',
    native: 'ojczysty',
    hobby: 'Hobby',
    hobbies: {moto: 'motoryzacja', it: 'IT', music: 'muzyka', sport: 'sport'},
  },
  education: {
    title: 'Edukacja',
    university: 'Wykształcenie wyższe',
    bachelor: 'Licencjat',
    master: 'Magister',
    universityName: 'Uniwersytet im. Adama Mickiewicza w Poznaniu',
    field: 'Informatyka',
    thesis: '„Rozszerzenie języka SQL o zapytania nieprecyzyjne oraz implementacja tematu pracy dla MSSQL z użyciem T-SQL”',
    courses: 'Kursy i szkolenia',
    certificates: 'Certyfikaty',
    trainings: {
      dna: 'DNA – Droga Nowoczesnego Architekta',
      performance: 'Java Performance Tuning – Kirk Pepperdine',
      springAdvanced: 'Java Spring – zaawansowany',
      itDepartment: 'Dział IT. Zarządzanie projektami i procesami IT',
      selfPresentation: 'Autoprezentacja',
    },
    dnaNote: 'certyfikat wystawiony w 2026 – certyfikaty ukończenia zaczęto wydawać dopiero wtedy',
  },
  projects: {
    title: 'Projekty',
    subtitle: 'Zbiór projektów open-source pokazujących mój styl programowania, decyzje architektoniczne i praktyki inżynierskie.',
    viewSource: 'Zobacz kod na GitHubie',
    openProject: 'Otwórz projekt',
    descriptions: {
      'sbff': 'Lekka, gotowa do użycia produkcyjnego biblioteka startowa Spring Boot do zarządzania feature flagami. Pozwala sterować funkcjonalnościami globalnie lub per użytkownik, zarządzać flagami w trakcie działania przez REST API oraz śledzić ich użycie za pomocą metryk Micrometer. Obsługuje wiele magazynów danych: in-memory, JPA, Redis, MongoDB lub własny. Opublikowana w Maven Central.',
      'logback-obfuscator': 'Przeznaczona dla Logback Classic. Lekka biblioteka do maskowania danych osobowych (PII) i danych wrażliwych w logach aplikacji. Działa jako rozszerzenie layoutu Logback i obsługuje formaty JSON, klucz-wartość oraz własne formaty logów. Oferuje strategie pełnego i skróconego maskowania z wbudowaną ochroną przed ReDoS. Opublikowana w Maven Central.',
      'logstash-obfuscator': 'Przeznaczona dla logback-logstash. Lekka biblioteka do maskowania danych osobowych (PII) i danych wrażliwych w logach aplikacji podczas serializacji do JSON. Obsługuje formaty JSON, klucz-wartość oraz własne formaty logów ze strategiami pełnego i skróconego maskowania. Zawiera wbudowaną ochronę przed ReDoS z konfigurowalnym limitem czasu wyrażeń regularnych. Opublikowana w Maven Central.',
      'gustaw': 'Strona o kotach. Zawiera kalkulator zapotrzebowania na karmę, artykuły po polsku oraz informacje o organizacjach charytatywnych.',
      'digital-tech-garden': 'Kompleksowe centrum wiedzy obejmujące tematy AI, JVM, backendu, frontendu, infrastruktury i architektury. Porządkuje wyselekcjonowane materiały w przeglądalne, filtrowalne kategorie — od modeli i frameworków po mikroserwisy, DDD i platformy chmurowe.',
      'multi-stats': 'Narzędzie wiersza poleceń, które oblicza statystyki kontrybucji w wielu repozytoriach Git przy użyciu JGit i generuje rozbudowane raporty. Zawiera zestawienia per autor: commity, dodane/usunięte linie, zmienione pliki, kod produkcyjny vs. testowy oraz rozkład pracy między projektami. Obsługiwane formaty: HTML, CSV, PDF.',
      'swe-biz': 'Moja strona z usługami programistycznymi. Prezentuje ofertę w zakresie tworzenia oprogramowania na zamówienie, architektury systemów, audytów i modernizacji kodu legacy oraz wdrażania AI w zespołach, a także portfolio projektów komercyjnych.',
    },
  },
  tools: {
    title: 'Narzędzia',
    searchLabel: 'Szukaj narzędzi i technologii',
    searchPlaceholder: 'Szukaj narzędzi...',
    noResults: 'Nie znaleziono pasujących narzędzi.',
    groups: {
      'Programming languages': 'Języki programowania',
      'AI': 'AI',
      'Backend frameworks / libraries': 'Frameworki / biblioteki backendowe',
      'Test tools': 'Narzędzia testowe',
      'Frontend frameworks / libraries': 'Frameworki / biblioteki frontendowe',
      'Databases': 'Bazy danych',
      'Infrastructure / monitoring (as a user not devOps)': 'Infrastruktura / monitoring (jako użytkownik, nie devOps)',
      'Api': 'API',
      'Data types': 'Formaty danych',
      'Programming techniques / tools': 'Techniki / narzędzia programistyczne',
      'System architecture': 'Architektura systemów',
      'Application architecture': 'Architektura aplikacji',
      'Methodologies': 'Metodyki',
      'Other': 'Inne',
    },
  },
  experience: {
    title: 'Doświadczenie',
    searchLabel: 'Szukaj doświadczenia po firmie, stanowisku, technologii lub obowiązkach',
    searchPlaceholder: 'Szukaj po firmie, stanowisku, technologii, obowiązkach...',
    found: 'znaleziono',
    noResults: 'Nie znaleziono pasującego doświadczenia.',
    present: 'obecnie',
  },
  job: {
    methodologies: 'Metodyki:',
    systemArchitecture: 'Architektura systemu:',
    applicationArchitectures: 'Architektury aplikacji:',
    responsibilities: 'Obowiązki:',
    main: 'główne',
    additional: 'dodatkowe',
    technologies: 'Użyte technologie:',
    current: 'obecnie',
  },
  notFound: {
    title: '404 – Nie znaleziono strony',
    text: 'Nic tu nie ma. Idź stąd!',
  },
};

export const TRANSLATIONS: Record<Language, Translation> = {en, pl};
