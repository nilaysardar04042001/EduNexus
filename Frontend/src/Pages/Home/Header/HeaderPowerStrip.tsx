import { memo } from 'react'

const POWER_ITEMS = [
  {
    label: 'Mission',
    value: 'Empowering learners through knowledge and technology',
  },
  {
    label: 'Vision',
    value: 'Making learning practical, accessible and innovative',
  },
  {
    label: 'Core Values',
    value: 'Knowledge • Creativity • Innovation • Excellence',
  },
  {
    label: 'Audience',
    value: 'Students • Educators • Developers',
  },
  {
    label: 'Technology Focus',
    value: 'Computer Science • Programming • Digital Skills',
  },
] as const

/**
 * Compact full-width Mission, Vision, Core Values, Audience, and Technology Focus strip
 * anchored cleanly at the base of the 4-part Home Header without overcrowding any quadrant.
 */
export const HeaderPowerStrip = memo(function HeaderPowerStrip() {
  return (
    <div className="edunexus-power-strip-wrap">
      <dl className="edunexus-power-strip">
        {POWER_ITEMS.map((item) => (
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
