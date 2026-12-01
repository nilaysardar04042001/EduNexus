import { memo } from 'react'
import { DEFAULT_HOME_HEADER_CONTENT } from './headerContent'
import type { HomeHeaderLabelValue } from './headerContent'

export interface HeaderPowerStripProps {
  items?: readonly HomeHeaderLabelValue[]
}

/**
 * Database-backed compact full-width Mission, Vision, Core Values, Audience, and
 * Technology Focus strip anchored cleanly at the base of the 4-part Home Header.
 */
export const HeaderPowerStrip = memo(function HeaderPowerStrip({
  items = DEFAULT_HOME_HEADER_CONTENT.powerStrip,
}: HeaderPowerStripProps) {
  return (
    <div className="edunexus-power-strip-wrap">
      <dl className="edunexus-power-strip">
        {items.map((item) => (
          <div key={item.label} className="edunexus-power-item">
            <dt className="edunexus-power-label">{item.label}</dt>
            <dd className="edunexus-power-value">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
})

export default HeaderPowerStrip
