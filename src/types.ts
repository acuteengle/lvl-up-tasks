import type { SkillId } from './data/skills'

export interface Task {
  id: string
  text: string
  completed: boolean
}

export interface SkillProgress {
  level: number
  xp: number
}

export type SkillsState = Record<SkillId, SkillProgress>
