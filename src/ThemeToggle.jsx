import { Button } from "@/components/ui/button";
import { MoonIcon } from "./components/icons/lucide-moon";
import { SunIcon } from "./components/icons/lucide-sun";

export default function ThemeToggle({ isDark, onToggle }) {
    return (
        <Button type="button" size="icon" className="rounded-full"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={onToggle}>
            {isDark ? <SunIcon /> : <MoonIcon />}
        </Button>
    )
}