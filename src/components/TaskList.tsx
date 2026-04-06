import type { Task } from '../types'

interface TaskListProps {
  tasks: Task[]
  editingId: string | null
  newTaskIds: Set<string>
  completingTaskId: string | null
  removingTaskIds: Set<string>
  onToggle: (id: string, completed: boolean) => void
  onDelete: (id: string) => void
  onStartEdit: (id: string) => void
  onSaveEdit: (id: string, text: string) => void
  onCancelEdit: () => void
}

export function TaskList({
  tasks,
  editingId,
  newTaskIds,
  completingTaskId,
  removingTaskIds,
  onToggle,
  onDelete,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="task-empty task-empty-enter">
        No quests yet. Add one to begin your journey.
      </p>
    )
  }

  return (
    <ul className="task-list" role="list">
      {tasks.map((t) => {
        const rowClass = [
          'task-row',
          t.completed ? 'done' : '',
          newTaskIds.has(t.id) ? 'task-row-new' : '',
          completingTaskId === t.id ? 'task-row-complete' : '',
          removingTaskIds.has(t.id) ? 'task-row-removing' : '',
        ]
          .filter(Boolean)
          .join(' ')
        return (
        <li key={t.id} className={rowClass}>
          <label className="task-check-label">
            <input
              type="checkbox"
              checked={t.completed}
              onChange={(e) => onToggle(t.id, e.target.checked)}
              aria-label={t.completed ? 'Mark incomplete' : 'Complete quest'}
            />
            {editingId === t.id ? (
              <TaskEditField
                initialText={t.text}
                onSave={(text) => onSaveEdit(t.id, text)}
                onCancel={onCancelEdit}
              />
            ) : (
              <span className="task-text">{t.text}</span>
            )}
          </label>
          {editingId !== t.id && (
            <div className="task-actions">
              <button
                type="button"
                className="jrpg-btn small"
                onClick={() => onStartEdit(t.id)}
              >
                Edit
              </button>
              <button
                type="button"
                className="jrpg-btn small danger"
                onClick={() => onDelete(t.id)}
              >
                Delete
              </button>
            </div>
          )}
        </li>
        )
      })}
    </ul>
  )
}

function TaskEditField({
  initialText,
  onSave,
  onCancel,
}: {
  initialText: string
  onSave: (text: string) => void
  onCancel: () => void
}) {
  return (
    <input
      className="task-edit-input task-edit-enter"
      type="text"
      defaultValue={initialText}
      autoFocus
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault()
          onSave((e.target as HTMLInputElement).value)
        }
        if (e.key === 'Escape') onCancel()
      }}
      onBlur={(e) => onSave(e.target.value)}
      aria-label="Edit quest text"
    />
  )
}
