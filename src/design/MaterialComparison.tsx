import { ChartNoAxesCombined, LayoutDashboard, Trophy } from 'lucide-react'
import { Card } from './components'
import { SceneBackdrop } from './SceneBackdrop'
import { defaults } from './preferences'
import { de } from './strings'
import './material-preview.css'

const themes = ['light', 'dark'] as const
const intensities = ['subtle', 'standard', 'strong'] as const

export function MaterialComparison() {
  return <div className="vp-material-comparison">
    {themes.map(theme => (
      <section key={theme} aria-labelledby={`vp-material-${theme}`}>
        <h2 id={`vp-material-${theme}`}>{de.themes[theme]}</h2>
        <div className="vp-material-grid">
          {intensities.map(glass => (
            <article key={glass} className="vp-material-sample" data-theme={theme} data-glass={glass}>
              <h3>{de.glasses[glass]}</h3>
              <div className="vp-material-stage vp-has-scene">
                <SceneBackdrop scene={defaults.scene} blur={defaults.backgroundBlur} dim={defaults.backgroundDim} />
                <Card title="Teamperformance">
                  <strong className="vp-material-value">72 <small>%</small></strong>
                </Card>
                <div className="vp-rail vp-material-dock" aria-hidden="true">
                  <div className="vp-material-icons">
                    <span className="vp-lens"><LayoutDashboard /></span>
                    <Trophy />
                    <ChartNoAxesCombined />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    ))}
  </div>
}
