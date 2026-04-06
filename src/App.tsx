import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SKILLS, type SkillId } from './data/skills'
import type { SkillsState } from './types'
import { addXp, randomInt } from './utils/xp'
import { loadState, saveState, skillIds } from './utils/storage'
import { HeroSprite } from './components/HeroSprite'
import { SkillsPanel } from './components/SkillsPanel'
import { TaskList } from './components/TaskList'
import './App.css'

function newId(): string {
  return crypto.randomUUID()
}

export default function App() {
  const initial = useMemo(() => loadState(), [])
  const [tasks, setTasks] = useState(() => initial.tasks)
  const [skills, setSkills] = useState<SkillsState>(() => initial.skills)
  const [draft, setDraft] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [toastTick, setToastTick] = useState(0)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [newTaskIds, setNewTaskIds] = useState<Set<string>>(() => new Set())
  const [completingTaskId, setCompletingTaskId] = useState<string | null>(null)
  const [removingTaskIds, setRemovingTaskIds] = useState<Set<string>>(
    () => new Set()
  )
  const [xpPulseSkillId, setXpPulseSkillId] = useState<SkillId | null>(null)
  const [levelUpSkillId, setLevelUpSkillId] = useState<SkillId | null>(null)
  const [heroXpPulse, setHeroXpPulse] = useState(0)
  const [addBtnPop, setAddBtnPop] = useState(false)

  useEffect(() => {
    saveState({ tasks, skills })
  }, [tasks, skills])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    setToastTick((n) => n + 1)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => {
      setToast(null)
      toastTimer.current = null
    }, 3200)
  }, [])

  const addTask = () => {
    const text = draft.trim()
    if (!text) return
    const id = newId()
    setTasks((prev) => [...prev, { id, text, completed: false }])
    setDraft('')
    setNewTaskIds((prev) => new Set(prev).add(id))
    setAddBtnPop(true)
    window.setTimeout(() => setAddBtnPop(false), 320)
    window.setTimeout(() => {
      setNewTaskIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }, 550)
  }

  const toggleTask = (id: string, completed: boolean) => {
    const task = tasks.find((x) => x.id === id)
    const grantXp = Boolean(task && !task.completed && completed)

    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed } : t))
    )

    if (!grantXp) return

    const ids = skillIds()
    const sid = ids[randomInt(0, ids.length - 1)] as SkillId
    const gain = randomInt(8, 35)
    const skillMeta = SKILLS.find((s) => s.id === sid)!
    const before = skills[sid]
    const next = addXp(before, gain)
    const leveled = next.level > before.level

    setSkills((prev) => ({ ...prev, [sid]: next }))

    setCompletingTaskId(id)
    window.setTimeout(() => setCompletingTaskId(null), 700)

    setXpPulseSkillId(sid)
    window.setTimeout(() => setXpPulseSkillId(null), 650)
    if (leveled) {
      setLevelUpSkillId(sid)
      window.setTimeout(() => setLevelUpSkillId(null), 900)
    }

    setHeroXpPulse((n) => n + 1)

    showToast(
      leveled
        ? `${skillMeta.name} +${gain} XP — Level Up! Now Lv. ${next.level}`
        : `${skillMeta.name} +${gain} XP`
    )
  }

  const deleteTask = (id: string) => {
    if (removingTaskIds.has(id)) return
    setRemovingTaskIds((prev) => new Set(prev).add(id))
    window.setTimeout(() => {
      setTasks((prev) => prev.filter((t) => t.id !== id))
      setRemovingTaskIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
      setEditingId((e) => (e === id ? null : e))
    }, 380)
  }

  const saveEdit = (id: string, text: string) => {
    const t = text.trim()
    if (!t) {
      deleteTask(id)
      setEditingId(null)
      return
    }
    setTasks((prev) =>
      prev.map((x) => (x.id === id ? { ...x, text: t.slice(0, 500) } : x))
    )
    setEditingId(null)
  }

  return (
    <div className="app app-enter">
      <header className="app-header header-enter">
        <h1 className="game-title">Quest Log</h1>
        <p className="game-sub">Complete tasks. Power up your hero.</p>
      </header>

      {toast && (
        <div
          key={toastTick}
          className="xp-toast"
          role="status"
        >
          {toast}
        </div>
      )}

      <div className="app-grid">
        <aside className="column hero-column panel-enter">
          <div className="jrpg-panel portrait-panel">
            <div className="panel-title">
              <span className="panel-title-deco" aria-hidden>
                ◆
              </span>
              Hero
              <span className="panel-title-deco" aria-hidden>
                ◆
              </span>
            </div>
            <HeroSprite xpPulse={heroXpPulse} />
            <p className="portrait-flavor">Adventurer</p>
          </div>
          <SkillsPanel
            skills={skills}
            xpPulseSkillId={xpPulseSkillId}
            levelUpSkillId={levelUpSkillId}
          />
        </aside>

        <main className="column quest-column panel-enter panel-enter-2">
          <div className="jrpg-panel quest-panel">
            <div className="panel-title">
              <span className="panel-title-deco" aria-hidden>
                ◆
              </span>
              Active Quests
              <span className="panel-title-deco" aria-hidden>
                ◆
              </span>
            </div>

            <form
              className="task-form"
              onSubmit={(e) => {
                e.preventDefault()
                addTask()
              }}
            >
              <input
                className="task-input"
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="New quest…"
                maxLength={500}
                aria-label="New quest description"
              />
              <button
                type="submit"
                className={`jrpg-btn primary${addBtnPop ? ' btn-pop' : ''}`}
              >
                +
              </button>
            </form>

            <TaskList
              tasks={tasks}
              editingId={editingId}
              newTaskIds={newTaskIds}
              completingTaskId={completingTaskId}
              removingTaskIds={removingTaskIds}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onStartEdit={setEditingId}
              onSaveEdit={saveEdit}
              onCancelEdit={() => setEditingId(null)}
            />
          </div>
        </main>
      </div>
    </div>
  )
}
