import { faBookBookmark } from '@fortawesome/free-solid-svg-icons/faBookBookmark'
import { faChartLine } from '@fortawesome/free-solid-svg-icons/faChartLine'
import { faFolderOpen } from '@fortawesome/free-solid-svg-icons/faFolderOpen'
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons/faGraduationCap'
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode'
import { faListCheck } from '@fortawesome/free-solid-svg-icons/faListCheck'
import { faStopwatch } from '@fortawesome/free-solid-svg-icons/faStopwatch'
import { faUsers } from '@fortawesome/free-solid-svg-icons/faUsers'
import type { CardColorMix, FaIconDefinition } from '../common'

export type HeaderCardIconDef = FaIconDefinition

export type HeaderSectionTheme = 'learning' | 'practice' | 'development' | 'tracking'

export type HeaderCardColorMix = CardColorMix

export interface HeaderCardItem {
  readonly id: string
  readonly title: string
  readonly subheader: string
  readonly badge: string
  readonly tag: string
  readonly chips: readonly string[]
  readonly description: string
  readonly actionLabel: string
  readonly href: string
  readonly icon: HeaderCardIconDef
  readonly colorMix: HeaderCardColorMix
}

export interface HeaderCardSection {
  readonly id: HeaderSectionTheme
  readonly anchorId: 'courses' | 'practice' | 'projects' | 'about'
  readonly order: string
  readonly title: string
  readonly subtitle: string
  readonly cards: readonly HeaderCardItem[]
}

export const DEFAULT_HEADER_CARD_SECTIONS: readonly HeaderCardSection[] = [
  {
    id: 'learning',
    anchorId: 'courses',
    order: '01',
    title: 'Learning',
    subtitle: 'Structured Courses & Reference Materials',
    cards: [
      {
        id: 'learning-hub',
        title: 'Learning Hub',
        subheader: 'Structured Learning Paths',
        badge: '6 CS Tracks',
        tag: 'Courses • Roadmaps • Tutorials',
        chips: ['Courses', 'Roadmaps', 'Tutorials'],
        description:
          'Explore subject-wise Computer Science and programming courses with clear, step-by-step explanations.',
        actionLabel: 'Open Learning Hub',
        href: '#learning-hub',
        icon: faGraduationCap,
        colorMix: 'sky-mint',
      },
      {
        id: 'digital-library',
        title: 'Digital Library',
        subheader: 'Curated Study References',
        badge: 'Quick Notes',
        tag: 'Notes • Guides • Quick Revision',
        chips: ['Notes', 'Guides', 'Quick Revision'],
        description:
          'Access organized study notes, concept cheat sheets, and topic references anytime you need them.',
        actionLabel: 'Browse Library',
        href: '#digital-library',
        icon: faBookBookmark,
        colorMix: 'periwinkle-ice',
      },
    ],
  },
  {
    id: 'practice',
    anchorId: 'practice',
    order: '02',
    title: 'Practice',
    subtitle: 'Skill Drills & Exam Readiness',
    cards: [
      {
        id: 'practice-zone',
        title: 'Practice Zone',
        subheader: 'Hands-On Problem Drills',
        badge: 'Topic MCQs',
        tag: 'MCQs • Logic • Coding Drills',
        chips: ['MCQs', 'Logic', 'Coding Drills'],
        description:
          'Strengthen core concepts through interactive questions, topic-wise exercises, and problem sets.',
        actionLabel: 'Enter Practice Zone',
        href: '#practice-zone',
        icon: faListCheck,
        colorMix: 'mint-lemon',
      },
      {
        id: 'exam-preparation',
        title: 'Exam Preparation',
        subheader: 'Speed & Accuracy Tests',
        badge: 'Timed Mocks',
        tag: 'Mock Tests • Timed Quizzes',
        chips: ['Mock Tests', 'Timed Quizzes', 'Scores'],
        description:
          'Test your speed and accuracy with timed quizzes, mock examinations, and knowledge assessments.',
        actionLabel: 'Start Exam Prep',
        href: '#exam-preparation',
        icon: faStopwatch,
        colorMix: 'peach-butter',
      },
    ],
  },
  {
    id: 'development',
    anchorId: 'projects',
    order: '03',
    title: 'Development',
    subtitle: 'Interactive Coding & Real-World Builds',
    cards: [
      {
        id: 'coding-playground',
        title: 'Coding Playground',
        subheader: 'Multi-Language Sandbox',
        badge: 'Live Editor',
        tag: 'Write • Run • Debug Code',
        chips: ['Write', 'Run', 'Debug Code'],
        description:
          'Write, execute, and experiment with code directly in an interactive multi-language coding space.',
        actionLabel: 'Launch Playground',
        href: '#coding-playground',
        icon: faLaptopCode,
        colorMix: 'lavender-sky',
      },
      {
        id: 'project-workspace',
        title: 'Project Workspace',
        subheader: 'Structured App Delivery',
        badge: 'Real Builds',
        tag: 'Files • Apps • Portfolio',
        chips: ['Files', 'Apps', 'Portfolio'],
        description:
          'Organize development files, build practical software projects, and turn ideas into real applications.',
        actionLabel: 'Open Workspace',
        href: '#project-workspace',
        icon: faFolderOpen,
        colorMix: 'rose-lilac',
      },
    ],
  },
  {
    id: 'tracking',
    anchorId: 'about',
    order: '04',
    title: 'Tracking & Community',
    subtitle: 'Growth Insights & Developer Exchange',
    cards: [
      {
        id: 'performance-analytics',
        title: 'Performance Analytics',
        subheader: 'Actionable Growth Insights',
        badge: 'Live Stats',
        tag: 'Scores • Milestones • Gaps',
        chips: ['Scores', 'Milestones', 'Gaps'],
        description:
          'Track completed lessons, review quiz accuracy, spot weak areas, and celebrate learning milestones.',
        actionLabel: 'View Analytics',
        href: '#performance-analytics',
        icon: faChartLine,
        colorMix: 'aqua-seafoam',
      },
      {
        id: 'developer-corner',
        title: 'Developer Corner',
        subheader: 'Community & Showcases',
        badge: 'Peer Hub',
        tag: 'Discussions • Tips • Showcases',
        chips: ['Discussions', 'Tips', 'Showcases'],
        description:
          'Share code approaches, explore developer guides, showcase projects, and learn alongside peers.',
        actionLabel: 'Visit Dev Corner',
        href: '#developer-corner',
        icon: faUsers,
        colorMix: 'coral-apricot',
      },
    ],
  },
] as const
