import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons/faCircleCheck'
import { faListCheck } from '@fortawesome/free-solid-svg-icons/faListCheck'
import { faRotateRight } from '@fortawesome/free-solid-svg-icons/faRotateRight'
import { faStopwatch } from '@fortawesome/free-solid-svg-icons/faStopwatch'
import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import type { MouseEvent } from 'react'
import {
  Button,
  Card,
  CardActions,
  CardChips,
  CardContent,
  CardHeader,
  CardMedia,
  SvgIcon,
} from '../components/common'
import type { CardColorMix } from '../components/common'
import { FALLBACK_PRACTICE_QUESTIONS } from '../utils/catalogApi'
import { scrollToElementById, scrollToTop } from '../utils/common'
import './pages.css'

export interface PracticePageProps {
  targetHash?: string
  onNavigateUrl: (href: string) => void
}

type DifficultyFilter = 'all' | 'easy' | 'medium' | 'hard'

const DIFFICULTY_FILTERS: readonly { readonly id: DifficultyFilter; readonly label: string }[] = [
  { id: 'all', label: 'All Levels' },
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
] as const

const MOCK_EXAMS = [
  {
    id: 'mock-cs-core',
    title: 'Core CS Foundations Mock',
    subheader: 'Timed Assessment · 20 Minutes',
    badge: '25 MCQs',
    description: 'Covers Computer Fundamentals, Operating Systems, and Networking protocols under exam pacing.',
    chips: ['Hardware', 'OS', 'TCP/IP'],
    mix: 'mint-lemon' as CardColorMix,
    href: '/courses/fundamentals-of-computer',
  },
  {
    id: 'mock-web-dsa',
    title: 'Full-Stack Web & DSA Sprint',
    subheader: 'Timed Assessment · 30 Minutes',
    badge: '30 MCQs',
    description: 'Tests HTML/CSS architecture, REST semantics, Python complexity, and SQL indexing.',
    chips: ['Web Dev', 'Big-O', 'SQL'],
    mix: 'peach-butter' as CardColorMix,
    href: '/courses/python-problem-solving',
  },
] as const

export const PracticePage = memo(function PracticePage({
  targetHash = '',
  onNavigateUrl,
}: PracticePageProps) {
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [answeredCount, setAnsweredCount] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [earnedXp, setEarnedXp] = useState(0)

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (targetHash && scrollToElementById(targetHash)) return
      scrollToTop()
    })
    return () => cancelAnimationFrame(rafId)
  }, [targetHash])

  const filteredQuestions = useMemo(() => {
    if (difficulty === 'all') return FALLBACK_PRACTICE_QUESTIONS
    return FALLBACK_PRACTICE_QUESTIONS.filter((q) => q.difficulty === difficulty)
  }, [difficulty])

  const safeIndex =
    filteredQuestions.length > 0 ? Math.min(questionIndex, filteredQuestions.length - 1) : 0
  const currentQuestion = filteredQuestions[safeIndex]

  const handleDifficultyChange = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const next = event.currentTarget.dataset.difficulty as DifficultyFilter | undefined
    if (!next) return
    setDifficulty(next)
    setQuestionIndex(0)
    setSelectedOption(null)
  }, [])

  const handleSelectOption = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      if (selectedOption !== null || !currentQuestion) return
      const idx = Number(event.currentTarget.dataset.optionIndex)
      if (!Number.isInteger(idx)) return

      setSelectedOption(idx)
      setAnsweredCount((prev) => prev + 1)
      if (idx === currentQuestion.answerIndex) {
        setCorrectCount((prev) => prev + 1)
        setEarnedXp((prev) => prev + currentQuestion.xpReward)
      }
    },
    [currentQuestion, selectedOption],
  )

  const handleNextQuestion = useCallback(() => {
    if (filteredQuestions.length === 0) return
    setQuestionIndex((prev) => (prev + 1) % filteredQuestions.length)
    setSelectedOption(null)
  }, [filteredQuestions.length])

  const handleResetSession = useCallback(() => {
    setQuestionIndex(0)
    setSelectedOption(null)
    setAnsweredCount(0)
    setCorrectCount(0)
    setEarnedXp(0)
  }, [])

  const handleReturnHome = useCallback(() => {
    onNavigateUrl('/')
  }, [onNavigateUrl])

  const accuracyPercent =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0

  return (
    <div className="edunexus-page-shell" data-page-theme="practice">
      <section className="edunexus-page-hero" aria-labelledby="practice-page-title">
        <div className="edunexus-page-hero-top">
          <span className="edunexus-page-eyebrow">02 PRACTICE & ASSESSMENT</span>
          <Button variant="outlined" size="small" startIcon={faArrowLeft} onClick={handleReturnHome}>
            Back to Home
          </Button>
        </div>

        <h1 id="practice-page-title" className="edunexus-page-title">
          Practice Zone & Exam Preparation
        </h1>
        <p className="edunexus-page-desc">
          Test your understanding with interactive Computer Science MCQs, instant concept
          explanations, live accuracy tracking, and timed mock tracks.
        </p>
      </section>

      <section id="practice-zone" className="edunexus-subpage-section" aria-labelledby="mcq-heading">
        <div className="edunexus-page-toolbar">
          <h2 id="mcq-heading" className="edunexus-subpage-heading">
            Interactive MCQ Drill
          </h2>
          <div
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- segmented difficulty selector in practice toolbar
            role="group"
            className="edunexus-filter-group"
            aria-label="Filter difficulty"
          >
            {DIFFICULTY_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                data-difficulty={item.id}
                aria-pressed={difficulty === item.id}
                onClick={handleDifficultyChange}
                className="edunexus-filter-chip"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="edunexus-stats-grid">
          <div className="edunexus-stat-tile">
            <span className="edunexus-stat-value">
              {safeIndex + 1}/{filteredQuestions.length}
            </span>
            <span className="edunexus-stat-label">Active Question</span>
          </div>
          <div className="edunexus-stat-tile">
            <span className="edunexus-stat-value">{correctCount}</span>
            <span className="edunexus-stat-label">Correct Answers</span>
          </div>
          <div className="edunexus-stat-tile">
            <span className="edunexus-stat-value">{accuracyPercent}%</span>
            <span className="edunexus-stat-label">Session Accuracy</span>
          </div>
          <div className="edunexus-stat-tile">
            <span className="edunexus-stat-value">+{earnedXp} XP</span>
            <span className="edunexus-stat-label">XP Earned</span>
          </div>
        </div>

        {currentQuestion ? (
          <div className="edunexus-quiz-panel">
            <div className="edunexus-page-hero-top">
              <span className="edunexus-page-eyebrow">
                {currentQuestion.courseTitle ?? 'Computer Science'} •{' '}
                {currentQuestion.difficulty.toUpperCase()} • +{currentQuestion.xpReward} XP
              </span>
              <Button variant="text" size="small" startIcon={faRotateRight} onClick={handleResetSession}>
                Reset Score
              </Button>
            </div>

            <p className="edunexus-quiz-prompt">{currentQuestion.prompt}</p>

            <div className="edunexus-quiz-options">
              {currentQuestion.options.map((option, idx) => {
                let state: 'idle' | 'correct' | 'wrong' = 'idle'
                if (selectedOption !== null) {
                  if (idx === currentQuestion.answerIndex) {
                    state = 'correct'
                  } else if (idx === selectedOption) {
                    state = 'wrong'
                  }
                }
                return (
                  <button
                    key={option}
                    type="button"
                    data-option-index={idx}
                    data-state={state}
                    disabled={selectedOption !== null}
                    onClick={handleSelectOption}
                    className="edunexus-quiz-option"
                  >
                    {state === 'correct' ? (
                      <SvgIcon icon={faCircleCheck} className="edunexus-mui-btn-icon" />
                    ) : (
                      <SvgIcon icon={faListCheck} className="edunexus-mui-btn-icon" />
                    )}
                    <span>{option}</span>
                  </button>
                )
              })}
            </div>

            {selectedOption === null ? null : (
              <>
                <p className="edunexus-quiz-feedback">
                  <strong>
                    {selectedOption === currentQuestion.answerIndex ? 'Correct! ' : 'Review: '}
                  </strong>
                  {currentQuestion.explanation}
                </p>
                <div className="edunexus-inline-actions">
                  <Button
                    variant="contained"
                    size="small"
                    endIcon={faArrowRight}
                    onClick={handleNextQuestion}
                  >
                    Next Question
                  </Button>
                </div>
              </>
            )}
          </div>
        ) : null}
      </section>

      <section
        id="exam-preparation"
        className="edunexus-subpage-section"
        aria-labelledby="exam-heading"
      >
        <div className="edunexus-subpage-head">
          <h2 id="exam-heading" className="edunexus-subpage-heading">
            Exam Preparation & Timed Mocks
          </h2>
          <p className="edunexus-subpage-sub">Structured full-length practice sets</p>
        </div>

        <div className="edunexus-page-grid">
          {MOCK_EXAMS.map((exam, idx) => (
            <Card key={exam.id} colorMix={exam.mix} staggerIndex={idx}>
              <CardMedia icon={faStopwatch} iconClassName="edunexus-hub-svg" badge={exam.badge} />
              <CardHeader title={exam.title} subheader={exam.subheader} href={exam.href} />
              <CardContent>
                <p className="edunexus-mui-card-desc">{exam.description}</p>
                <CardChips items={exam.chips} />
              </CardContent>
              <CardActions>
                <Button as="span" variant="contained" size="small" fullWidth endIcon={faArrowRight}>
                  Review Related Course
                </Button>
              </CardActions>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
})

export default PracticePage
