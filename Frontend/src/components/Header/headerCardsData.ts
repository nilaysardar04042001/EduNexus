import { faBookBookmark } from '@fortawesome/free-solid-svg-icons/faBookBookmark'
import { faChartLine } from '@fortawesome/free-solid-svg-icons/faChartLine'
import { faFolderOpen } from '@fortawesome/free-solid-svg-icons/faFolderOpen'
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons/faGraduationCap'
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode'
import { faListCheck } from '@fortawesome/free-solid-svg-icons/faListCheck'
import { faStopwatch } from '@fortawesome/free-solid-svg-icons/faStopwatch'
import { faUsers } from '@fortawesome/free-solid-svg-icons/faUsers'
import type { FaIconDefinition } from '../common'

export type HeaderCardIconDef = FaIconDefinition

export type HeaderSectionTheme = 'learning' | 'practice' | 'development' | 'tracking'

export type HeaderCardColorMix =
  | 'sky-mint'
  | 'periwinkle-ice'
  | 'mint-lemon'
  | 'peach-butter'
  | 'lavender-sky'
  | 'rose-lilac'
  | 'aqua-seafoam'
  | 'coral-apricot'

export interface HeaderCardItem {
  readonly id: string
  readonly title: string
  readonly tag: string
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
        tag: 'Courses • Roadmaps • Tutorials',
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
        tag: 'Notes • Guides • Quick Revision',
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
        tag: 'MCQs • Logic • Coding Drills',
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
        tag: 'Mock Tests • Timed Quizzes',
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
        tag: 'Write • Run • Debug Code',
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
        tag: 'Files • Apps • Portfolio',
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
        tag: 'Scores • Milestones • Gaps',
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
        tag: 'Discussions • Tips • Showcases',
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
