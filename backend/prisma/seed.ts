import 'dotenv/config'
import { PrismaLibSQL } from '@prisma/adapter-libsql'
import { PrismaClient } from '@prisma/client'

const tursoUrl = process.env.TURSO_DATABASE_URL?.trim()
const tursoToken = process.env.TURSO_AUTH_TOKEN?.trim()
const useTurso = Boolean(tursoUrl && tursoToken)
const prisma = useTurso
  ? new PrismaClient({
      adapter: new PrismaLibSQL({
        url: tursoUrl!,
        authToken: tursoToken,
      }),
    })
  : new PrismaClient()

interface SeedCourseInput {
  slug: string
  order: string
  sortOrder: number
  shortLabel: string
  title: string
  category: string
  level: string
  summary: string
  duration: string
  modulesLabel: string
  credential: string
  imageKey: string
  imageAlt: string
  pillar: 'learn' | 'practice' | 'create' | 'excel'
  iconKey: 'computer' | 'web' | 'python' | 'database' | 'network' | 'os'
  isFeaturedHero: boolean
  outcomes: string[]
  tools: { label: string; logoKey: string }[]
  modules: {
    title: string
    description: string
    outcome: string
    lessons: { slug: string; title: string; summary: string; durationMins: number }[]
  }[]
  questions: {
    difficulty: 'easy' | 'medium' | 'hard'
    prompt: string
    options: string[]
    answerIndex: number
    explanation: string
    xpReward: number
  }[]
}

const SEED_COURSES: SeedCourseInput[] = [
  {
    slug: 'fundamentals-of-computer',
    order: '01',
    sortOrder: 1,
    shortLabel: 'Computer Fundamentals',
    title: 'Fundamentals of Computer',
    category: 'Core Computing',
    level: 'Beginner',
    summary:
      'Build rock-solid digital fluency from the ground up — understand how hardware and operating systems work, master office productivity tools, and navigate the internet safely.',
    duration: '35 Hours',
    modulesLabel: '6 Modules',
    credential: 'Foundations Certificate',
    imageKey: 'fundamentals-of-computer',
    imageAlt:
      'Illustration of a modern computer monitor showing CPU processor architecture, memory modules, operating system folders, office spreadsheets, and a cyber safety shield',
    pillar: 'learn',
    iconKey: 'computer',
    isFeaturedHero: true,
    outcomes: [
      'Identify core computer hardware (CPU, RAM, storage, I/O) & system architecture',
      'Operate Windows/Linux desktops and organize files, folders, and settings cleanly',
      'Create formatted documents, formula-driven spreadsheets, and clean slide decks',
      'Browse securely, manage email workflows, and troubleshoot common PC issues',
    ],
    tools: [
      { label: 'CPU & Hardware', logoKey: 'cpu' },
      { label: 'Operating Systems', logoKey: 'os' },
      { label: 'Docs & Sheets', logoKey: 'office' },
      { label: 'Cyber Safety', logoKey: 'shield' },
    ],
    modules: [
      {
        title: 'Introduction to Computers & Hardware Basics',
        description: 'Generations of computers, CPU (ALU & Control Unit), RAM/ROM, storage, and I/O peripherals.',
        outcome: 'Distinguish physical computer components and explain how data flows through a machine.',
        lessons: [
          {
            slug: 'what-is-a-computer',
            title: 'What Is a Computer & Evolution Overview',
            summary: 'Explore generations of computers and device categories from desktops to smartphones.',
            durationMins: 20,
          },
          {
            slug: 'cpu-memory-storage',
            title: 'Inside the Machine: CPU, RAM, ROM & Storage',
            summary: 'Understand how the ALU, Control Unit, primary memory, and SSD/HDD work together.',
            durationMins: 30,
          },
          {
            slug: 'input-output-peripherals',
            title: 'Input & Output Peripherals',
            summary: 'Identify keyboards, pointers, scanners, displays, printers, and modern USB-C/HDMI ports.',
            durationMins: 20,
          },
        ],
      },
      {
        title: 'Software & Operating System Fundamentals',
        description: 'System vs. application software, desktop navigation, file management, and settings.',
        outcome: 'Navigate an OS interface confidently and organize digital files systematically.',
        lessons: [
          {
            slug: 'system-vs-application-software',
            title: 'System Software vs. Application Software',
            summary: 'Compare OS kernels, device drivers, utilities, and everyday user apps.',
            durationMins: 20,
          },
          {
            slug: 'desktop-and-file-management',
            title: 'Desktop Navigation & File/Folder Organization',
            summary: 'Master paths, extensions, copying, moving, shortcuts, and recycle-bin recovery.',
            durationMins: 30,
          },
          {
            slug: 'system-settings-basics',
            title: 'Essential System Settings & Basic Troubleshooting',
            summary: 'Configure display, audio, networks, updates, and resolve common peripheral issues.',
            durationMins: 25,
          },
        ],
      },
      {
        title: 'Digital Literacy, Internet & Cyber Safety',
        description: 'Web browsers, URLs, search techniques, professional email, and cyber hygiene.',
        outcome: 'Search the web effectively, communicate via email, and defend against common scams.',
        lessons: [
          {
            slug: 'internet-browsers-search',
            title: 'How the Web Works: URLs, Browsers & Smart Search',
            summary: 'Understand HTTPS, IP addresses, bookmarks, tabs, and high-precision search queries.',
            durationMins: 25,
          },
          {
            slug: 'email-communication',
            title: 'Professional Email Setup & Etiquette',
            summary: 'Compose clear emails, use CC/BCC properly, attach files safely, and organize folders.',
            durationMins: 20,
          },
          {
            slug: 'cyber-safety-hygiene',
            title: 'Passwords, Phishing Detection & Safe Browsing',
            summary: 'Spot social-engineering traps, build strong passphrases, and enable 2FA.',
            durationMins: 25,
          },
        ],
      },
      {
        title: 'Word Processing & Document Design',
        description: 'Creating, styling, formatting, and exporting professional documents (DOCX & PDF).',
        outcome: 'Design clean reports, letters, and resumes with tables, headings, and imagery.',
        lessons: [
          {
            slug: 'document-formatting',
            title: 'Typography, Paragraphs, Lists & Styles',
            summary: 'Use consistent heading hierarchy, spacing, bullets, and alignment.',
            durationMins: 25,
          },
          {
            slug: 'tables-media-export',
            title: 'Tables, Images, Headers & PDF Export',
            summary: 'Insert visual elements cleanly and publish print-ready PDF documents.',
            durationMins: 30,
          },
        ],
      },
      {
        title: 'Spreadsheets & Data Basics',
        description: 'Workbooks, cells, formatting, essential formulas, sorting, filtering, and charts.',
        outcome: 'Automate basic calculations with formulas and turn raw numbers into charts.',
        lessons: [
          {
            slug: 'cells-and-formulas',
            title: 'Cells, Data Types & Core Formulas (SUM, AVERAGE, COUNT)',
            summary: 'Build structured tables and compute totals, averages, mins, and maxes automatically.',
            durationMins: 35,
          },
          {
            slug: 'sorting-filtering-charts',
            title: 'Sorting, Filtering & Visual Charts',
            summary: 'Clean datasets and generate crisp bar, line, and pie charts.',
            durationMins: 30,
          },
        ],
      },
      {
        title: 'Presentation Graphics & Delivery',
        description: 'Slide structure, visual hierarchy, themes, multimedia, and clean presentation flow.',
        outcome: 'Build engaging, clutter-free presentations for classes and workplace briefings.',
        lessons: [
          {
            slug: 'slide-design-principles',
            title: 'Slide Layouts, Themes & Visual Clarity',
            summary: 'Apply clean grids, readable contrast, and minimal text per slide.',
            durationMins: 25,
          },
          {
            slug: 'transitions-and-delivery',
            title: 'Subtle Transitions, Speaker Notes & Live Delivery',
            summary: 'Rehearse timing, use presenter view, and export shareable decks.',
            durationMins: 20,
          },
        ],
      },
    ],
    questions: [
      {
        difficulty: 'easy',
        prompt: 'Which component acts as volatile primary memory that loses data when power is turned off?',
        options: ['SSD (Solid State Drive)', 'RAM (Random Access Memory)', 'ROM (Read-Only Memory)', 'USB Flash Drive'],
        answerIndex: 1,
        explanation: 'RAM is volatile primary memory used by active programs and clears when the computer powers down.',
        xpReward: 25,
      },
      {
        difficulty: 'easy',
        prompt: 'In spreadsheets, which formula calculates the arithmetic mean of cells A1 through A10?',
        options: ['=SUM(A1:A10)', '=COUNT(A1:A10)', '=AVERAGE(A1:A10)', '=MEAN_ALL(A1:A10)'],
        answerIndex: 2,
        explanation: '=AVERAGE(A1:A10) computes the arithmetic average across the cell range A1 to A10.',
        xpReward: 25,
      },
    ],
  },
  {
    slug: 'web-development-essentials',
    order: '02',
    sortOrder: 2,
    shortLabel: 'Web Development',
    title: 'Web Development Essentials',
    category: 'Frontend Track',
    level: 'Beginner → Intermediate',
    summary:
      'Design and ship responsive, accessible modern websites using semantic HTML5, CSS Grid & Flexbox, modern JavaScript, and component-driven React.',
    duration: '48 Hours',
    modulesLabel: '8 Modules',
    credential: '5 Live Projects',
    imageKey: 'web-development',
    imageAlt:
      'Illustration of a responsive desktop web browser and mobile viewport showing syntax-highlighted code, modular UI cards, and a React atom emblem',
    pillar: 'create',
    iconKey: 'web',
    isFeaturedHero: true,
    outcomes: [
      'Craft semantic, WCAG-accessible HTML5 pages and responsive CSS layouts',
      'Build interactive browser apps with modern JavaScript, DOM, and Fetch APIs',
      'Structure reusable React & TypeScript components with clean state flow',
      'Audit Core Web Vitals and deploy production-ready portfolio websites',
    ],
    tools: [
      { label: 'HTML5', logoKey: 'html5' },
      { label: 'CSS3 Grid', logoKey: 'css3' },
      { label: 'React UI', logoKey: 'react' },
      { label: 'Dev Tools', logoKey: 'terminal' },
    ],
    modules: [
      {
        title: 'Semantic HTML5 & Accessibility Foundations',
        description: 'Document landmarks, forms, ARIA fundamentals, and keyboard navigation.',
        outcome: 'Author clean, accessible HTML documents that work seamlessly for all users.',
        lessons: [
          {
            slug: 'semantic-landmarks',
            title: 'Landmarks, Headings & Document Structure',
            summary: 'Use header, nav, main, section, article, and footer properly.',
            durationMins: 25,
          },
        ],
      },
      {
        title: 'Modern CSS Layouts & Responsive Design',
        description: 'Flexbox, CSS Grid, fluid typography, dark mode, and GPU animations.',
        outcome: 'Build responsive multi-screen layouts with zero horizontal overflow.',
        lessons: [
          {
            slug: 'flexbox-and-grid',
            title: 'Mastering Flexbox & CSS Grid',
            summary: 'Combine 1D Flexbox and 2D CSS Grid for clean, maintainable UIs.',
            durationMins: 35,
          },
        ],
      },
    ],
    questions: [
      {
        difficulty: 'easy',
        prompt: 'Which CSS property animates strictly on the GPU compositor without triggering layout or paint?',
        options: ['width', 'background-position', 'transform', 'margin-top'],
        answerIndex: 2,
        explanation: 'transform runs directly on the browser compositor thread with zero layout reflow or main-thread repaint.',
        xpReward: 25,
      },
    ],
  },
  {
    slug: 'python-problem-solving',
    order: '03',
    sortOrder: 3,
    shortLabel: 'Python & Logic',
    title: 'Python & Problem Solving',
    category: 'Programming Core',
    level: 'Beginner',
    summary:
      'Develop strong computational thinking through clean Python syntax, core data structures, recursion, and 150+ interactive coding drills.',
    duration: '40 Hours',
    modulesLabel: '7 Modules',
    credential: '150+ Coding Drills',
    imageKey: 'python-problem-solving',
    imageAlt:
      'Illustration of a Python coding workspace featuring a glowing binary tree graph, ascending sorting algorithm bars, Python emblem, and terminal prompt',
    pillar: 'practice',
    iconKey: 'python',
    isFeaturedHero: true,
    outcomes: [
      'Write clean, modular Python code using functions, collections, and OOP',
      'Solve structured problems using arrays, hash maps, stacks, queues & trees',
      'Automate file processing, JSON parsing, and everyday workflows with scripts',
      'Debug systematically and reason about runtime & memory efficiency',
    ],
    tools: [
      { label: 'Python 3', logoKey: 'python' },
      { label: 'Algorithms', logoKey: 'algo' },
      { label: 'CLI & Scripts', logoKey: 'terminal' },
      { label: 'Complexity', logoKey: 'analytics' },
    ],
    modules: [
      {
        title: 'Python Syntax, Control Flow & Functions',
        description: 'Variables, loops, conditionals, modular functions, and error handling.',
        outcome: 'Write readable, bug-free Python programs from scratch.',
        lessons: [
          {
            slug: 'python-core-building-blocks',
            title: 'Variables, Types, Loops & Functions',
            summary: 'Master Pythonic control flow, list comprehensions, and clean function design.',
            durationMins: 30,
          },
        ],
      },
    ],
    questions: [
      {
        difficulty: 'medium',
        prompt: 'What is the average-case time complexity of looking up a key in a Python dictionary (dict)?',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
        answerIndex: 2,
        explanation: 'Python dictionaries use hash tables, providing O(1) average-case key lookup.',
        xpReward: 35,
      },
    ],
  },
  {
    slug: 'database-sql-mastery',
    order: '04',
    sortOrder: 4,
    shortLabel: 'Database & SQL',
    title: 'Database & SQL Mastery',
    category: 'Data Engineering',
    level: 'Intermediate',
    summary:
      'Model clean relational schemas, master analytical SQL queries, tune slow indexes, and connect structured databases to real applications.',
    duration: '30 Hours',
    modulesLabel: '6 Modules',
    credential: 'SQL Sandbox Badge',
    imageKey: 'database-sql',
    imageAlt:
      'Illustration of glowing 3D crystal database cylinders connected to relational schema tables, primary key indicators, and ascending analytics charts',
    pillar: 'excel',
    iconKey: 'database',
    isFeaturedHero: true,
    outcomes: [
      'Design normalized relational schemas with primary keys, foreign keys & constraints',
      'Write high-clarity JOINs, CTEs, aggregations, and analytical window queries',
      'Diagnose and optimize query performance using B-Tree indexes & EXPLAIN plans',
      'Power live backend endpoints and reporting dashboards with safe parameterized SQL',
    ],
    tools: [
      { label: 'SQL Queries', logoKey: 'database' },
      { label: 'ER Modeling', logoKey: 'key' },
      { label: 'Analytics', logoKey: 'analytics' },
      { label: 'Data Integrity', logoKey: 'shield' },
    ],
    modules: [
      {
        title: 'Relational Data Modeling & Normalization',
        description: 'Entities, primary/foreign keys, 1NF–3NF normalization, and constraints.',
        outcome: 'Design clean, anomaly-free relational database schemas.',
        lessons: [
          {
            slug: 'keys-and-relationships',
            title: 'Primary Keys, Foreign Keys & Table Relationships',
            summary: 'Model one-to-many and many-to-many relationships cleanly.',
            durationMins: 30,
          },
        ],
      },
    ],
    questions: [
      {
        difficulty: 'medium',
        prompt: 'Which SQL clause filters grouped results after an aggregation such as COUNT() or SUM()?',
        options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
        answerIndex: 1,
        explanation: 'WHERE filters individual rows before grouping, whereas HAVING filters aggregated groups after GROUP BY.',
        xpReward: 35,
      },
    ],
  },
  {
    slug: 'computer-networks-fundamentals',
    order: '05',
    sortOrder: 5,
    shortLabel: 'Computer Networks',
    title: 'Computer Networks Fundamentals',
    category: 'Systems & Networking',
    level: 'Beginner → Intermediate',
    summary:
      'Learn how data travels across local networks and the internet — master the OSI & TCP/IP models, IP addressing, routing, DNS, HTTP/HTTPS, and core network security.',
    duration: '32 Hours',
    modulesLabel: '5 Modules',
    credential: 'Networking Foundations Badge',
    imageKey: 'computer-networks',
    imageAlt:
      'Illustration of interconnected network routers, packet streams, DNS servers, and encrypted HTTPS security layers',
    pillar: 'learn',
    iconKey: 'network',
    isFeaturedHero: false,
    outcomes: [
      'Explain OSI and TCP/IP layers and trace packets end-to-end across networks',
      'Configure IPv4/IPv6 subnets, gateways, DNS resolution, and DHCP basics',
      'Compare TCP vs. UDP, HTTP/HTTPS, TLS handshakes, and REST transport mechanics',
      'Identify core threats and apply firewall, encryption, and safe network practices',
    ],
    tools: [
      { label: 'TCP/IP & OSI', logoKey: 'network' },
      { label: 'DNS & HTTP', logoKey: 'web' },
      { label: 'Packet Flow', logoKey: 'terminal' },
      { label: 'Net Security', logoKey: 'shield' },
    ],
    modules: [
      {
        title: 'Networking Models, Devices & Protocols',
        description: 'LAN/WAN topologies, switches, routers, OSI 7-layer stack, and TCP/IP.',
        outcome: 'Map everyday internet protocols to their exact network stack layers.',
        lessons: [
          {
            slug: 'osi-and-tcp-ip-layers',
            title: 'OSI Model vs. TCP/IP Stack',
            summary: 'Understand encapsulation, frames, IP packets, segments, and application data.',
            durationMins: 30,
          },
          {
            slug: 'dns-http-https-flow',
            title: 'From URL to Response: DNS, TCP & HTTPS',
            summary: 'Trace what happens step by step when a browser loads a secure web page.',
            durationMins: 25,
          },
        ],
      },
    ],
    questions: [
      {
        difficulty: 'easy',
        prompt: 'Which transport-layer protocol provides reliable, ordered, connection-oriented delivery?',
        options: ['UDP', 'TCP', 'ICMP', 'ARP'],
        answerIndex: 1,
        explanation: 'TCP uses a three-way handshake, sequence numbers, and acknowledgments to guarantee ordered delivery.',
        xpReward: 25,
      },
    ],
  },
  {
    slug: 'operating-systems-core',
    order: '06',
    sortOrder: 6,
    shortLabel: 'Operating Systems',
    title: 'Operating Systems Core Concepts',
    category: 'Systems Core',
    level: 'Intermediate',
    summary:
      'Explore how modern operating systems manage CPU scheduling, processes and threads, virtual memory, concurrency, and persistent file systems.',
    duration: '36 Hours',
    modulesLabel: '6 Modules',
    credential: 'Systems Core Certificate',
    imageKey: 'operating-systems',
    imageAlt:
      'Illustration of an operating system kernel managing CPU process queues, RAM page tables, and structured file system trees',
    pillar: 'excel',
    iconKey: 'os',
    isFeaturedHero: false,
    outcomes: [
      'Differentiate processes, threads, context switching, and CPU scheduling policies',
      'Prevent race conditions and deadlocks using mutexes, semaphores, and locks',
      'Understand paging, virtual memory, page replacement, and cache locality',
      'Navigate Unix/Windows file systems, permissions, I/O buffering, and system calls',
    ],
    tools: [
      { label: 'Process Scheduler', logoKey: 'cpu' },
      { label: 'Virtual Memory', logoKey: 'os' },
      { label: 'Concurrency', logoKey: 'algo' },
      { label: 'File Systems', logoKey: 'terminal' },
    ],
    modules: [
      {
        title: 'Processes, Threads & CPU Scheduling',
        description: 'Process lifecycle, PCB, multithreading, and FCFS/SJF/Round-Robin scheduling.',
        outcome: 'Analyze how an OS shares CPU cores efficiently across concurrent workloads.',
        lessons: [
          {
            slug: 'processes-vs-threads',
            title: 'Processes, Threads & Context Switching',
            summary: 'Compare isolated process address spaces with lightweight shared-memory threads.',
            durationMins: 30,
          },
          {
            slug: 'virtual-memory-and-paging',
            title: 'Virtual Memory, Paging & Page Faults',
            summary: 'Learn how page tables map virtual addresses safely into physical RAM frames.',
            durationMins: 35,
          },
        ],
      },
    ],
    questions: [
      {
        difficulty: 'medium',
        prompt: 'Which memory management technique eliminates external fragmentation by dividing memory into fixed-size frames?',
        options: ['Contiguous allocation', 'Paging', 'Variable partitioning', 'Overlaying'],
        answerIndex: 1,
        explanation: 'Paging maps fixed-size virtual pages to fixed-size physical frames, avoiding external fragmentation.',
        xpReward: 35,
      },
    ],
  },
]

interface SeedHeaderSlideInput {
  slug: string
  sortOrder: number
  themeKey: 'welcome' | 'courses' | 'practice' | 'build' | 'analyze'
  variant: 0 | 1 | 2
  eyebrow: string
  headingPrefix: string
  headingHighlight: string
  subheading: string
  description: string
  cardsSectionTitle: string
  cardsTabLabel: string
  pointsSectionTitle: string
  pointsTabLabel: string
  closingLead: string
  mottoBrand: string
  mottoTagline: string
  primaryCtaLabel: string
  primaryCtaHref: string
  primaryCtaIcon: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  secondaryCtaIcon: string
  mediaPublicId?: string
  mediaVersion?: string
  mediaExtension?: 'png' | 'jpg' | 'webp'
  mediaAspect?: 'square' | 'wide'
  mediaAlt?: string
  cards: {
    itemKey: string
    title: string
    tag?: string
    description: string
    iconKey: string
    accentKey: string
  }[]
  points: string[]
}

const SEED_HEADER_SLIDES: SeedHeaderSlideInput[] = [
  {
    slug: 'slide-1',
    sortOrder: 1,
    themeKey: 'welcome',
    variant: 0,
    eyebrow: 'WELCOME TO EDUNEXUS',
    headingPrefix: 'Learn, Practice, ',
    headingHighlight: 'Create & Excel',
    subheading: 'Your Complete Learning & Practice Platform',
    description:
      'Discover a smarter way to learn Computer Science, Programming, and Technology. EduNexus brings learning resources, interactive practice, coding experiences, and project development together in one platform.',
    cardsSectionTitle: 'What You Can Do with EduNexus',
    cardsTabLabel: 'What You Can Do',
    pointsSectionTitle: 'Why Choose EduNexus?',
    pointsTabLabel: 'Why Choose EduNexus?',
    closingLead:
      'Start your learning journey today. Explore new concepts, develop your skills, and turn your ideas into reality.',
    mottoBrand: 'EduNexus',
    mottoTagline: 'Learn Smarter. Practice Better. Create More.',
    primaryCtaLabel: 'Start Learning',
    primaryCtaHref: '#learn',
    primaryCtaIcon: 'arrow-right',
    secondaryCtaLabel: 'Explore Courses',
    secondaryCtaHref: '#courses',
    secondaryCtaIcon: 'compass',
    mediaPublicId: 'EduNexus_-_HeroBanner_zetlae',
    mediaVersion: 'v1795341871',
    mediaExtension: 'png',
    mediaAspect: 'square',
    mediaAlt: 'EduNexus — Learn, Practice, Create, Excel emblem',
    cards: [
      {
        itemKey: 'learn',
        title: 'Learn & Explore',
        description: 'Access structured learning materials, tutorials, and technology concepts.',
        iconKey: 'book-open',
        accentKey: 'sky',
      },
      {
        itemKey: 'practice',
        title: 'Practice & Improve',
        description:
          'Strengthen your knowledge through MCQs, quizzes, coding exercises, and practical challenges.',
        iconKey: 'code',
        accentKey: 'emerald',
      },
      {
        itemKey: 'create',
        title: 'Create & Build',
        description:
          'Apply your knowledge by developing programming projects and experimenting with code.',
        iconKey: 'rocket',
        accentKey: 'amber',
      },
      {
        itemKey: 'analyze',
        title: 'Analyze & Track',
        description:
          'Understand your learning progress, evaluate your performance, and identify areas for improvement.',
        iconKey: 'chart-line',
        accentKey: 'violet',
      },
    ],
    points: [
      'Learning resources organized by subject and topic.',
      'Beginner-friendly explanations and structured learning.',
      'Practical programming and coding experiences.',
      'Knowledge assessment through quizzes and exercises.',
      'A platform that connects learning with practical application.',
    ],
  },
  {
    slug: 'slide-2',
    sortOrder: 2,
    themeKey: 'courses',
    variant: 1,
    eyebrow: 'EXPLORE COURSES & LEARNING',
    headingPrefix: 'Discover. ',
    headingHighlight: 'Learn. Grow.',
    subheading: 'Expand Your Knowledge with Structured Learning',
    description:
      'Explore a wide range of Computer Science, Programming, and Technology subjects. Build a strong foundation, understand important concepts, and develop practical skills through organized learning resources.',
    cardsSectionTitle: 'Explore Our Learning Categories',
    cardsTabLabel: 'Learning Categories (6)',
    pointsSectionTitle: 'Your Learning Experience',
    pointsTabLabel: 'Your Learning Experience',
    closingLead: 'Start Exploring. Build Your Foundation. Master New Skills.',
    mottoBrand: 'EduNexus',
    mottoTagline: 'Knowledge Today, Skills for Tomorrow.',
    primaryCtaLabel: 'Explore All Courses',
    primaryCtaHref: '#courses',
    primaryCtaIcon: 'compass',
    secondaryCtaLabel: 'Start Learning',
    secondaryCtaHref: '#learn',
    secondaryCtaIcon: 'book-open',
    cards: [
      {
        itemKey: 'fundamentals',
        title: 'Computer Fundamentals',
        tag: 'Basics • Hardware • Software • OS',
        description:
          'Understand computer basics, hardware, software, operating systems, and digital concepts.',
        iconKey: 'desktop',
        accentKey: 'sky',
      },
      {
        itemKey: 'programming',
        title: 'Programming & Development',
        tag: 'JavaScript • Python • C • C++',
        description:
          'Learn programming languages, coding fundamentals, logic building, and software development.',
        iconKey: 'code',
        accentKey: 'emerald',
      },
      {
        itemKey: 'web',
        title: 'Web Development',
        tag: 'HTML • CSS • JavaScript',
        description:
          'Explore HTML, CSS, JavaScript, responsive design, and modern web technologies.',
        iconKey: 'globe',
        accentKey: 'teal',
      },
      {
        itemKey: 'database',
        title: 'Database Management',
        tag: 'DBMS • SQL • Data Concepts',
        description: 'Understand databases, SQL, data organization, and database concepts.',
        iconKey: 'database',
        accentKey: 'amber',
      },
      {
        itemKey: 'networks',
        title: 'Computer Networks',
        tag: 'Networking • Protocols • Security',
        description:
          'Learn networking fundamentals, network devices, communication, protocols, and internet technologies.',
        iconKey: 'network-wired',
        accentKey: 'orange',
      },
      {
        itemKey: 'os',
        title: 'Operating Systems',
        tag: 'Processes • Memory • File Systems',
        description:
          'Explore process management, memory management, file systems, and system operations.',
        iconKey: 'gears',
        accentKey: 'violet',
      },
    ],
    points: [
      'Structured courses organized by subjects and topics.',
      'Beginner-friendly explanations and learning materials.',
      'Topic-wise learning for better understanding.',
      'Examples and practical demonstrations.',
      'Learn at your own pace and build knowledge step by step.',
    ],
  },
  {
    slug: 'slide-3',
    sortOrder: 3,
    themeKey: 'practice',
    variant: 2,
    eyebrow: 'PRACTICE & IMPROVE',
    headingPrefix: 'Test Your Knowledge. ',
    headingHighlight: 'Sharpen Your Skills.',
    subheading: 'Turn What You Learn into What You Can Do.',
    description:
      'Learning becomes more effective when you put your knowledge into practice. EduNexus provides interactive practice opportunities to strengthen your understanding, improve problem-solving skills, and build confidence.',
    cardsSectionTitle: 'Explore Practice & Assessment',
    cardsTabLabel: 'Practice & Assessment (6)',
    pointsSectionTitle: 'Improve Your Learning Skills',
    pointsTabLabel: 'Improve Your Skills',
    closingLead: 'Practice Regularly. Learn from Mistakes. Achieve More.',
    mottoBrand: 'EduNexus',
    mottoTagline: 'Practice Makes Progress.',
    primaryCtaLabel: 'Start Practicing',
    primaryCtaHref: '#practice',
    primaryCtaIcon: 'bolt',
    secondaryCtaLabel: 'Take a Quiz',
    secondaryCtaHref: '#quiz',
    secondaryCtaIcon: 'stopwatch',
    cards: [
      {
        itemKey: 'mcq',
        title: 'MCQ Practice',
        tag: 'Topic-wise MCQs',
        description:
          'Test your understanding with topic-wise multiple-choice questions and subject-based exercises.',
        iconKey: 'list-check',
        accentKey: 'emerald',
      },
      {
        itemKey: 'quiz',
        title: 'Quiz & Mock Tests',
        tag: 'Timed Simulations',
        description:
          'Challenge yourself with timed quizzes, mock examinations, and knowledge assessments.',
        iconKey: 'stopwatch',
        accentKey: 'amber',
      },
      {
        itemKey: 'coding',
        title: 'Coding Practice',
        tag: 'Write & Run Code',
        description:
          'Write, execute, and experiment with code to improve your programming abilities.',
        iconKey: 'terminal',
        accentKey: 'sky',
      },
      {
        itemKey: 'problem-solving',
        title: 'Problem Solving',
        tag: 'Logic & Analysis',
        description:
          'Develop logical thinking, analytical skills, and efficient problem-solving techniques.',
        iconKey: 'brain',
        accentKey: 'violet',
      },
      {
        itemKey: 'exercises',
        title: 'Topic-wise Exercises',
        tag: 'Focused Concepts',
        description: 'Practice individual concepts with focused questions and exercises.',
        iconKey: 'book-open',
        accentKey: 'teal',
      },
      {
        itemKey: 'analysis',
        title: 'Performance Analysis',
        tag: 'Accuracy & Gaps',
        description:
          'Review your results, identify knowledge gaps, and understand where you need improvement.',
        iconKey: 'chart-column',
        accentKey: 'orange',
      },
    ],
    points: [
      'Practice questions organized by subject and topic.',
      'Test your knowledge through interactive assessments.',
      'Improve speed, accuracy, and problem-solving abilities.',
      'Strengthen programming logic through coding exercises.',
      'Review your performance and learn from mistakes.',
    ],
  },
  {
    slug: 'slide-4',
    sortOrder: 4,
    themeKey: 'build',
    variant: 0,
    eyebrow: 'CREATE & BUILD',
    headingPrefix: 'Turn Your Ideas ',
    headingHighlight: 'into Reality.',
    subheading: 'Learn by Building. Create by Practicing. Innovate with Technology.',
    description:
      'Move beyond theoretical learning and explore the world of practical development. EduNexus encourages you to apply programming concepts, experiment with new ideas, develop projects, and transform your knowledge into practical solutions.',
    cardsSectionTitle: 'Explore Development & Creation',
    cardsTabLabel: 'Development & Creation (6)',
    pointsSectionTitle: 'From Concepts to Creation',
    pointsTabLabel: 'From Concepts to Creation',
    closingLead: 'Think Creatively. Code Confidently. Build Something Amazing.',
    mottoBrand: 'EduNexus',
    mottoTagline: 'Learn by Doing. Build by Creating.',
    primaryCtaLabel: 'Start Building',
    primaryCtaHref: '#coding-playground',
    primaryCtaIcon: 'rocket',
    secondaryCtaLabel: 'Explore Projects',
    secondaryCtaHref: '#project-workspace',
    secondaryCtaIcon: 'folder-open',
    mediaPublicId:
      'GE_ocBxAc8RG6_GxOSOFQOoMFuKXULnVHydO1aok3lfqO2YOX6HNs8LP5fV0IhA5aRHf8t6acEH6007otVegUvBP0M9NfUeQZLW27Sz0Fo7opNBQ_uJFG8rUW7eIEF72EerYbnxQLPB6M5qfG-npgg-RKzUXMuUqmxTJsQscw3MmYUtiUrDdBFl32jZdb_JD_x8ehfg',
    mediaVersion: 'v1795404362',
    mediaExtension: 'jpg',
    mediaAspect: 'wide',
    mediaAlt:
      'Developer workstation with live code editor and holographic strategy, goal, and output workflow panels',
    cards: [
      {
        itemKey: 'playground',
        title: 'Coding Playground',
        tag: 'Write & Execute',
        description:
          'Write, execute, test, and experiment with programming code in an interactive coding environment.',
        iconKey: 'laptop-code',
        accentKey: 'sky',
      },
      {
        itemKey: 'projects',
        title: 'Project Development',
        tag: 'Real-World Builds',
        description:
          'Create practical projects and apply your knowledge to real-world development challenges.',
        iconKey: 'rocket',
        accentKey: 'violet',
      },
      {
        itemKey: 'challenges',
        title: 'Programming Challenges',
        tag: 'Logic & Algorithms',
        description:
          'Improve your coding logic, algorithmic thinking, and problem-solving abilities through programming tasks.',
        iconKey: 'puzzle-piece',
        accentKey: 'emerald',
      },
      {
        itemKey: 'web',
        title: 'Web Development',
        tag: 'HTML • CSS • JS',
        description:
          'Build websites and interactive web applications using HTML, CSS, JavaScript, and modern web technologies.',
        iconKey: 'globe',
        accentKey: 'teal',
      },
      {
        itemKey: 'workspace',
        title: 'Project Workspace',
        tag: 'Organized Files',
        description:
          'Organize your development work, manage project files, and keep your coding activities structured.',
        iconKey: 'folder-open',
        accentKey: 'amber',
      },
      {
        itemKey: 'innovate',
        title: 'Experiment & Innovate',
        tag: 'Test & Debug',
        description:
          'Explore different programming approaches, test ideas, debug errors, and discover creative solutions.',
        iconKey: 'flask',
        accentKey: 'pink',
      },
    ],
    points: [
      'Apply theoretical knowledge through practical programming.',
      'Develop logical thinking and technical skills.',
      'Experiment with different programming languages.',
      'Build projects to demonstrate your understanding.',
      'Learn debugging, testing, and code improvement techniques.',
      'Turn creative ideas into functional applications.',
    ],
  },
  {
    slug: 'slide-5',
    sortOrder: 5,
    themeKey: 'analyze',
    variant: 1,
    eyebrow: 'ANALYZE & TRACK',
    headingPrefix: 'Track Your Progress. ',
    headingHighlight: 'Celebrate Your Growth.',
    subheading: 'Understand Your Performance. Discover Your Potential.',
    description:
      "Your learning journey doesn't end with completing a course or solving a question. EduNexus helps you understand your learning progress, evaluate your performance, identify areas for improvement, and stay motivated toward your learning goals.",
    cardsSectionTitle: 'Discover Your Learning Insights',
    cardsTabLabel: 'Learning Insights (6)',
    pointsSectionTitle: 'Make Every Learning Step Count',
    pointsTabLabel: 'Every Step Counts',
    closingLead: 'Learn Consistently. Measure Your Growth. Achieve Your Goals.',
    mottoBrand: 'EduNexus',
    mottoTagline: 'Every Step Forward Is Progress.',
    primaryCtaLabel: 'View Your Progress',
    primaryCtaHref: '#progress',
    primaryCtaIcon: 'chart-line',
    secondaryCtaLabel: 'Start Learning',
    secondaryCtaHref: '#learn',
    secondaryCtaIcon: 'book-open',
    cards: [
      {
        itemKey: 'analytics',
        title: 'Learning Analytics',
        tag: 'Activities & Progress',
        description:
          'View your learning activities, completed lessons, and overall learning progress.',
        iconKey: 'chart-column',
        accentKey: 'teal',
      },
      {
        itemKey: 'performance',
        title: 'Performance Tracking',
        tag: 'Scores & Accuracy',
        description:
          'Monitor your quiz results, practice scores, accuracy, and performance over time.',
        iconKey: 'chart-line',
        accentKey: 'sky',
      },
      {
        itemKey: 'goals',
        title: 'Learning Goals',
        tag: 'Targets & Objectives',
        description:
          'Set learning targets, track your achievements, and stay focused on your objectives.',
        iconKey: 'bullseye',
        accentKey: 'rose',
      },
      {
        itemKey: 'achievements',
        title: 'Achievements & Milestones',
        tag: 'Milestones & Wins',
        description:
          'Celebrate completed courses, learning milestones, and personal accomplishments.',
        iconKey: 'trophy',
        accentKey: 'amber',
      },
      {
        itemKey: 'strengths',
        title: 'Strengths & Improvements',
        tag: 'Strengths & Gaps',
        description: 'Identify your strong areas and discover topics that need more attention.',
        iconKey: 'brain',
        accentKey: 'violet',
      },
      {
        itemKey: 'history',
        title: 'Learning History',
        tag: 'Activity Timeline',
        description:
          'Review your previous learning activities, practice sessions, assessments, and progress.',
        iconKey: 'calendar-days',
        accentKey: 'emerald',
      },
    ],
    points: [
      'Monitor your learning journey through progress indicators.',
      'Evaluate your performance using assessment results.',
      'Identify strengths and areas that need improvement.',
      'Track completed courses, lessons, and activities.',
      'Set goals and stay motivated.',
      'Measure your growth through continuous learning.',
    ],
  },
]

interface SeedHomeHeaderItem {
  groupKey:
    | 'tagline'
    | 'typewriter'
    | 'brand_meta'
    | 'about_paragraph'
    | 'hero_badge'
    | 'power_strip'
  itemKey?: string
  label?: string
  title?: string
  description?: string
  iconKey?: string
  accentKey?: string
  sortOrder: number
}

const SEED_HOME_HEADER = {
  slug: 'default',
  platformBadge: 'Learning & Technology Platform',
  versionLabel: 'EduNexus v1.0.0',
  statusLabel: 'Learning Beyond Boundaries',
  welcomeText: 'Welcome to the World of EduNexus',
  brandName: 'EduNexus',
  primaryHeading: 'Your Gateway to Learning, Technology & Innovation.',
  shortDescription:
    'A unified learning and development platform where knowledge meets creativity, practical skills, and innovation.',
  typewriterKicker: 'Learn. Explore. Innovate.',
  heroMediaPublicId: 'EduNexus_-_HeroBanner_zetlae',
  heroMediaVersion: 'v1795341871',
  heroMediaExtension: 'png',
  heroMediaAlt: 'EduNexus Hero Banner',
  bgMediaPublicId: 'home-page-header-background_lxt2ub',
  bgMediaVersion: 'v1796042243',
  bgMediaExtension: 'jpg',
  slogan: 'One Platform. Endless Possibilities.',
  aboutKicker: 'Platform Introduction',
  aboutHeading: 'About EduNexus',
  valueHeading: 'What makes EduNexus valuable?',
  highlightsKicker: 'Platform Overview',
  highlightsHeading: 'Platform Features & Highlights',
  items: [
    // 3 Brand Taglines
    { groupKey: 'tagline', title: 'Learn Smarter. Practice Better. Create More.', sortOrder: 1 },
    { groupKey: 'tagline', title: 'Knowledge to Skills. Ideas to Innovation.', sortOrder: 2 },
    {
      groupKey: 'tagline',
      title: 'Discover Knowledge. Develop Skills. Build the Future.',
      sortOrder: 3,
    },
    // 6 Dynamic Typewriter Phrases
    { groupKey: 'typewriter', title: 'Explore Computer Science & Technology', sortOrder: 1 },
    { groupKey: 'typewriter', title: 'Master Programming & Development', sortOrder: 2 },
    { groupKey: 'typewriter', title: 'Practice with Interactive Challenges', sortOrder: 3 },
    { groupKey: 'typewriter', title: 'Build Real-World Projects', sortOrder: 4 },
    { groupKey: 'typewriter', title: 'Prepare for Competitive Examinations', sortOrder: 5 },
    { groupKey: 'typewriter', title: 'Transform Ideas into Innovation', sortOrder: 6 },
    // 4 Brand Metadata Items
    {
      groupKey: 'brand_meta',
      label: 'Platform category',
      title: 'Education & Technology',
      sortOrder: 1,
    },
    {
      groupKey: 'brand_meta',
      label: 'Learning approach',
      title: 'Learn • Practice • Create',
      sortOrder: 2,
    },
    {
      groupKey: 'brand_meta',
      label: 'Audience',
      title: 'Students, Learners, Programmers & Developers',
      sortOrder: 3,
    },
    {
      groupKey: 'brand_meta',
      label: 'Platform focus',
      title: 'Knowledge, Skills & Innovation',
      sortOrder: 4,
    },
    // 4 Orbiting Hero Visual Badges
    {
      groupKey: 'hero_badge',
      itemKey: 'brand',
      title: 'EduNexus',
      iconKey: 'logo',
      accentKey: 'brand',
      sortOrder: 1,
    },
    {
      groupKey: 'hero_badge',
      itemKey: 'code',
      title: 'Code & Dev',
      iconKey: 'code',
      accentKey: 'sky',
      sortOrder: 2,
    },
    {
      groupKey: 'hero_badge',
      itemKey: 'learning',
      title: 'Digital Learning',
      iconKey: 'learning',
      accentKey: 'green',
      sortOrder: 3,
    },
    {
      groupKey: 'hero_badge',
      itemKey: 'graph',
      title: 'Knowledge Graph',
      iconKey: 'graph',
      accentKey: 'orange',
      sortOrder: 4,
    },
    // 4 About EduNexus Paragraphs
    {
      groupKey: 'about_paragraph',
      description:
        'EduNexus is a comprehensive educational and technology platform designed to bridge the gap between theoretical knowledge and practical learning.',
      sortOrder: 1,
    },
    {
      groupKey: 'about_paragraph',
      description:
        'It brings together Computer Science, Programming, Web Development, Digital Learning Resources, Interactive Assessments, and Project-Based Development in one connected learning environment.',
      sortOrder: 2,
    },
    {
      groupKey: 'about_paragraph',
      description:
        'From understanding fundamental concepts to mastering advanced technologies, learners can explore structured educational content, strengthen their knowledge through practice, experiment with programming, and develop practical projects.',
      sortOrder: 3,
    },
    {
      groupKey: 'about_paragraph',
      description:
        'Our goal is to create an engaging digital learning ecosystem that encourages curiosity, critical thinking, creativity, problem-solving, and continuous improvement.',
      sortOrder: 4,
    },
    // 5 Power Strip Statements
    {
      groupKey: 'power_strip',
      label: 'Mission',
      title: 'Empowering learners through knowledge and technology',
      sortOrder: 1,
    },
    {
      groupKey: 'power_strip',
      label: 'Vision',
      title: 'Making learning practical, accessible and innovative',
      sortOrder: 2,
    },
    {
      groupKey: 'power_strip',
      label: 'Core Values',
      title: 'Knowledge • Creativity • Innovation • Excellence',
      sortOrder: 3,
    },
    {
      groupKey: 'power_strip',
      label: 'Audience',
      title: 'Students • Educators • Developers',
      sortOrder: 4,
    },
    {
      groupKey: 'power_strip',
      label: 'Technology Focus',
      title: 'Computer Science • Programming • Digital Skills',
      sortOrder: 5,
    },
  ] satisfies SeedHomeHeaderItem[],
  valuePillars: [
    {
      number: '01',
      title: 'Structured Learning',
      description: 'Learn concepts through organized subjects and topics.',
    },
    {
      number: '02',
      title: 'Interactive Practice',
      description: 'Strengthen knowledge through quizzes, MCQs, and challenges.',
    },
    {
      number: '03',
      title: 'Practical Development',
      description: 'Apply concepts through coding and project development.',
    },
    {
      number: '04',
      title: 'Learning Resources',
      description: 'Access notes, references, tutorials, and educational materials.',
    },
    {
      number: '05',
      title: 'Skill Development',
      description: 'Improve technical knowledge and problem-solving abilities.',
    },
    {
      number: '06',
      title: 'Continuous Growth',
      description: 'Track learning activities and identify improvement areas.',
    },
  ],
  actions: [
    {
      itemKey: 'explore-courses',
      sectionId: 'courses',
      href: '#courses',
      label: 'Explore Courses',
      variant: 'primary',
      iconKey: 'courses',
    },
    {
      itemKey: 'start-practicing',
      sectionId: 'practices',
      href: '#practices',
      label: 'Start Practicing',
      variant: 'secondary',
      iconKey: 'practices',
    },
    {
      itemKey: 'explore-projects',
      sectionId: 'development',
      href: '#development',
      label: 'Explore Projects',
      variant: 'outline',
      iconKey: 'projects',
    },
    {
      itemKey: 'about-edunexus',
      sectionId: 'resources',
      href: '#resources',
      label: 'About EduNexus',
      variant: 'subtle',
      iconKey: 'about',
    },
  ],
  highlights: [
    {
      itemKey: 'learning-hub',
      title: 'Learning Hub',
      description: 'Structured courses, tutorials and subject-wise learning.',
      iconKey: 'learning-hub',
      accentKey: 'sky',
    },
    {
      itemKey: 'practice-zone',
      title: 'Practice Zone',
      description: 'MCQs, quizzes, mock tests and interactive exercises.',
      iconKey: 'practice-zone',
      accentKey: 'green',
    },
    {
      itemKey: 'coding-playground',
      title: 'Coding Playground',
      description: 'Write, execute, test and experiment with code.',
      iconKey: 'coding-playground',
      accentKey: 'red',
    },
    {
      itemKey: 'project-workspace',
      title: 'Project Workspace',
      description: 'Build, organize and manage practical projects.',
      iconKey: 'project-workspace',
      accentKey: 'orange',
    },
    {
      itemKey: 'digital-library',
      title: 'Digital Library',
      description: 'Educational notes, documents and reference materials.',
      iconKey: 'digital-library',
      accentKey: 'sky',
    },
    {
      itemKey: 'performance-analytics',
      title: 'Performance Analytics',
      description: 'Monitor learning progress and assessment results.',
      iconKey: 'performance-analytics',
      accentKey: 'green',
    },
    {
      itemKey: 'exam-preparation',
      title: 'Exam Preparation',
      description: 'Exam-oriented resources, previous questions and tests.',
      iconKey: 'exam-preparation',
      accentKey: 'red',
    },
    {
      itemKey: 'developer-corner',
      title: 'Developer Corner',
      description: 'Programming insights, technical guides and development tips.',
      iconKey: 'developer-corner',
      accentKey: 'orange',
    },
  ],
} as const

async function main() {
  for (const course of SEED_COURSES) {
    // Idempotent upsert: re-running seed refreshes nested curriculum cleanly without duplicates
    await prisma.course.upsert({
      where: { slug: course.slug },
      update: {
        order: course.order,
        sortOrder: course.sortOrder,
        shortLabel: course.shortLabel,
        title: course.title,
        category: course.category,
        level: course.level,
        summary: course.summary,
        duration: course.duration,
        modulesLabel: course.modulesLabel,
        credential: course.credential,
        imageKey: course.imageKey,
        imageAlt: course.imageAlt,
        pillar: course.pillar,
        iconKey: course.iconKey,
        isFeaturedHero: course.isFeaturedHero,
        isPublished: true,
        outcomes: {
          deleteMany: {},
          create: course.outcomes.map((text, idx) => ({ text, sortOrder: idx + 1 })),
        },
        tools: {
          deleteMany: {},
          create: course.tools.map((tool, idx) => ({
            label: tool.label,
            logoKey: tool.logoKey,
            sortOrder: idx + 1,
          })),
        },
        modules: {
          deleteMany: {},
          create: course.modules.map((mod, modIdx) => ({
            title: mod.title,
            description: mod.description,
            outcome: mod.outcome,
            sortOrder: modIdx + 1,
            lessons: {
              create: mod.lessons.map((lesson, lessonIdx) => ({
                slug: lesson.slug,
                title: lesson.title,
                summary: lesson.summary,
                durationMins: lesson.durationMins,
                sortOrder: lessonIdx + 1,
              })),
            },
          })),
        },
        questions: {
          deleteMany: {},
          create: course.questions.map((q, qIdx) => ({
            difficulty: q.difficulty,
            prompt: q.prompt,
            optionsJson: JSON.stringify(q.options),
            answerIndex: q.answerIndex,
            explanation: q.explanation,
            xpReward: q.xpReward,
            sortOrder: qIdx + 1,
          })),
        },
      },
      create: {
        slug: course.slug,
        order: course.order,
        sortOrder: course.sortOrder,
        shortLabel: course.shortLabel,
        title: course.title,
        category: course.category,
        level: course.level,
        summary: course.summary,
        duration: course.duration,
        modulesLabel: course.modulesLabel,
        credential: course.credential,
        imageKey: course.imageKey,
        imageAlt: course.imageAlt,
        pillar: course.pillar,
        iconKey: course.iconKey,
        isFeaturedHero: course.isFeaturedHero,
        isPublished: true,
        outcomes: {
          create: course.outcomes.map((text, idx) => ({ text, sortOrder: idx + 1 })),
        },
        tools: {
          create: course.tools.map((tool, idx) => ({
            label: tool.label,
            logoKey: tool.logoKey,
            sortOrder: idx + 1,
          })),
        },
        modules: {
          create: course.modules.map((mod, modIdx) => ({
            title: mod.title,
            description: mod.description,
            outcome: mod.outcome,
            sortOrder: modIdx + 1,
            lessons: {
              create: mod.lessons.map((lesson, lessonIdx) => ({
                slug: lesson.slug,
                title: lesson.title,
                summary: lesson.summary,
                durationMins: lesson.durationMins,
                sortOrder: lessonIdx + 1,
              })),
            },
          })),
        },
        questions: {
          create: course.questions.map((q, qIdx) => ({
            difficulty: q.difficulty,
            prompt: q.prompt,
            optionsJson: JSON.stringify(q.options),
            answerIndex: q.answerIndex,
            explanation: q.explanation,
            xpReward: q.xpReward,
            sortOrder: qIdx + 1,
          })),
        },
      },
    })
  }

  for (const slide of SEED_HEADER_SLIDES) {
    await prisma.headerSlide.upsert({
      where: { slug: slide.slug },
      update: {
        sortOrder: slide.sortOrder,
        themeKey: slide.themeKey,
        variant: slide.variant,
        eyebrow: slide.eyebrow,
        headingPrefix: slide.headingPrefix,
        headingHighlight: slide.headingHighlight,
        subheading: slide.subheading,
        description: slide.description,
        cardsSectionTitle: slide.cardsSectionTitle,
        cardsTabLabel: slide.cardsTabLabel,
        pointsSectionTitle: slide.pointsSectionTitle,
        pointsTabLabel: slide.pointsTabLabel,
        closingLead: slide.closingLead,
        mottoBrand: slide.mottoBrand,
        mottoTagline: slide.mottoTagline,
        primaryCtaLabel: slide.primaryCtaLabel,
        primaryCtaHref: slide.primaryCtaHref,
        primaryCtaIcon: slide.primaryCtaIcon,
        secondaryCtaLabel: slide.secondaryCtaLabel,
        secondaryCtaHref: slide.secondaryCtaHref,
        secondaryCtaIcon: slide.secondaryCtaIcon,
        mediaPublicId: slide.mediaPublicId ?? null,
        mediaVersion: slide.mediaVersion ?? null,
        mediaExtension: slide.mediaExtension ?? null,
        mediaAspect: slide.mediaAspect ?? null,
        mediaAlt: slide.mediaAlt ?? null,
        isPublished: true,
        cards: {
          deleteMany: {},
          create: slide.cards.map((card, cardIdx) => ({
            itemKey: card.itemKey,
            title: card.title,
            tag: card.tag ?? null,
            description: card.description,
            iconKey: card.iconKey,
            accentKey: card.accentKey,
            sortOrder: cardIdx + 1,
          })),
        },
        points: {
          deleteMany: {},
          create: slide.points.map((text, pointIdx) => ({
            text,
            sortOrder: pointIdx + 1,
          })),
        },
      },
      create: {
        slug: slide.slug,
        sortOrder: slide.sortOrder,
        themeKey: slide.themeKey,
        variant: slide.variant,
        eyebrow: slide.eyebrow,
        headingPrefix: slide.headingPrefix,
        headingHighlight: slide.headingHighlight,
        subheading: slide.subheading,
        description: slide.description,
        cardsSectionTitle: slide.cardsSectionTitle,
        cardsTabLabel: slide.cardsTabLabel,
        pointsSectionTitle: slide.pointsSectionTitle,
        pointsTabLabel: slide.pointsTabLabel,
        closingLead: slide.closingLead,
        mottoBrand: slide.mottoBrand,
        mottoTagline: slide.mottoTagline,
        primaryCtaLabel: slide.primaryCtaLabel,
        primaryCtaHref: slide.primaryCtaHref,
        primaryCtaIcon: slide.primaryCtaIcon,
        secondaryCtaLabel: slide.secondaryCtaLabel,
        secondaryCtaHref: slide.secondaryCtaHref,
        secondaryCtaIcon: slide.secondaryCtaIcon,
        mediaPublicId: slide.mediaPublicId ?? null,
        mediaVersion: slide.mediaVersion ?? null,
        mediaExtension: slide.mediaExtension ?? null,
        mediaAspect: slide.mediaAspect ?? null,
        mediaAlt: slide.mediaAlt ?? null,
        isPublished: true,
        cards: {
          create: slide.cards.map((card, cardIdx) => ({
            itemKey: card.itemKey,
            title: card.title,
            tag: card.tag ?? null,
            description: card.description,
            iconKey: card.iconKey,
            accentKey: card.accentKey,
            sortOrder: cardIdx + 1,
          })),
        },
        points: {
          create: slide.points.map((text, pointIdx) => ({
            text,
            sortOrder: pointIdx + 1,
          })),
        },
      },
    })
  }

  await prisma.homeHeaderConfig.upsert({
    where: { slug: SEED_HOME_HEADER.slug },
    update: {
      platformBadge: SEED_HOME_HEADER.platformBadge,
      versionLabel: SEED_HOME_HEADER.versionLabel,
      statusLabel: SEED_HOME_HEADER.statusLabel,
      welcomeText: SEED_HOME_HEADER.welcomeText,
      brandName: SEED_HOME_HEADER.brandName,
      primaryHeading: SEED_HOME_HEADER.primaryHeading,
      shortDescription: SEED_HOME_HEADER.shortDescription,
      typewriterKicker: SEED_HOME_HEADER.typewriterKicker,
      heroMediaPublicId: SEED_HOME_HEADER.heroMediaPublicId,
      heroMediaVersion: SEED_HOME_HEADER.heroMediaVersion,
      heroMediaExtension: SEED_HOME_HEADER.heroMediaExtension,
      heroMediaAlt: SEED_HOME_HEADER.heroMediaAlt,
      bgMediaPublicId: SEED_HOME_HEADER.bgMediaPublicId,
      bgMediaVersion: SEED_HOME_HEADER.bgMediaVersion,
      bgMediaExtension: SEED_HOME_HEADER.bgMediaExtension,
      slogan: SEED_HOME_HEADER.slogan,
      aboutKicker: SEED_HOME_HEADER.aboutKicker,
      aboutHeading: SEED_HOME_HEADER.aboutHeading,
      valueHeading: SEED_HOME_HEADER.valueHeading,
      highlightsKicker: SEED_HOME_HEADER.highlightsKicker,
      highlightsHeading: SEED_HOME_HEADER.highlightsHeading,
      isPublished: true,
      items: {
        deleteMany: {},
        create: SEED_HOME_HEADER.items.map((item) => ({
          groupKey: item.groupKey,
          itemKey: item.itemKey ?? null,
          label: item.label ?? null,
          title: item.title ?? null,
          description: item.description ?? null,
          iconKey: item.iconKey ?? null,
          accentKey: item.accentKey ?? null,
          sortOrder: item.sortOrder,
        })),
      },
      valuePillars: {
        deleteMany: {},
        create: SEED_HOME_HEADER.valuePillars.map((pillar, idx) => ({
          number: pillar.number,
          title: pillar.title,
          description: pillar.description,
          sortOrder: idx + 1,
        })),
      },
      actions: {
        deleteMany: {},
        create: SEED_HOME_HEADER.actions.map((action, idx) => ({
          itemKey: action.itemKey,
          sectionId: action.sectionId,
          href: action.href,
          label: action.label,
          variant: action.variant,
          iconKey: action.iconKey,
          sortOrder: idx + 1,
        })),
      },
      highlights: {
        deleteMany: {},
        create: SEED_HOME_HEADER.highlights.map((highlight, idx) => ({
          itemKey: highlight.itemKey,
          title: highlight.title,
          description: highlight.description,
          iconKey: highlight.iconKey,
          accentKey: highlight.accentKey,
          sortOrder: idx + 1,
        })),
      },
    },
    create: {
      slug: SEED_HOME_HEADER.slug,
      platformBadge: SEED_HOME_HEADER.platformBadge,
      versionLabel: SEED_HOME_HEADER.versionLabel,
      statusLabel: SEED_HOME_HEADER.statusLabel,
      welcomeText: SEED_HOME_HEADER.welcomeText,
      brandName: SEED_HOME_HEADER.brandName,
      primaryHeading: SEED_HOME_HEADER.primaryHeading,
      shortDescription: SEED_HOME_HEADER.shortDescription,
      typewriterKicker: SEED_HOME_HEADER.typewriterKicker,
      heroMediaPublicId: SEED_HOME_HEADER.heroMediaPublicId,
      heroMediaVersion: SEED_HOME_HEADER.heroMediaVersion,
      heroMediaExtension: SEED_HOME_HEADER.heroMediaExtension,
      heroMediaAlt: SEED_HOME_HEADER.heroMediaAlt,
      bgMediaPublicId: SEED_HOME_HEADER.bgMediaPublicId,
      bgMediaVersion: SEED_HOME_HEADER.bgMediaVersion,
      bgMediaExtension: SEED_HOME_HEADER.bgMediaExtension,
      slogan: SEED_HOME_HEADER.slogan,
      aboutKicker: SEED_HOME_HEADER.aboutKicker,
      aboutHeading: SEED_HOME_HEADER.aboutHeading,
      valueHeading: SEED_HOME_HEADER.valueHeading,
      highlightsKicker: SEED_HOME_HEADER.highlightsKicker,
      highlightsHeading: SEED_HOME_HEADER.highlightsHeading,
      isPublished: true,
      items: {
        create: SEED_HOME_HEADER.items.map((item) => ({
          groupKey: item.groupKey,
          itemKey: item.itemKey ?? null,
          label: item.label ?? null,
          title: item.title ?? null,
          description: item.description ?? null,
          iconKey: item.iconKey ?? null,
          accentKey: item.accentKey ?? null,
          sortOrder: item.sortOrder,
        })),
      },
      valuePillars: {
        create: SEED_HOME_HEADER.valuePillars.map((pillar, idx) => ({
          number: pillar.number,
          title: pillar.title,
          description: pillar.description,
          sortOrder: idx + 1,
        })),
      },
      actions: {
        create: SEED_HOME_HEADER.actions.map((action, idx) => ({
          itemKey: action.itemKey,
          sectionId: action.sectionId,
          href: action.href,
          label: action.label,
          variant: action.variant,
          iconKey: action.iconKey,
          sortOrder: idx + 1,
        })),
      },
      highlights: {
        create: SEED_HOME_HEADER.highlights.map((highlight, idx) => ({
          itemKey: highlight.itemKey,
          title: highlight.title,
          description: highlight.description,
          iconKey: highlight.iconKey,
          accentKey: highlight.accentKey,
          sortOrder: idx + 1,
        })),
      },
    },
  })

  const [
    courseCount,
    moduleCount,
    lessonCount,
    questionCount,
    slideCount,
    slideCardCount,
    slidePointCount,
    homeHeaderCount,
    homeHeaderItemCount,
    homeHeaderPillarCount,
    homeHeaderActionCount,
    homeHeaderHighlightCount,
  ] = await Promise.all([
    prisma.course.count(),
    prisma.courseModule.count(),
    prisma.lesson.count(),
    prisma.practiceQuestion.count(),
    prisma.headerSlide.count(),
    prisma.headerSlideCard.count(),
    prisma.headerSlidePoint.count(),
    prisma.homeHeaderConfig.count(),
    prisma.homeHeaderItem.count(),
    prisma.homeHeaderValuePillar.count(),
    prisma.homeHeaderAction.count(),
    prisma.homeHeaderHighlight.count(),
  ])

  console.log(
    `EduNexus DB (${useTurso ? 'Turso libSQL' : 'Local SQLite'}) seeded: ${courseCount} courses, ${moduleCount} modules, ${lessonCount} lessons, ${questionCount} questions, ${slideCount} header slides (${slideCardCount} cards, ${slidePointCount} points), ${homeHeaderCount} home header (${homeHeaderItemCount} items, ${homeHeaderPillarCount} pillars, ${homeHeaderActionCount} actions, ${homeHeaderHighlightCount} highlights).`,
  )
}

main()
  .catch((error) => {
    console.error('Failed to seed EduNexus database:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
