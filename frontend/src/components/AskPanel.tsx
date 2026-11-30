import { useState } from 'react'
import { askQuestionStream, type Language } from '../api/rag'
import LanguageSwitcher from './LanguageSwitcher'

function AskPanel() {
    const [query, setQuery] = useState('')
    const [answer, setAnswer] = useState('')
    const [language, setLanguage] = useState<Language>('en')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const handleAskStream = async () => {
        if (query.trim() === '') return
        setError('')
        setAnswer('')
        setIsLoading(true)

        try {
            await askQuestionStream({ query: query, language: language }, (text: string) => setAnswer((prev) => prev + text))
        } catch (err) {
            setError(`An error occured while generating RAG answer. ${err}`)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="ask-panel">
            <LanguageSwitcher value={language} onChange={setLanguage} />
            <textarea
                id="queryTextarea"
                onChange={(e) => { setQuery(e.target.value) }}
                value={query}
            />
            {isLoading
                ? (<div className="status">Generating RAG answer....</div>)
                : (<div></div>)
            }
            <button
                onClick={handleAskStream}
                disabled={isLoading || !query}
            >Ask
            </button>
            {error && <div className="error">{error}</div>}
            <textarea readOnly value={answer} placeholder="No answer yet." />
        </div>
    )
}

export default AskPanel