export type NavItem = {
  id: string;
  label: string;
  icon: string;
};

export type SocialLink = {
  href: string;
  icon: string;
  className?: string;
  label: string;
};

export type Article = {
  title: string;
  href: string;
  description: string;
  diagram: 'stream' | 'tree' | 'window';
};

export type Skill = {
  label: string;
  level: string;
  value: number;
};

export type SkillGroup = {
  title: string;
  description: string;
  icon: string;
  items: string[];
};

export type ResumeEntry = {
  title: string;
  period: string;
  organization: string;
  description?: string;
  details?: string[];
  topics?: { title: string; details: string[] }[];
};

export type PortfolioMedia =
  | { type: 'migration' }
  | { type: 'images'; items: string[] }
  | { type: 'document'; src: string; title: string };

export type PortfolioProject = {
  slug: string;
  title: string;
  cardTitle: string;
  summary: string;
  category: 'client' | 'starter' | 'showcase';
  stack: string[];
  kind: string;
  icon: string;
  date?: string;
  description: string;
  projectUrl?: string;
  projectUrlLabel?: string;
  media: PortfolioMedia;
};

export const siteMeta = {
  title: 'Achraf Zaim | Java Backend, AI & Automation',
  description: 'Java/JEE software engineer and technical referent at CGI in Casablanca. Java and Spring development, Oracle performance tuning, production support and AI-assisted development.',
  image: '/assets/img/achraf-zaim-og.jpg',
  imageAlt: 'Achraf Zaim, Java Technical Referent — Java Backend, AI and Automation',
};

export const navItems: NavItem[] = [
  { id: 'hero', label: 'Home', icon: 'bx bx-home' },
  { id: 'about', label: 'About', icon: 'bx bx-user' },
  { id: 'articles', label: 'Articles', icon: 'bi bi-journal-text' },
  { id: 'resume', label: 'Resume', icon: 'bx bx-file-blank' },
  { id: 'skills', label: 'Skills', icon: 'bi bi-code-slash' },
  { id: 'portfolio', label: 'Portfolio', icon: 'bx bx-book-content' },
  { id: 'contact', label: 'Contact', icon: 'bx bx-envelope' },
];

export const socialLinks: SocialLink[] = [
  {
    href: 'https://www.linkedin.com/in/achraf-zaim-443936233/',
    icon: 'bi bi-linkedin',
    label: 'LinkedIn',
  },
  {
    href: 'https://github.com/ZaimAchraf',
    icon: 'bi bi-github',
    className: 'linkedin',
    label: 'GitHub',
  },
  {
    href: 'https://wa.me/212693020346',
    icon: 'bi bi-whatsapp',
    className: 'Phone',
    label: 'WhatsApp',
  },
  {
    href: 'mailto:achraf.zaime@gmail.com',
    icon: 'bi bi-envelope',
    className: 'Google',
    label: 'Email',
  },
];

export const articles: Article[] = [
  {
    title: 'Reactive Programming in Java',
    href: 'https://medium.com/@achraf.zaime/reacxtive-programming-in-java-6bef5eb50b75',
    description:
      'How Project Reactor and RxJava handle asynchronous streams of data in Java.',
    diagram: 'stream',
  },
  {
    title: 'Backtracking and Dynamic Programming',
    href: 'https://medium.com/@achraf.zaime/unlocking-problem-solving-backtracking-and-dynamic-programming-eda552297d84',
    description:
      'When to explore possible solutions by backtracking and when to reuse earlier results.',
    diagram: 'tree',
  },
  {
    title: 'Sliding Windows and Two Pointers',
    href: 'https://medium.com/@achraf.zaime/unlocking-problem-solving-ii-sliding-windows-two-pointers-algorithms-0791fd6cba57',
    description:
      'How moving the boundaries of a window can save repeated passes over an array.',
    diagram: 'window',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Java & Backend',
    description: 'I develop and maintain business features and batch jobs with Java and Spring.',
    icon: 'bi bi-code-slash',
    items: ['Java 21', 'Spring Core', 'Spring Batch', 'Hibernate', 'Struts'],
  },
  {
    title: 'Technical Leadership',
    description: 'I turn business needs into technical designs and help developers resolve production issues.',
    icon: 'bi bi-people',
    items: ['Impact analysis', 'Estimation', 'Code review', 'Mentoring'],
  },
  {
    title: 'AI & Automation',
    description: 'I automate regression checks, monitor overnight jobs with agents and build GitHub Copilot agents for developers.',
    icon: 'bi bi-cpu',
    items: ['Python', 'GitHub Copilot', 'Custom agents', 'Control-M', 'ServiceNow'],
  },
  {
    title: 'Application Modernization',
    description: 'I helped rebuild a Perl monitoring platform with Spring Boot and Angular.',
    icon: 'bi bi-layers',
    items: ['Spring Boot', 'Angular', 'Spring Security', 'Microsoft Entra ID', 'Quartz', 'Redis'],
  },
  {
    title: 'Database Engineering',
    description: 'I tune Oracle queries and introduced version control for database changes.',
    icon: 'bi bi-server',
    items: ['Oracle Database', 'SQL tuning', 'SQLcl Projects', 'Git'],
  },
  {
    title: 'Testing & Delivery',
    description: 'I write automated tests and built a CI pipeline to validate full and partial database deployments.',
    icon: 'bi bi-shield-check',
    items: ['JUnit', 'Mockito', 'SonarQube', 'Maven', 'Jenkins', 'GitHub Actions', 'Docker'],
  },
];

export const education: ResumeEntry[] = [
  {
    title: 'Master’s in Data Science and Intelligent Systems',
    period: '2021 – 2023',
    organization: 'Faculty of Science and Technology, Fez',
  },
  {
    title: 'Bachelor’s in Computer Science',
    period: '2020 – 2021',
    organization: 'Faculty of Science and Technology, Fez',
  },
  {
    title: 'DEUST in Mathematics, Computer Science and Physics',
    period: '2018 – 2020',
    organization: 'Faculty of Science and Technology, Fez',
  },
];

export const experience: ResumeEntry[] = [
  {
    title: 'Technical Referent',
    period: 'Sep 2024 – Present',
    organization: 'CGI',
    description: 'Full-time. I provide technical guidance to the billing team on an enterprise fuel card platform and work with other teams on production support, automation and AI.',
    topics: [
      {
        title: 'Technical leadership & software engineering',
        details: [
          'Analyze requirements with the client, assess the impact of changes, design solutions and estimate the work. Develop and maintain features with Java 21, Spring Batch, Hibernate and Oracle.',
          'Review code, mentor developers and support technical decisions. Coordinate releases and work across teams to resolve critical production incidents.',
          'Refactor legacy Java code and tune Oracle SQL queries. One batch job went from more than 37 hours to 10 minutes.',
        ],
      },
      {
        title: 'AI & automation',
        details: [
          'Use Python, Control-M and ServiceNow to automate overnight batch monitoring, incident handling and operational reporting. Diagnostic agents analyze logs and produce a report that helps the application support team investigate failed jobs.',
          'Build GitHub Copilot agents for incident diagnosis and root cause investigation. For development, use a separate five-agent workflow for codebase exploration, planning, implementation, code review and test generation, with reusable skills and application-specific documentation.',
          'Help automate functional regression checks for billing. The team cut the time per validation cycle by 80%, from five days to one.',
        ],
      },
    ],
  },
  {
    title: 'IT Consultant | Java Software Engineer',
    period: 'Aug 2023 – Aug 2024',
    organization: 'CGI',
    description: 'Full-time. I continued developing the fuel card application and contributed to a separate monitoring platform modernization project.',
    topics: [
      {
        title: 'Backend development',
        details: [
          'Implemented business rules and improved billing processes using Java, Spring, Struts, Hibernate and Oracle. Investigated functional and technical issues, fixed defects and optimized SQL queries.',
        ],
      },
      {
        title: 'Monitoring platform modernization',
        details: [
          'Maintained a Perl/Catalyst monitoring platform and helped rebuild it with Java 21, Spring Boot and Angular. Developed configurable dashboards, scheduled data collection, automated reports and alerts with the team.',
          'Worked with Oracle, Redis, Spring Security, Quartz and Docker. Helped migrate authentication from DigitalPass to Microsoft Entra ID and contributed to upgrades of Red Hat Enterprise Linux, Apache HTTP Server, Perl and JavaScript libraries.',
        ],
      },
      {
        title: 'Database DevOps',
        details: [
          'Introduced Oracle SQLcl Projects and Git to track database changes. Built a GitHub Actions pipeline to validate both full and incremental deployments.',
          'Standardized and automated production database deployments, eliminating manual script execution. Documented the release process and helped developers adopt it.',
        ],
      },
    ],
  },
  {
    title: 'Intern JAVA/JEE',
    period: 'Feb 2023 – Jul 2023',
    organization: 'CGI',
    description: 'Final-year internship in Fez, Morocco.',
    details: [
      'Implemented business rules and fixed defects using Spring, Struts, Hibernate and Oracle. Joined the team full-time after the internship.',
    ],
  },
  {
    title: 'Full-Stack Developer Intern',
    period: 'Mar 2021 – Jul 2021',
    organization: 'LSIA Laboratory · FST Fez',
    details: [
      'Built a Laravel and MySQL portal to manage researcher profiles, generate CVs and publish the laboratory’s research.',
    ],
  },
];


export const portfolioFilters = [
  { label: 'All', value: 'all' },
  { label: 'Applications', value: 'client' },
  { label: 'Personal', value: 'showcase' },
  { label: 'Starters', value: 'starter' },
] as const;

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'binwatcher',
    title: 'BinWatcher',
    cardTitle: 'BinWatcher',
    category: 'showcase',
    kind: 'Personal project',
    icon: 'diagram-3',
    stack: ['Java 17', 'Spring Boot', 'Apache Kafka', 'OpenFeign', 'Consul', 'MongoDB', 'Docker Compose', 'ELK', 'JUnit 5', 'Mockito'],
    summary: 'Six Java 17 and Spring Boot microservices simulate waste collection, from a bin alert to a driver assignment.',
    description: 'I designed and built BinWatcher as a personal project to learn event-driven architecture. Simulated sensors publish fill levels to Kafka. When a bin reaches its threshold, the assignment service finds the closest available driver and triggers an email notification. The services communicate asynchronously through Kafka and use OpenFeign for direct calls. Docker Compose runs the local environment.',
    date: '2025',
    projectUrl: 'https://github.com/ZaimAchraf/BinWatcher',
    projectUrlLabel: 'GitHub Repository',
    media: {
      type: 'images',
      items: ['/assets/img/portfolio/BinWatcher.png'],
    },
  },
  {
    slug: 'ecosystem-monitoring-platform',
    title: 'Ecosystem Monitoring Platform',
    cardTitle: 'Monitoring Platform',
    category: 'client',
    kind: 'Enterprise application',
    icon: 'activity',
    stack: ['Java 21', 'Spring Boot', 'Angular', 'Oracle', 'Redis', 'Spring Security', 'Quartz', 'Docker'],
    summary: 'Helped rebuild a Perl monitoring platform with scheduled data collection, configurable dashboards and alerts.',
    description: 'I maintained a Perl and Catalyst application and helped rebuild it with Java 21, Spring Boot and Angular. The team developed configurable dashboards, automated reports and alerts. I also contributed to the authentication migration from DigitalPass to Microsoft Entra ID.',
    media: { type: 'migration' },
  },
  {
    slug: 'springboot-starter',
    title: 'Spring Boot Starter',
    cardTitle: 'Spring Boot Starter',
    category: 'starter',
    kind: 'Backend starter',
    icon: 'terminal',
    stack: ['Spring Boot', 'JWT', 'PostgreSQL', 'Flyway', 'Docker', 'Maven'],
    summary: 'A reusable Java backend with authentication, database migrations and a local Docker environment.',
    description: 'I built this starter to avoid repeating the same setup for each Spring Boot project. It includes JWT authentication, Flyway migrations for PostgreSQL, file storage and a testing setup.',
    date: '2025',
    projectUrl: 'https://github.com/ZaimAchraf/SpringBootStarter',
    projectUrlLabel: 'GitHub Repository',
    media: {
      type: 'images',
      items: ['/assets/img/portfolio/SpringBootStarter.png'],
    },
  },
  {
    slug: 'autobody-repair',
    title: 'AutoBody',
    cardTitle: 'AutoBody',
    category: 'client',
    kind: 'Business application',
    icon: 'tools',
    stack: ['Spring Boot', 'Angular'],
    summary: 'A repair shop workspace for managing appointments, invoices and stock.',
    description: 'The application brings customer records, repair schedules and inventory together. Staff can issue invoices and review operational reports from the same workspace.',
    date: 'July 2023',
    media: {
      type: 'document',
      src: '/assets/Documents/Documentation_Fonctionnelle_Backoffice.pdf',
      title: 'Documentation Fonctionnelle Backoffice',
    },
  },
  {
    slug: 'mobdie-kids',
    title: 'Mobdie Kids',
    cardTitle: 'Mobdie Kids',
    category: 'client',
    kind: 'Learning platform',
    icon: 'book',
    stack: ['Product catalog', 'Subscriptions', 'E-learning'],
    summary: 'A subscription platform connecting educational kits with online activities for children.',
    description: 'Parents manage subscriptions and children access learning activities in separate spaces. Administrators manage the catalog, educational content and partner workflows.',
    date: 'June 20, 2023',
    projectUrl: 'https://mobdie.ma',
    projectUrlLabel: 'Live Demo',
    media: {
      type: 'images',
      items: [
        '/assets/img/portfolio/mobdie_1.png',
        '/assets/img/portfolio/mobdie_2.png',
        '/assets/img/portfolio/mobdie_3.png',
      ],
    },
  },
  {
    slug: 'Syndicat',
    title: 'Syndicat Platform',
    cardTitle: 'Syndicat Platform',
    category: 'client',
    kind: 'Business application',
    icon: 'building',
    stack: ['Laravel API', 'React', 'MySQL'],
    summary: 'A shared workspace for condominium billing, resident requests and documents.',
    description: 'Property managers generate monthly invoices, track payments and organize building records. Residents can submit requests, access shared documents and follow events on a common calendar.',
    date: 'July 2023',
    media: {
      type: 'document',
      src: '/assets/Documents/Syndicat.pdf',
      title: 'Syndicat document',
    },
  },
  {
    slug: 'laravel-starter',
    title: 'Laravel Starter',
    cardTitle: 'Laravel Starter',
    category: 'starter',
    kind: 'Backend starter',
    icon: 'layers',
    stack: ['Laravel 10', 'MySQL', 'Docker', 'Jetstream', 'Fortify', 'Sanctum'],
    summary: 'A Laravel starting point for applications with authentication and role-based permissions.',
    description: 'The starter combines authentication, role-based access and a service layer with a Docker development environment and a foundation for automated tests.',
    date: '2025',
    projectUrl: 'https://github.com/ZaimAchraf/LaravelStarter',
    projectUrlLabel: 'GitHub Repository',
    media: {
      type: 'images',
      items: ['/assets/img/portfolio/LaravelStarter.png'],
    },
  },
];
