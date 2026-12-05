// AddHabitForm.jsx: owns the text being typed
import { useState } from "react";
import { Button } from "./components/ui/button";
import { Field, FieldLabel } from "./components/ui/field";
import { Input } from "./components/ui/input";

export default function AddHabitForm({ onAdd }) {
    const [name, setName] = useState("")

    function handleSubmit(event) {
        event.preventDefault()
        if (onAdd(name)) setName("")
    }

    return (
        <form onSubmit={handleSubmit} className="new-habit-form">
            <Field orientation="horizontal" className="w-150 mx-auto gap-x-5">
                <FieldLabel htmlFor="add-habit" className="whitespace-nowrap">
                    Add a habit:
                </FieldLabel>
                <Input
                    id="add-habit"
                    type="text"
                    placeholder="Enter text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />
                <Button type="submit" size="sm">Add</Button>
            </Field>
        </form>
    )

}