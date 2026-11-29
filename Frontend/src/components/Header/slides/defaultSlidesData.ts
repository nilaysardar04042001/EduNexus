import {
  EDUNEXUS_SLIDE1_IMAGE_PUBLIC_ID,
  EDUNEXUS_SLIDE1_IMAGE_VERSION,
  EDUNEXUS_SLIDE4_IMAGE_PUBLIC_ID,
  EDUNEXUS_SLIDE4_IMAGE_VERSION,
} from '../../../utils/cloudinary'
import type { HeaderSlideData } from './types'

/**
 * Instant zero-CLS fallback slide payloads matching the seeded DB records in `HeaderSlide`.
 * Hydrated cleanly by GET /api/slides whenever the backend database API is available.
 */
export const SLIDE_1_DEFAULT_DATA: HeaderSlideData = {
  id: 'slide-1',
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
  primaryCta: { label: 'Start Learning', href: '#learn', iconKey: 'arrow-right' },
  secondaryCta: { label: 'Explore Courses', href: '#courses', iconKey: 'compass' },
  media: {
    publicId: EDUNEXUS_SLIDE1_IMAGE_PUBLIC_ID,
    version: EDUNEXUS_SLIDE1_IMAGE_VERSION,
    extension: 'png',
    aspect: 'square',
    alt: 'EduNexus — Learn, Practice, Create, Excel emblem',
  },
  cards: [
    {
      id: 'learn',
      title: 'Learn & Explore',
      description: 'Access structured learning materials, tutorials, and technology concepts.',
      iconKey: 'book-open',
      accentKey: 'sky',
    },
    {
      id: 'practice',
      title: 'Practice & Improve',
      description:
        'Strengthen your knowledge through MCQs, quizzes, coding exercises, and practical challenges.',
      iconKey: 'code',
      accentKey: 'emerald',
    },
    {
      id: 'create',
      title: 'Create & Build',
      description:
        'Apply your knowledge by developing programming projects and experimenting with code.',
      iconKey: 'rocket',
      accentKey: 'amber',
    },
    {
      id: 'analyze',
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
}

export const SLIDE_2_DEFAULT_DATA: HeaderSlideData = {
  id: 'slide-2',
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
  primaryCta: { label: 'Explore All Courses', href: '#courses', iconKey: 'compass' },
  secondaryCta: { label: 'Start Learning', href: '#learn', iconKey: 'book-open' },
  media: null,
  cards: [
    {
      id: 'fundamentals',
      title: 'Computer Fundamentals',
      tag: 'Basics • Hardware • Software • OS',
      description:
        'Understand computer basics, hardware, software, operating systems, and digital concepts.',
      iconKey: 'desktop',
      accentKey: 'sky',
    },
    {
      id: 'programming',
      title: 'Programming & Development',
      tag: 'JavaScript • Python • C • C++',
      description:
        'Learn programming languages, coding fundamentals, logic building, and software development.',
      iconKey: 'code',
      accentKey: 'emerald',
    },
    {
      id: 'web',
      title: 'Web Development',
      tag: 'HTML • CSS • JavaScript',
      description:
        'Explore HTML, CSS, JavaScript, responsive design, and modern web technologies.',
      iconKey: 'globe',
      accentKey: 'teal',
    },
    {
      id: 'database',
      title: 'Database Management',
      tag: 'DBMS • SQL • Data Concepts',
      description: 'Understand databases, SQL, data organization, and database concepts.',
      iconKey: 'database',
      accentKey: 'amber',
    },
    {
      id: 'networks',
      title: 'Computer Networks',
      tag: 'Networking • Protocols • Security',
      description:
        'Learn networking fundamentals, network devices, communication, protocols, and internet technologies.',
      iconKey: 'network-wired',
      accentKey: 'orange',
    },
    {
      id: 'os',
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
}

export const SLIDE_3_DEFAULT_DATA: HeaderSlideData = {
  id: 'slide-3',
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
  primaryCta: { label: 'Start Practicing', href: '#practice', iconKey: 'bolt' },
  secondaryCta: { label: 'Take a Quiz', href: '#quiz', iconKey: 'stopwatch' },
  media: null,
  cards: [
    {
      id: 'mcq',
      title: 'MCQ Practice',
      tag: 'Topic-wise MCQs',
      description:
        'Test your understanding with topic-wise multiple-choice questions and subject-based exercises.',
      iconKey: 'list-check',
      accentKey: 'emerald',
    },
    {
      id: 'quiz',
      title: 'Quiz & Mock Tests',
      tag: 'Timed Simulations',
      description:
        'Challenge yourself with timed quizzes, mock examinations, and knowledge assessments.',
      iconKey: 'stopwatch',
      accentKey: 'amber',
    },
    {
      id: 'coding',
      title: 'Coding Practice',
      tag: 'Write & Run Code',
      description:
        'Write, execute, and experiment with code to improve your programming abilities.',
      iconKey: 'terminal',
      accentKey: 'sky',
    },
    {
      id: 'problem-solving',
      title: 'Problem Solving',
      tag: 'Logic & Analysis',
      description:
        'Develop logical thinking, analytical skills, and efficient problem-solving techniques.',
      iconKey: 'brain',
      accentKey: 'violet',
    },
    {
      id: 'exercises',
      title: 'Topic-wise Exercises',
      tag: 'Focused Concepts',
      description: 'Practice individual concepts with focused questions and exercises.',
      iconKey: 'book-open',
      accentKey: 'teal',
    },
    {
      id: 'analysis',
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
}

export const SLIDE_4_DEFAULT_DATA: HeaderSlideData = {
  id: 'slide-4',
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
  primaryCta: { label: 'Start Building', href: '#coding-playground', iconKey: 'rocket' },
  secondaryCta: { label: 'Explore Projects', href: '#project-workspace', iconKey: 'folder-open' },
  media: {
    publicId: EDUNEXUS_SLIDE4_IMAGE_PUBLIC_ID,
    version: EDUNEXUS_SLIDE4_IMAGE_VERSION,
    extension: 'jpg',
    aspect: 'wide',
    alt: 'Developer workstation with live code editor and holographic strategy, goal, and output workflow panels',
  },
  cards: [
    {
      id: 'playground',
      title: 'Coding Playground',
      tag: 'Write & Execute',
      description:
        'Write, execute, test, and experiment with programming code in an interactive coding environment.',
      iconKey: 'laptop-code',
      accentKey: 'sky',
    },
    {
      id: 'projects',
      title: 'Project Development',
      tag: 'Real-World Builds',
      description:
        'Create practical projects and apply your knowledge to real-world development challenges.',
      iconKey: 'rocket',
      accentKey: 'violet',
    },
    {
      id: 'challenges',
      title: 'Programming Challenges',
      tag: 'Logic & Algorithms',
      description:
        'Improve your coding logic, algorithmic thinking, and problem-solving abilities through programming tasks.',
      iconKey: 'puzzle-piece',
      accentKey: 'emerald',
    },
    {
      id: 'web',
      title: 'Web Development',
      tag: 'HTML • CSS • JS',
      description:
        'Build websites and interactive web applications using HTML, CSS, JavaScript, and modern web technologies.',
      iconKey: 'globe',
      accentKey: 'teal',
    },
    {
      id: 'workspace',
      title: 'Project Workspace',
      tag: 'Organized Files',
      description:
        'Organize your development work, manage project files, and keep your coding activities structured.',
      iconKey: 'folder-open',
      accentKey: 'amber',
    },
    {
      id: 'innovate',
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
}

export const SLIDE_5_DEFAULT_DATA: HeaderSlideData = {
  id: 'slide-5',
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
  primaryCta: { label: 'View Your Progress', href: '#progress', iconKey: 'chart-line' },
  secondaryCta: { label: 'Start Learning', href: '#learn', iconKey: 'book-open' },
  media: null,
  cards: [
    {
      id: 'analytics',
      title: 'Learning Analytics',
      tag: 'Activities & Progress',
      description:
        'View your learning activities, completed lessons, and overall learning progress.',
      iconKey: 'chart-column',
      accentKey: 'teal',
    },
    {
      id: 'performance',
      title: 'Performance Tracking',
      tag: 'Scores & Accuracy',
      description:
        'Monitor your quiz results, practice scores, accuracy, and performance over time.',
      iconKey: 'chart-line',
      accentKey: 'sky',
    },
    {
      id: 'goals',
      title: 'Learning Goals',
      tag: 'Targets & Objectives',
      description:
        'Set learning targets, track your achievements, and stay focused on your objectives.',
      iconKey: 'bullseye',
      accentKey: 'rose',
    },
    {
      id: 'achievements',
      title: 'Achievements & Milestones',
      tag: 'Milestones & Wins',
      description:
        'Celebrate completed courses, learning milestones, and personal accomplishments.',
      iconKey: 'trophy',
      accentKey: 'amber',
    },
    {
      id: 'strengths',
      title: 'Strengths & Improvements',
      tag: 'Strengths & Gaps',
      description: 'Identify your strong areas and discover topics that need more attention.',
      iconKey: 'brain',
      accentKey: 'violet',
    },
    {
      id: 'history',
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
}

export const DEFAULT_SLIDES_DATA_MAP: Readonly<Record<string, HeaderSlideData>> = {
  'slide-1': SLIDE_1_DEFAULT_DATA,
  'slide-2': SLIDE_2_DEFAULT_DATA,
  'slide-3': SLIDE_3_DEFAULT_DATA,
  'slide-4': SLIDE_4_DEFAULT_DATA,
  'slide-5': SLIDE_5_DEFAULT_DATA,
}
