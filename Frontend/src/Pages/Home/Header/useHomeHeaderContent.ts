import { useEffect, useState } from 'react'
import {
  DEFAULT_HOME_HEADER_CONTENT,
  getCachedHomeHeaderContent,
  loadHomeHeaderContent,
} from './headerContent'
import type { HomeHeaderContent } from './headerContent'

export type HomeHeaderContentSource = 'database' | 'fallback'

export interface HomeHeaderContentState {
  readonly content: HomeHeaderContent
  readonly source: HomeHeaderContentSource
}

function getInitialHeaderState(): HomeHeaderContentState {
  const cached = getCachedHomeHeaderContent()
  if (cached) {
    return { content: cached, source: 'database' }
  }
  return { content: DEFAULT_HOME_HEADER_CONTENT, source: 'fallback' }
}

/**
 * Hydrates the 4-part Home Header live from the Express + Turso/SQLite API (`GET /api/header`)
 * while rendering the zero-CLS fallback snapshot immediately on First Paint.
 */
export function useHomeHeaderContent(): HomeHeaderContentState {
  const [state, setState] = useState<HomeHeaderContentState>(getInitialHeaderState)

  useEffect(() => {
    if (state.source === 'database') return undefined

    let isCancelled = false

    void loadHomeHeaderContent().then((dbContent) => {
      if (isCancelled || !dbContent) return
      setState({ content: dbContent, source: 'database' })
    })

    return () => {
      isCancelled = true
    }
  }, [state.source])

  return state
}
