/** XP required to advance from current level to the next (linear, flat per level). */
export const XP_PER_LEVEL = 100

export const SKILLS = [
  { id: 'str', name: 'Strength', color: '#ff6b6b' },
  { id: 'dex', name: 'Dexterity', color: '#74c0fc' },
  { id: 'int', name: 'Intelligence', color: '#b197fc' },
  { id: 'wis', name: 'Wisdom', color: '#8ce99a' },
  { id: 'vit', name: 'Vitality', color: '#ffd43b' },
  { id: 'lck', name: 'Luck', color: '#ff922b' },
] as const

export type SkillId = (typeof SKILLS)[number]['id']
