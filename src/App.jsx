import { useState } from 'react'
import './App.css'
import HabitItem from './HabitItem'
import AddHabitForm from './AddHabitForm'
import FilterBar from './FilterBar'
import ThemeToggle from './ThemeToggle'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useDarkMode } from './hooks/useDarkMode'
import {
  STORAGE_KEY, STARTER_HABITS, ensureIds,
  isDuplicate, filterHabits, getEmptyMessage,
} from "./habits"

function App() {
  const [habits, setHabits] = useLocalStorage(STORAGE_KEY, STARTER_HABITS, ensureIds)
  const [filter, setFilter] = useState("all");
  const [isDark, toggleDark] = useDarkMode()

  // Actions: return true/false so forms know whether to close/clear
  function addHabit(name) {
    const trimmed = name.trim()
    if (trimmed === "" || isDuplicate(habits, trimmed)) return false
    setHabits((prev) => [...prev, { id: crypto.randomUUID(), name: trimmed, completed: false }])
    return true
  }

  function renameHabit(id, name) {
    const trimmed = name.trim()
    if (trimmed === "" || isDuplicate(habits, trimmed, id)) return false
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, name: trimmed } : h)))
    return true
  }

  const toggleHabit = (id) =>
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)))

  const removeHabit = (id) =>
    setHabits((prev) => prev.filter((h) => h.id !== id))

  // Derived values
  const visibleHabits = filterHabits(habits, filter)
  const completedCount = habits.filter((h) => h.completed).length

  return (
    <main>
      <div className="header">
        <h1>Habit Tracker</h1>
        <ThemeToggle isDark={isDark} onToggle={toggleDark} />
      </div>

      <AddHabitForm onAdd={addHabit} />
      <FilterBar filter={filter} onChange={setFilter} />

      <p>{completedCount} of {habits.length} habits completed.</p>

      {visibleHabits.length === 0 ? (
        <p>{getEmptyMessage(habits.length, filter)}</p>
      ) : (
        <ul>
          {visibleHabits.map(
            (habit) => (<HabitItem key={habit.id} habit={habit} onToggle={toggleHabit} onRemove={removeHabit} onRename={renameHabit} />))
          }
        </ul>)}
    </main>
  )
}

export default App // keep this line at the bottom
