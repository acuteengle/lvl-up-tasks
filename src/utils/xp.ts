import { XP_PER_LEVEL } from '../data/skills'
import type { SkillProgress } from '../types'

export function addXp(progress: SkillProgress, amount: number): SkillProgress {
  let { level, xp } = { ...progress }
  xp += amount
  while (xp >= XP_PER_LEVEL) {
    xp -= XP_PER_LEVEL
    level += 1
  }
  return { level, xp }
}

/** Random inclusive integer [min, max]. */
export function randomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1))
}
