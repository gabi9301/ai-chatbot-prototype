import { type Language, LANGUAGE_LIST } from "../api/rag";

interface LanguageSwitcherProps {
    value: Language
    onChange: (lang: Language) => void
}

function LanguageSwitcher({ value, onChange }: LanguageSwitcherProps) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value as Language)}>
            {LANGUAGE_LIST.map((item) => (
                <option key={item} value={item}>
                    {item}
                </option>
            ))}
        </select>
    )
}

export default LanguageSwitcher