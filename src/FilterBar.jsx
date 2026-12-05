import { Button } from "@/components/ui/button"

const FILTERS = [
    { value: "all", label: "All" },
    { value: "todo", label: "To do" },
    { value: "completed", label: "Completed" },
]

export default function FilterBar({ filter, onChange }) {
    return (
        <div role="group" aria-label="Filter habits" className="filter-buttons">
            {FILTERS.map((option) => (
                <Button
                    key={option.value}
                    type="button"
                    size="sm"
                    variant={filter === option.value ? "default" : "outline"}
                    aria-pressed={filter === option.value}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </Button>
            ))}
        </div>
    )
}