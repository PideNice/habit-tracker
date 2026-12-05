// constants and pure helpers (no React)
export const STORAGE_KEY = "habit-tracker:habits"
export const STARTER_HABITS = [
    { id: "walk", name: "Take a 10-min walk", completed: false },
    { id: "shower", name: "Shower", completed: false },
    { id: "code", name: "Practice coding", completed: false },
]

// older saved data may have no ids
export const ensureIds = (habits) =>
    habits.map((h) => (h.id ? h : { ...h, id: crypto.randomUUID() }))

// one duplicate rule, shared by add and rename
export const isDuplicate = (habits, name, ignoreId) =>
    habits.some(
        (h) => h.id !== ignoreId && h.name.toLowerCase() === name.toLowerCase()
    )

export const filterHabits = (habits, filter) => {
    if (filter === "todo") return habits.filter((h) => !h.completed)
    if (filter === "completed") return habits.filter((h) => h.completed)
    return habits
}

export const getEmptyMessage = (total, filter) => {
    if (total === 0) return "No habits yet. Add one above!"
    return filter === "todo" ? "No habits left to do." : "No completed habits yet."
}