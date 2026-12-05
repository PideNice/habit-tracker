import { useState, useEffect } from "react"

// this also fixed the case where bad JSON in localStorage crashes the app on load
export function useLocalStorage(key, initial, migrate = (v) => v) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key)
            if (saved !== null) return migrate(JSON.parse(saved))
        } catch {
            // corrupted JSON: fall through to the default
        }
        return typeof initial === "function" ? initial() : initial
    })

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value))
    }, [key, value])

    return [value, setValue]
}