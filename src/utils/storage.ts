import { SKILLS, type SkillId } from '../data/skills'
import type { SkillsState, Task } from '../types'

const STORAGE_KEY = 'lvl-up-tasks:v1'

export interface PersistedState {
  tasks: Task[]
  skills: SkillsState
}

function defaultSkills(): SkillsState {
  return Object.fromEntries(
    SKILLS.map((s) => [s.id, { level: 1, xp: 0 }])
  ) as SkillsState
}

export function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { tasks: [], skills: defaultSkills() }
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    const skills = defaultSkills()
    if (parsed.skills && typeof parsed.skills === 'object') {
      for (const s of SKILLS) {
        const p = parsed.skills[s.id]
        if (
          p &&
          typeof p.level === 'number' &&
          typeof p.xp === 'number' &&
          p.level >= 1 &&
          p.xp >= 0
        ) {
          skills[s.id] = {
            level: Math.floor(p.level),
            xp: Math.max(0, Math.floor(p.xp)),
          }
        }
      }
    }
    const tasks: Task[] = Array.isArray(parsed.tasks)
      ? parsed.tasks
          .filter(
            (t): t is Task =>
              t &&
              typeof t.id === 'string' &&
              typeof t.text === 'string' &&
              typeof t.completed === 'boolean'
          )
          .map((t) => ({
            id: t.id,
            text: t.text.slice(0, 500),
            completed: t.completed,
          }))
      : []
    return { tasks, skills }
  } catch {
    return { tasks: [], skills: defaultSkills() }
  }
}

export function saveState(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* ignore quota / private mode */
  }
}

export function skillIds(): SkillId[] {
  return SKILLS.map((s) => s.id)
}
