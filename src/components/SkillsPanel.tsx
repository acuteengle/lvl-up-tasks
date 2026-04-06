import { SKILLS, XP_PER_LEVEL, type SkillId } from '../data/skills'
import type { SkillsState } from '../types'

interface SkillsPanelProps {
  skills: SkillsState
  xpPulseSkillId: SkillId | null
  levelUpSkillId: SkillId | null
}

export function SkillsPanel({
  skills,
  xpPulseSkillId,
  levelUpSkillId,
}: SkillsPanelProps) {
  return (
    <div className="jrpg-panel skills-panel">
      <div className="panel-title">
        <span className="panel-title-deco" aria-hidden>
          ◆
        </span>
        Status
        <span className="panel-title-deco" aria-hidden>
          ◆
        </span>
      </div>
      <ul className="skill-list" role="list">
        {SKILLS.map((s) => {
          const p = skills[s.id]
          const pct = Math.min(100, (p.xp / XP_PER_LEVEL) * 100)
          const pulse = xpPulseSkillId === s.id
          const levelUp = levelUpSkillId === s.id
          return (
            <li
              key={s.id}
              className={`skill-row${pulse ? ' skill-row-xp-pulse' : ''}${levelUp ? ' skill-row-level-up' : ''}`}
            >
              <div className="skill-row-head">
                <span className="skill-name" style={{ color: s.color }}>
                  {s.name}
                </span>
                <span className="skill-level">
                  Lv.{' '}
                  <strong className={levelUp ? 'level-ding' : undefined}>
                    {p.level}
                  </strong>
                </span>
              </div>
              <div
                className="xp-bar-outer"
                role="progressbar"
                aria-valuenow={p.xp}
                aria-valuemin={0}
                aria-valuemax={XP_PER_LEVEL}
                aria-label={`${s.name} experience toward next level`}
              >
                <div
                  className={`xp-bar-inner${pulse ? ' xp-bar-inner-pulse' : ''}`}
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(180deg, ${s.color} 0%, ${s.color}aa 100%)`,
                    boxShadow: `0 0 10px ${s.color}55`,
                  }}
                />
              </div>
              <div className="skill-xp-text">
                {p.xp} / {XP_PER_LEVEL} XP
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
