import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight'
import { faBolt } from '@fortawesome/free-solid-svg-icons/faBolt'
import { faBookOpen } from '@fortawesome/free-solid-svg-icons/faBookOpen'
import { faBrain } from '@fortawesome/free-solid-svg-icons/faBrain'
import { faBullseye } from '@fortawesome/free-solid-svg-icons/faBullseye'
import { faCalendarDays } from '@fortawesome/free-solid-svg-icons/faCalendarDays'
import { faChartColumn } from '@fortawesome/free-solid-svg-icons/faChartColumn'
import { faChartLine } from '@fortawesome/free-solid-svg-icons/faChartLine'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons/faCircleCheck'
import { faCode } from '@fortawesome/free-solid-svg-icons/faCode'
import { faCompass } from '@fortawesome/free-solid-svg-icons/faCompass'
import { faDatabase } from '@fortawesome/free-solid-svg-icons/faDatabase'
import { faDesktop } from '@fortawesome/free-solid-svg-icons/faDesktop'
import { faFlask } from '@fortawesome/free-solid-svg-icons/faFlask'
import { faFolderOpen } from '@fortawesome/free-solid-svg-icons/faFolderOpen'
import { faGears } from '@fortawesome/free-solid-svg-icons/faGears'
import { faGlobe } from '@fortawesome/free-solid-svg-icons/faGlobe'
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode'
import { faListCheck } from '@fortawesome/free-solid-svg-icons/faListCheck'
import { faNetworkWired } from '@fortawesome/free-solid-svg-icons/faNetworkWired'
import { faPuzzlePiece } from '@fortawesome/free-solid-svg-icons/faPuzzlePiece'
import { faRocket } from '@fortawesome/free-solid-svg-icons/faRocket'
import { faStopwatch } from '@fortawesome/free-solid-svg-icons/faStopwatch'
import { faTerminal } from '@fortawesome/free-solid-svg-icons/faTerminal'
import { faTrophy } from '@fortawesome/free-solid-svg-icons/faTrophy'
import { memo } from 'react'

type FaIconDef = typeof faBookOpen

const SLIDE_ICON_MAP: Readonly<Record<string, FaIconDef>> = {
  'arrow-right': faArrowRight,
  bolt: faBolt,
  'book-open': faBookOpen,
  brain: faBrain,
  bullseye: faBullseye,
  'calendar-days': faCalendarDays,
  'chart-column': faChartColumn,
  'chart-line': faChartLine,
  'circle-check': faCircleCheck,
  code: faCode,
  compass: faCompass,
  database: faDatabase,
  desktop: faDesktop,
  flask: faFlask,
  'folder-open': faFolderOpen,
  gears: faGears,
  globe: faGlobe,
  'laptop-code': faLaptopCode,
  'list-check': faListCheck,
  'network-wired': faNetworkWired,
  'puzzle-piece': faPuzzlePiece,
  rocket: faRocket,
  stopwatch: faStopwatch,
  terminal: faTerminal,
  trophy: faTrophy,
}

export interface SlideIconProps {
  iconKey: string
  className?: string
}

/**
 * Direct-SVG FontAwesome icon renderer shared across all Header slides
 * (zero @fortawesome/fontawesome-svg-core runtime overhead).
 */
export const SlideIcon = memo(function SlideIcon({
  iconKey,
  className = 'edunexus-slide-svg',
}: SlideIconProps) {
  const icon = SLIDE_ICON_MAP[iconKey] ?? faBookOpen
  const [width, height, , , svgPathData] = icon.icon

  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false" className={className}>
      {Array.isArray(svgPathData) ? (
        svgPathData.map((d) => <path key={d} fill="currentColor" d={d} />)
      ) : (
        <path fill="currentColor" d={svgPathData} />
      )}
    </svg>
  )
})
