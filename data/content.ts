// Alle teksten en persoonlijke gegevens staan hier, in het Nederlands en Engels.
export const content = {
  meta: {
    title: "Matty Jutte — Software Engineering student",
    description:
      "Hoi, ik ben Matty. Student Software Engineering en stagiair bij Competa IT BV. Ontdek mijn projecten, zoals typetrainer TypeFlow, mijn skills en ervaring.",
  },
  profile: {
    name: "Matty Jutte",
    firstName: "Matty",
    lastName: "Jutte",
    initials: "M.A.T J",
    role: "Software Engineering student",
    email: "Mattyjutte07@gmail.com",
    // Bevestigd door de bestaande Git-remote van deze repository.
    githubUrl: "https://github.com/MattyJutte",
    linkedinUrl: "https://www.linkedin.com/in/mattyjutte/",
    availableForWork: true, // Zet op false om de beschikbaarheidsbadge te verbergen.
    availability: "Beschikbaar voor werk",
    cvPath: "/cv.pdf",
    photo: {
      src: "/matty-jutte.jpg",
      alt: "Matty Jutte, zittend aan een tafel in de buitenlucht.",
      width: 1920,
      height: 2115,
    },
  },
  navigation: [
    { label: "Over mij", href: "#over-mij" },
    { label: "Projecten", href: "#projecten" },
    { label: "Skills", href: "#skills" },
    { label: "Ervaring", href: "#ervaring" },
    { label: "Contact", href: "#contact" },
  ],
  ui: {
    home: "Naar het begin",
    navigation: "Hoofdnavigatie",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    theme: "Wissel tussen lichte en donkere modus",
    switchLanguage: "Switch to English",
    languageCode: "EN",
    skipLink: "Direct naar de inhoud",
    aboutMe: "Meer over mij",
    downloadCv: "Download CV",
    cvUnavailable: "CV binnenkort beschikbaar",
    copyEmail: "Kopieer e-mailadres",
    emailCopied: "E-mailadres gekopieerd!",
    emailCopyFailed: "Kopiëren lukt niet. Selecteer het e-mailadres hierboven.",
    getInTouch: "Neem contact op",
    github: "GitHub",
    linkedin: "LinkedIn",
    backToTop: "Terug naar boven",
  },
  hero: {
    eyebrow: "NIEUWSGIERIG VAN NATURE. BOUWER IN WORDING.",
    introduction:
      "Van een goed idee naar iets dat werkt. Ik duik graag in code, leer door te doen en bouw het liefst samen aan de volgende stap.",
    constellation: {
      initials: "MJ",
      label: "Een kleine wereld van ideeën",
      hint: "Beweeg of tik tussen de sterren",
      assemble: "Ontdek mijn signatuur",
      scatter: "Terug naar de sterren",
      pause: "Animatie pauzeren",
      play: "Animatie afspelen",
    },
    currentLabel: "Op dit moment",
    current: "Leren & bouwen bij Competa IT",
    explore: "Ontdek meer over mij",
  },

  about: {
    number: "01",
    eyebrow: "DE PERSOON ACHTER DE CODE",
    title: "Hoi, ik ben Matty.",
    lead: "Nieuwsgierig naar techniek. Energie van samenwerken.",
    paragraphs: [
      "Sinds 2024 studeer ik Software Engineering aan De Haagse Hogeschool. Ik zit nu in mijn derde studiejaar. Ik vind het leuk om uit te zoeken hoe dingen werken en die kennis om te zetten in software.",
      "In een Scrum-team voel ik me op mijn plek. Samen nadenken, ideeën delen en elkaar verder helpen: daar krijg ik energie van. Tegelijk kan ik zelfstandig mijn werk plannen en aanpakken.",
      "Buiten mijn studie en stage ben ik graag in beweging. Die afwisseling houdt me scherp, achter mijn laptop én daarbuiten.",
    ],
    traits: [
      {
        icon: "people",
        title: "Samen kom je verder",
        text: "Teamspeler met een Scrum-mentaliteit.",
      },
      {
        icon: "compass",
        title: "Zelfstandig aan de slag",
        text: "Plannen, aanpakken en blijven leren.",
      },
      {
        icon: "activity",
        title: "Graag in beweging",
        text: "Van een nieuwe uitdaging tot een potje tennis.",
      },
    ],
  },
  internship: {
    eyebrow: "VAN THEORIE NAAR PRAKTIJK",
    title: "Leren door te bouwen.",
    company: "Competa IT BV",
    role: "Stagiair Software Engineering",
    status: "Huidige stage",
    description:
      "Tijdens mijn stage bij Competa IT BV breng ik mijn opleiding in de praktijk. Een plek om te leren, samen te werken en verder te groeien als software engineer.",
    periodLabel: "Stageperiode",
    period: "31 augustus 2026 — heden",
    stackLabel: "Mijn technische basis",
    stack: [
      "React",
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Git",
      "Scrum",
      "postman",
    ],
  },
  projects: {
    number: "02",
    eyebrow: "VAN IDEE NAAR APPLICATIE",
    title: "Wat ik bouw.",
    description:
      "Eigen projecten waarin de interface, de logica en de data samenkomen.",
    websiteLabel: "Probeer TypeFlow",
    leaderboardLabel: "Bekijk het scorebord",
    detailsLabel: "Meer over dit project",
    items: [
      {
        id: "typeflow",
        title: "TypeFlow",
        category: "Full-stack webapplicatie",
        description:
          "Een Nederlandstalige typetrainer met interactieve typebegeleiding, persoonlijke statistieken en multiplayer-races.",
        image: {
          src: "/projects/typeflow.webp",
          alt: "De oefenomgeving van TypeFlow met een Nederlandse oefentekst, een virtueel toetsenbord en handen voor vingerbegeleiding.",
          width: 1440,
          height: 1080,
          caption: "De oefenomgeving van TypeFlow",
        },
        websiteUrl: "https://www.typeflow.nl/",
        leaderboardUrl: "https://www.typeflow.nl/leaderboard",
        technologies: ["React", "TypeScript", "Supabase", "Vite"],
        features: [
          { icon: "keyboard", text: "Leren typen met tien vingers" },
          { icon: "activity", text: "Inzicht in snelheid en nauwkeurigheid" },
          { icon: "people", text: "Samen racen, ook in privékamers" },
        ],
        details: [
          {
            title: "Oefenen op je eigen tempo",
            text: "Typ een Nederlandse tekst of oefen één minuut. Het virtuele toetsenbord en de zelfgemaakte SVG-handen laten zien welke vingers je gebruikt. Je kunt zonder account beginnen en je resultaten lokaal bewaren. Met een account krijg je een online geschiedenis en een persoonlijk dashboard.",
          },
          {
            title: "Samen aan de start",
            text: "Race met maximaal vijf deelnemers via matchmaking of een privékamer met een uitnodigingslink of code. Voortgang, posities en WPM worden live bijgewerkt. Zonder account kun je tegen bots oefenen. Overgebleven fouten tellen mee in de gecorrigeerde WPM; racegeschiedenis blijft gescheiden van gewone oefeningen.",
          },
          {
            title: "Van toetsaanslag tot resultaat",
            text: "De React- en TypeScript-frontend draait op Vercel. Supabase verzorgt accounts, PostgreSQL, avatars en realtime race-updates. Oefeningen en races delen dezelfde typelogica en WPM-berekening. Edge Functions valideren type-events op de server; databaseacties en Row Level Security regelen de toegang tot kamers en resultaten. Verbindingsherstel houdt de gezamenlijke start intact. De applicatie heeft geautomatiseerde tests met Vitest, Testing Library, PGlite en Playwright.",
          },
        ],
      },
    ],
  },
  skills: {
    number: "03",
    eyebrow: "MIJN GEREEDSCHAPSKIST",
    title: "De techniek achter het werk.",
    description:
      "Van interface tot database. Dit zijn de talen, tools en werkwijzen waarmee ik aan de slag kan.",
    universe: {
      label: "MIJN SKILL-UNIVERSUM",
      core: "alles verbonden",
      hint: "Kies een planeet. Ontdek de techniek.",
      navigation: "Verken mijn skillcategorieën",
      selected: "Geselecteerde categorie",
      previous: "Vorige skillcategorie",
      next: "Volgende skillcategorie",
      pause: "Skill-universum pauzeren",
      play: "Skill-universum afspelen",
      contextLabel: "HOE HET SAMENKOMT",
      contexts: [
        "Hier wordt een idee zichtbaar: van de opbouw van een pagina tot de interactie met de gebruiker.",
        "Hier komt de logica samen: invoer verwerken, regels toepassen en de interface van een antwoord voorzien.",
        "Hier krijgt informatie een plek: data structureren, opslaan en weer terugvinden.",
        "Deze tools en werkwijzen verbinden de stappen: code delen, API’s onderzoeken en samenwerken in een team.",
      ],
    },
    groups: [
      {
        icon: "code",
        title: "Frontend",
        description: "Wat je ziet en gebruikt",
        items: [
          "React",
          "Next.js",
          "JavaScript",
          "typescript",
          "HTML",
          "CSS",
          "Tailwind CSS",
        ],
      },
      {
        icon: "terminal",
        title: "Backend",
        description: "De logica onder de motorkap",
        items: [
          "NestJS",
          "Node.js",
          "Java",
          "Python",
          "C#",
          "Swagger",
          "postman",
        ],
      },
      {
        icon: "database",
        title: "Databases",
        description: "Structuur in de data",
        items: ["PostgreSQL", "MySQL", "Prisma (Prisma Studio)"],
      },
      {
        icon: "tools",
        title: "Tools & werkwijze",
        description: "Samen goed werk leveren",
        items: [
          "Git & GitHub",
          "Postman",
          "Swagger",
          "Linux",
          "Windows",
          "Scrum",
        ],
      },
    ],
  },
  experience: {
    number: "04",
    eyebrow: "ELKE STAP TELT",
    title: "Mijn pad tot nu toe.",
    description:
      "Ervaring opdoen, kennis opbouwen en steeds een stap verder komen.",
    workTitle: "Werkervaring",
    educationTitle: "Opleiding",
    journey: {
      label: "MIJN JAREN IN BEELD",
      hint: "Eén jaarschaal voor werk en studie. De lengte van elke balk laat de duur zien. Klap een rij open voor het verhaal erbij.",
      reverse: "Keer de tijd om",
      oldestFirst: "TOEN → NU",
      newestFirst: "NU → TOEN",
      current: "Nu",
    },
    jobs: [
      {
        title: "Stagiair",
        organization: "Competa IT BV",
        timeline: { start: "2026-08-31", end: null as string | null },
        period: "31 augustus 2026 — heden",
        description:
          "Mijn kennis van Software Engineering in de praktijk brengen.",
        current: true,
        href: "#stage",
        linkLabel: "Meer over mijn stage",
      },
      {
        title: "Afwasser / kok",
        organization: "Restaurant Pex",
        timeline: { start: "2023-05", end: null as string | null },
        period: "05-2023 — heden",
        description:
          "Omgaan met collega’s en klanten, samenwerken en het overzicht bewaren onder druk.",
        current: true,
      },
      {
        title: "Medewerker skiafdeling",
        organization: "De Uithof",
        timeline: { start: "2022-11", end: "2023-04" },
        period: "11-2022 — 04-2023",
        description:
          "Klanten voorzien van skispullen en zorgen voor het onderhoud van de skibaan.",
        current: false,
      },
    ],
    education: [
      {
        title: "Software Engineering",
        organization: "De Haagse Hogeschool · Den Haag",
        timeline: { start: "2024", end: null as string | null },
        period: "2024 — heden · 3e studiejaar",
        description: "Propedeusediploma behaald en twee studiejaren afgerond.",
        detail: "Propedeuse behaald",
      },
      {
        title: "Havo",
        organization: "Dalton Den Haag",
        timeline: { start: "2019", end: "2024" },
        period: "2019 — 2024 · Diploma behaald",
        description:
          "Technische vakken: scheikunde, natuurkunde, wiskunde B en biologie.",
        detail: "Gemiddeld eindexamencijfer: 7,7",
      },
    ],
  },
  personal: {
    number: "05",
    eyebrow: "EVEN WEG VAN HET SCHERM. OF JUIST NIET.",
    title: "Meer dan alleen code.",
    description:
      "Van mijn eerste voetbaltraining tot tennis en de sportschool nu. Sport loopt al sinds mijn zesde met me mee.",
    sports: {
      label: "Mijn speelveld",
      kicker: "In beweging vanaf 6",
      navigation: "Ontdek mijn sporten door de jaren heen",
      stillHint: "Stil beeld. Je kunt gewoon tussen de fases wisselen.",
      footer:
        "Vandaag: tennis, de sportschool en af en toe nog een rondje golf.",
      golfLink: "Een rondje minigolf?",
      chapters: [
        {
          id: "football",
          sport: "football",
          navAge: "6 jaar",
          navName: "Voetbal",
          age: "6–9 jaar",
          status: "Waar het begon",
          title: "Mijn eerste speelveld.",
          sportLabel: "Voetbal",
          lead: "Op mijn zesde begon ik met voetbal bij Wilhelmus in Voorburg. Hier ben ik na een aantal jaartjes en een aantal troffeeën helaas wel mee gestopt.",
          facts: [
            { label: "Club", value: "Wilhelmus" },
            { label: "Plaats", value: "Voorburg" },
          ],
          note: "Daarna verruilde ik het voetbalveld voor de golfbaan.",
          action: "Schop de bal",
          hint: "Tik op de voetbal voor een schot.",
        },
        {
          id: "golf",
          sport: "golf",
          navAge: "9 jaar",
          navName: "Golf",
          age: "Vanaf 9 jaar",
          status: "Af en toe nog steeds",
          title: "Een ander soort balspel.",
          sportLabel: "Golf",
          lead: "Vanaf mijn negende ging ik golfen bij Golfbaan Delfland. Nadat al mijn leeftijdsgenoten er mee stopten besloot ik om het zonder hulp te vervolgen. ",
          facts: [
            { label: "Golfbaan", value: "Delfland" },
            { label: "Lessen", value: "9–13 jaar" },
          ],
          note: "De lessen stopten, maar op de baan ben ik nog steeds te vinden.",
          action: "Sla de golfbal",
          hint: "Tik op de golfbal en speel richting de vlag.",
        },
        {
          id: "tennis",
          sport: "tennis",
          navAge: "14 jaar",
          navName: "Tennis",
          age: "Vanaf 14 jaar",
          status: "Nog steeds op de baan",
          title: "Van de green naar de baan.",
          sportLabel: "Tennis",
          lead: "Op mijn veertiende begon ik met tennis. Dit begon als een leuke 1 keer per week activiteit en is inmiddels nog precies hetzelfde. ",
          facts: [
            { label: "Begonnen", value: "14 jaar" },
            { label: "Nu", value: "19 jaar" },
          ],
          note: "Beter ben ik niet geworden, gezelliger gelukkig wel.",
          action: "Speel een rally",
          hint: "Tik op de tennisbal om een rally te spelen.",
        },
        {
          id: "now",
          sport: "fitness",
          navAge: "Nu · 19",
          navName: "Fitness",
          age: "Nu · 19 jaar",
          status: "Mijn sporten vandaag",
          title: "Nog altijd in beweging.",
          sportLabel: "Fitness",
          lead: "Sinds mijn zeventiende besloot ik ook om mijn lichaam te transformeren. Mijn lichaam besloot dit alleen niet.",
          facts: [
            { label: "Aantal jaar", value: "2" },
            { label: "Vooruitgang", value: "0" },
          ],
          note: "En tussendoor? Dan is er ook ruimte om gewoon te ontspannen.",
          action: "Til het gewicht",
          hint: "Tik op het gewicht voor een herhaling.",
        },
      ],
    },
    hobbies: [
      {
        icon: "gamepad",
        title: "Gamen",
        text: "Tijd voor een andere uitdaging.",
      },
      {
        icon: "film",
        title: "Films",
        text: "Ontspannen met een goed verhaal.",
      },
    ],
  },
  contact: {
    number: "06",
    eyebrow: "EEN GOED GESPREK IS EEN MOOI BEGIN",
    title: "Laten we kennismaken.",
    description:
      "Een interessante kans, een idee om samen aan te werken of gewoon even hallo zeggen? Ik hoor graag van je.",
    emailLabel: "Stuur me een bericht",
    socialLabel: "Je vindt me ook hier",
  },
  footer: {
    note: "Met aandacht gebouwd. Altijd in ontwikkeling.",
  },
  notFound: {
    label: "404 — PAGINA NIET GEVONDEN",
    title: "Hier valt nog niets te ontdekken.",
    description:
      "Deze pagina bestaat niet. Op mijn portfolio vind je mijn skills, ervaring en contactgegevens.",
    back: "Terug naar mijn portfolio",
  },
};

export type Language = "nl" | "en";
export type SiteContent = typeof content;

// Dezelfde gegevens, met Engelse teksten. Gedeelde profielgegevens en skills
// worden overgenomen uit de Nederlandse versie hierboven.
export const englishContent: SiteContent = {
  ...content,
  meta: {
    title: "Matty Jutte — Software Engineering student",
    description:
      "Hi, I'm Matty. A Software Engineering student and an intern at Competa IT BV. Explore my projects, including typing trainer TypeFlow, my skills and experience.",
  },
  profile: {
    ...content.profile,
    availability: "Available for work",
    photo: {
      ...content.profile.photo,
      alt: "Matty Jutte sitting at an outdoor table.",
    },
  },
  navigation: [
    { label: "About me", href: "#over-mij" },
    { label: "Projects", href: "#projecten" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#ervaring" },
    { label: "Contact", href: "#contact" },
  ],
  ui: {
    ...content.ui,
    home: "Back to the start",
    navigation: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    theme: "Switch between light and dark mode",
    switchLanguage: "Schakel naar Nederlands",
    languageCode: "NL",
    skipLink: "Skip to content",
    aboutMe: "About me",
    downloadCv: "Download CV",
    cvUnavailable: "CV available soon",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied!",
    emailCopyFailed: "Could not copy. Select the email address above.",
    getInTouch: "Get in touch",
    backToTop: "Back to top",
  },
  hero: {
    ...content.hero,
    eyebrow: "CURIOUS BY NATURE. LEARNING TO BUILD.",
    introduction:
      "From a good idea to something that works. I enjoy diving into code, learning by doing and taking the next step together.",
    constellation: {
      ...content.hero.constellation,
      label: "A little world of ideas",
      hint: "Move or tap among the stars",
      assemble: "Discover my signature",
      scatter: "Back to the stars",
      pause: "Pause animation",
      play: "Play animation",
    },
    currentLabel: "Right now",
    current: "Learning & building at Competa IT",
    explore: "Get to know me",
  },

  about: {
    number: content.about.number,
    eyebrow: "THE PERSON BEHIND THE CODE",
    title: "Hi, I'm Matty.",
    lead: "Curious about technology. Energised by teamwork.",
    paragraphs: [
      "I started studying Software Engineering at The Hague University of Applied Sciences in 2024 and am now in my third year. I enjoy figuring out how things work and turning that knowledge into software.",
      "I feel at home in a Scrum team. Thinking things through together, sharing ideas and helping each other grow give me energy. I can also plan and manage my work independently.",
      "Outside my studies and internship, I like to stay active. That balance keeps me focused, both at my laptop and away from it.",
    ],
    traits: [
      {
        icon: "people",
        title: "Better together",
        text: "A team player with a Scrum mindset.",
      },
      {
        icon: "compass",
        title: "Ready to take initiative",
        text: "Planning, getting things done and learning.",
      },
      {
        icon: "activity",
        title: "Always on the move",
        text: "From a new challenge to a game of tennis.",
      },
    ],
  },
  internship: {
    ...content.internship,
    eyebrow: "FROM THEORY TO PRACTICE",
    title: "Learning by building.",
    role: "Software Engineering intern",
    status: "Current internship",
    description:
      "During my internship at Competa IT BV, I put what I study into practice. A place to learn, collaborate and grow as a software engineer.",
    periodLabel: "Internship period",
    period: "31 August 2026 — present",
    stackLabel: "My technical foundation",
  },
  projects: {
    ...content.projects,
    eyebrow: "FROM IDEA TO APPLICATION",
    title: "What I build.",
    description:
      "Personal projects that bring the interface, the logic and the data together.",
    websiteLabel: "Try TypeFlow",
    leaderboardLabel: "View the leaderboard",
    detailsLabel: "More about this project",
    items: [
      {
        ...content.projects.items[0],
        category: "Full-stack web application",
        description:
          "A Dutch typing trainer with interactive finger guidance, personal statistics and multiplayer races.",
        image: {
          ...content.projects.items[0].image,
          alt: "TypeFlow's practice screen with a Dutch exercise text, a virtual keyboard and hands showing which fingers to use.",
          caption: "TypeFlow's practice screen",
        },
        features: [
          {
            icon: "keyboard",
            text: "Learn to touch type with all ten fingers",
          },
          { icon: "activity", text: "Track speed and accuracy" },
          { icon: "people", text: "Race together, including in private rooms" },
        ],
        details: [
          {
            title: "Practise at your own pace",
            text: "Type a Dutch text or practise for one minute. The virtual keyboard and custom SVG hands show which fingers to use. Start without an account and save results locally. An account adds an online history and a personal dashboard.",
          },
          {
            title: "At the starting line together",
            text: "Race with up to five participants through matchmaking or a private room with an invitation link or code. Progress, positions and WPM update live. Practise against bots without an account. Remaining errors count towards the adjusted WPM; race history stays separate from regular practice.",
          },
          {
            title: "From keystroke to result",
            text: "The React and TypeScript frontend runs on Vercel. Supabase handles accounts, PostgreSQL, avatars and realtime race updates. Practice and races share typing logic and WPM calculations. Edge Functions validate typing events on the server; database operations and Row Level Security control access to rooms and results. Reconnection preserves the shared start time. The application has automated tests using Vitest, Testing Library, PGlite and Playwright.",
          },
        ],
      },
    ],
  },
  skills: {
    ...content.skills,
    eyebrow: "MY TOOLKIT",
    title: "The technology behind the work.",
    description:
      "From interface to database. These are the languages, tools and ways of working I can put to use.",
    universe: {
      label: "MY SKILL UNIVERSE",
      core: "all connected",
      hint: "Choose a planet. Explore the technology.",
      navigation: "Explore my skill categories",
      selected: "Selected category",
      previous: "Previous skill category",
      next: "Next skill category",
      pause: "Pause skill universe",
      play: "Play skill universe",
      contextLabel: "HOW IT CONNECTS",
      contexts: [
        "Where an idea becomes visible: from the structure of a page to the way a user interacts with it.",
        "Where the logic comes together: processing input, applying rules and sending a response to the interface.",
        "Where information finds its place: structuring, storing and retrieving data.",
        "These tools and ways of working connect the steps: sharing code, exploring APIs and collaborating as a team.",
      ],
    },
    groups: [
      {
        ...content.skills.groups[0],
        description: "What you see and interact with",
      },
      { ...content.skills.groups[1], description: "The logic under the hood" },
      {
        ...content.skills.groups[2],
        description: "Bringing structure to data",
      },
      {
        ...content.skills.groups[3],
        title: "Tools & workflow",
        description: "Doing good work together",
      },
    ],
  },
  experience: {
    ...content.experience,
    eyebrow: "EVERY STEP COUNTS",
    title: "My journey so far.",
    description:
      "Gaining experience, building knowledge and taking the next step.",
    workTitle: "Work experience",
    educationTitle: "Education",
    journey: {
      label: "MY YEARS AT A GLANCE",
      hint: "One year scale for work and study. Each bar shows how long a period lasted. Open a row for the story behind it.",
      reverse: "Reverse time",
      oldestFirst: "THEN → NOW",
      newestFirst: "NOW → THEN",
      current: "Now",
    },
    jobs: [
      {
        ...content.experience.jobs[0],
        title: "Intern",
        period: "31 August 2026 — present",
        description: "Putting my Software Engineering knowledge into practice.",
        href: "#stage",
        linkLabel: "More about my internship",
      },
      {
        ...content.experience.jobs[1],
        title: "Dishwasher / cook",
        period: "05-2023 — present",
        description:
          "Working with colleagues and customers, collaborating and staying organised under pressure.",
      },
      {
        ...content.experience.jobs[2],
        title: "Ski department assistant",
        description:
          "Helping customers with ski equipment and maintaining the ski slope.",
      },
    ],
    education: [
      {
        ...content.experience.education[0],
        organization: "The Hague University of Applied Sciences · The Hague",
        period: "2024 — present · Year 3",
        description:
          "Earned my first-year certificate (propedeuse) and completed two years of study.",
        detail: "First-year certificate obtained",
      },
      {
        ...content.experience.education[1],
        title: "Secondary school (HAVO)",
        period: "2019 — 2024 · Graduated",
        description:
          "Science subjects: chemistry, physics, mathematics B and biology.",
        detail: "Average final exam grade: 7.7",
      },
    ],
  },
  personal: {
    ...content.personal,
    eyebrow: "AWAY FROM THE SCREEN. OR MAYBE NOT.",
    title: "More than just code.",
    description:
      "From my first football training to tennis and the gym today. Sport has been part of my life since I was six.",
    sports: {
      label: "My playing field",
      kicker: "On the move since age 6",
      navigation: "Explore my sports over the years",
      stillHint: "Still image. You can switch between the chapters as usual.",
      footer: "Today: tennis, the gym and the occasional round of golf.",
      golfLink: "A round of mini golf?",
      chapters: [
        {
          id: "football",
          sport: "football",
          navAge: "Age 6",
          navName: "Football",
          age: "Ages 6–9",
          status: "Where it began",
          title: "My first playing field.",
          sportLabel: "Football",
          lead: "At six, I started playing football at Wilhelmus in Voorburg. Sadly, after a few years and a few trophies, I stopped playing.",
          facts: [
            { label: "Club", value: "Wilhelmus" },
            { label: "Location", value: "Voorburg" },
          ],
          note: "Then I swapped the football pitch for the golf course.",
          action: "Kick the ball",
          hint: "Tap the football to take a shot.",
        },
        {
          id: "golf",
          sport: "golf",
          navAge: "Age 9",
          navName: "Golf",
          age: "From age 9",
          status: "Still playing occasionally",
          title: "A different kind of ball game.",
          sportLabel: "Golf",
          lead: "At nine, I took up golf at Golfbaan Delfland. After all the other players my age quit, I decided to continue without lessons on my own.",
          facts: [
            { label: "Golf course", value: "Delfland" },
            { label: "Lessons", value: "Ages 9–13" },
          ],
          note: "The lessons ended, but you’ll still find me on the course.",
          action: "Hit the golf ball",
          hint: "Tap the golf ball to play towards the flag.",
        },
        {
          id: "tennis",
          sport: "tennis",
          navAge: "Age 14",
          navName: "Tennis",
          age: "From age 14",
          status: "Still on the court",
          title: "From the green to the court.",
          sportLabel: "Tennis",
          lead: "I started playing tennis when I was fourteen. It began as a fun once-a-week activity, and that’s still exactly what it is.",
          facts: [
            { label: "Started", value: "Age 14" },
            { label: "Now", value: "Age 19" },
          ],
          note: "My game hasn’t improved, but at least I’m better company.",
          action: "Play a rally",
          hint: "Tap the tennis ball to play a rally.",
        },
        {
          id: "now",
          sport: "fitness",
          navAge: "Now · 19",
          navName: "Fitness",
          age: "Now · age 19",
          status: "My sports today",
          title: "Still on the move.",
          sportLabel: "Fitness",
          lead: "At seventeen, I decided to transform my body. My body had other plans.",
          facts: [
            { label: "Years training", value: "2" },
            { label: "Progress", value: "0" },
          ],
          note: "In between? There’s also time to simply unwind.",
          action: "Lift the weight",
          hint: "Tap the weight for a repetition.",
        },
      ],
    },
    hobbies: [
      {
        icon: "gamepad",
        title: "Gaming",
        text: "Time for a different challenge.",
      },
      { icon: "film", title: "Films", text: "Unwinding with a good story." },
    ],
  },
  contact: {
    ...content.contact,
    eyebrow: "A GOOD CONVERSATION IS A GREAT START",
    title: "Let's get to know each other.",
    description:
      "An interesting opportunity, an idea to work on together or just a quick hello? I'd love to hear from you.",
    emailLabel: "Send me a message",
    socialLabel: "You can also find me here",
  },
  footer: { note: "Built with care. Always learning." },
  notFound: {
    label: "404 — PAGE NOT FOUND",
    title: "Nothing to discover here yet.",
    description:
      "This page does not exist. You'll find my skills, experience and contact details on my portfolio.",
    back: "Back to my portfolio",
  },
};

export const translations: Record<Language, SiteContent> = {
  nl: content,
  en: englishContent,
};
