import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"

// Edit mode: owns the draft text, so it resets every time editing opens
function RenameForm({ habit, onRename, onDone }) {
  const [draftName, setDraftName] = useState(habit.name)

  function handleSubmit(event) {
    event.preventDefault()
    if (onRename(habit.id, draftName)) onDone()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex min-w-0 flex-1 items-center gap-2"
      onKeyDown={(e) => e.key === "Escape" && onDone()}
    >
      <div className="min-w-0 flex-1">
        <Input type="text" aria-label={`New name for ${habit.name}`} value={draftName} onChange={(event) => setDraftName(event.target.value)} autoFocus />
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Button size="sm" type="submit">Save</Button>
        <Button size="sm" type="button" variant="outline" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  )
}

// View mode is the default; the component only decides which mode to show
function HabitItem({ habit, onToggle, onRemove, onRename }) {
  // editing habit name state
  const [isEditing, setIsEditing] = useState(false)

  return (
    <li className={`flex gap-3 items-center ${habit.completed ? "completed" : ""}`}>
      <Checkbox id={`habit-${habit.id}`} checked={habit.completed} onCheckedChange={() => onToggle(habit.id)} />

      {isEditing ? (
        <RenameForm habit={habit} onRename={onRename} onDone={() => setIsEditing(false)} />
      ) : (
        <>
          <label htmlFor={`habit-${habit.id}`} className="min-w-0 flex-1 text-left">
            <span>{habit.name}</span>
          </label>
          <div className="flex shrink-0 items-center gap-2">
            <Button size="sm" type="button" variant="outline" className="rounded-sm"
              aria-label={`Rename ${habit.name}`} onClick={() => setIsEditing(true)}>
              Rename
            </Button>
            <Button size="sm" type="button" variant="outline" className="rounded-sm"
              aria-label={`Remove ${habit.name}`} onClick={() => onRemove(habit.id)}>
              Remove
            </Button>
          </div>
        </>
      )}
    </li >
  )
}

export default HabitItem // keep this line at the bottom